#!/usr/bin/env node
/*
 * fusion-sql — command-line access to Oracle Fusion Cloud SQL through BI Publisher.
 * Works for people and for any AI agent that can run shell commands. Node 18+, no dependencies.
 *
 *   fusion-sql run "SELECT ..."            run a query (or -f file.sql, or - for stdin)
 *   fusion-sql test                        check the active connection
 *   fusion-sql profile add|list|use|remove manage connections (DEV, TEST, PROD ...)
 *   fusion-sql schema search|describe|joins  look up Fusion tables in the bundled reference
 *   fusion-sql encode "SELECT ..."         base64 for the data model's query parameter
 *   fusion-sql url "SELECT ..."            browser link that runs the query under your own sign-in
 */
import fs from "node:fs";
import { createInterface } from "node:readline";
import {
  VERSION, runSql, testConnection, publicConfig, saveProfile, useProfile, deleteProfile, encodeSql, reportUrl,
} from "./lib/fusion.mjs";

const HELP = `fusion-sql ${VERSION} — read-only SQL for Oracle Fusion Cloud via BI Publisher

Usage
  fusion-sql run [SQL | -f FILE | -] [--max-rows N] [--format table|json|csv|tsv] [--profile NAME] [--out FILE]
  fusion-sql test [--profile NAME]
  fusion-sql profile list
  fusion-sql profile add NAME --url https://<pod>.fa.<dc>.oraclecloud.com --user USER
                         [--report-path /Custom/Claude/FusionSQL.xdo] [--param query] [--password-stdin] [--no-activate]
  fusion-sql profile use NAME
  fusion-sql profile remove NAME
  fusion-sql schema search WORDS... [--limit N] [--json]
  fusion-sql schema describe TABLE [--json]
  fusion-sql schema joins
  fusion-sql encode [SQL | -f FILE | -]
  fusion-sql url [SQL | -f FILE | -] [--format csv|xml|html] [--profile NAME]

Output: --format defaults to "table" in a terminal and "json" when piped (for agents).
Exit code 1 on any error; the ORA- message is printed.
Password for "profile add": typed at a hidden prompt, piped with --password-stdin, or FUSION_PASSWORD.`;

// ---------- args ----------
function parse(argv) {
  const pos = []; const opt = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-f" || a === "--file") opt.file = argv[++i];
    else if (a === "-") pos.push("-");
    else if (a.startsWith("--")) {
      const [k, v] = a.slice(2).split(/=(.*)/s);
      const key = k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      if (v !== undefined) opt[key] = v;
      else if (["json", "passwordStdin", "noActivate", "help", "version"].includes(key)) opt[key] = true;
      else opt[key] = argv[++i];
    } else if (a === "-h") opt.help = true;
    else pos.push(a);
  }
  return { pos, opt };
}
const readStdin = () => fs.readFileSync(0, "utf8");
function sqlFrom(pos, opt) {
  if (opt.file) return fs.readFileSync(opt.file, "utf8");
  if (pos[0] === "-" || (!pos.length && !process.stdin.isTTY)) {
    const t = readStdin();
    if (t.trim()) return t;
  }
  if (pos.length) return pos.join(" ");
  throw new Error("Give the SQL as an argument, with -f FILE, or on stdin.");
}

// ---------- output ----------
const isTTY = process.stdout.isTTY;
function delimited(r, sep) {
  const cell = (v) => {
    if (v == null) return "";
    const s = String(v);
    if (sep === "\t") return s.replace(/[\t\r\n]+/g, " ");
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  return [r.columns, ...r.rows].map((row) => row.map(cell).join(sep)).join("\n") + "\n";
}
function table(r, width = 40) {
  if (!r.columns.length) return "(no rows)\n";
  const cut = (v) => { const s = v == null ? "" : String(v).replace(/\s+/g, " "); return s.length > width ? s.slice(0, width - 1) + "…" : s; };
  const num = r.columns.map((_, i) => r.rows.length && r.rows.every((x) => x[i] == null || /^-?\d+(\.\d+)?$/.test(x[i])));
  const cells = [r.columns.map(cut), ...r.rows.map((x) => x.map(cut))];
  const w = r.columns.map((_, i) => Math.max(...cells.map((row) => row[i].length)));
  const line = (row) => row.map((c, i) => (num[i] ? c.padStart(w[i]) : c.padEnd(w[i]))).join("  ").trimEnd();
  return [line(cells[0]), w.map((n) => "-".repeat(n)).join("  "), ...cells.slice(1).map(line)].join("\n") + "\n";
}
function emitResult(r, opt) {
  const fmt = opt.format || (isTTY ? "table" : "json");
  let text;
  if (fmt === "json") text = JSON.stringify(r) + "\n";
  else if (fmt === "csv") text = delimited(r, ",");
  else if (fmt === "tsv") text = delimited(r, "\t");
  else if (fmt === "table") text = table(r) + `\n${r.row_count} row${r.row_count === 1 ? "" : "s"} · ${(r.elapsed_ms / 1000).toFixed(1)}s · ${r.profile}${r.truncated ? ` · stopped at ${r.max_rows} rows (raise --max-rows)` : ""}\n`;
  else throw new Error("Unknown --format " + fmt + " (use table, json, csv or tsv).");
  if (opt.out) { fs.writeFileSync(opt.out, (fmt === "csv" ? "\uFEFF" : "") + text); process.stderr.write(`Wrote ${r.row_count} rows to ${opt.out}\n`); }
  else process.stdout.write(text);
}
const printJson = (o) => process.stdout.write(JSON.stringify(o, null, isTTY ? 2 : 0) + "\n");

// ---------- password prompt ----------
function hiddenPrompt(q) {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stderr, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes(q)) process.stderr.write(q); };
    rl.question(q, (a) => { rl.close(); process.stderr.write("\n"); resolve(a); });
  });
}

// ---------- schema reference ----------
let catalog;
function cat() {
  if (!catalog) catalog = JSON.parse(fs.readFileSync(new URL("../references/catalog.json", import.meta.url), "utf8"));
  return catalog;
}
function search(words, limit = 15) {
  const ws = words.map((w) => w.toUpperCase()).filter(Boolean);
  return cat().tables.map((t) => {
    let s = 0;
    for (const w of ws) {
      if (t.n === w) s += 50; else if (t.n.includes(w)) s += 12;
      if (t.m.toUpperCase().includes(w)) s += 6;
      if (t.d.toUpperCase().includes(w)) s += 3;
      if (t.c.some((c) => c[0].includes(w))) s += 4;
    }
    return { t, s };
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, limit).map(({ t }) => t);
}

// ---------- commands ----------
async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  const { pos, opt } = parse(rest);
  if (!cmd || cmd === "help" || cmd === "--help" || cmd === "-h" || opt.help) return process.stdout.write(HELP + "\n");
  if (cmd === "--version" || cmd === "version") return process.stdout.write(VERSION + "\n");

  if (cmd === "run") {
    const r = await runSql({ sql: sqlFrom(pos, opt), max_rows: opt.maxRows ? Number(opt.maxRows) : 500, profile: opt.profile });
    return emitResult(r, opt);
  }
  if (cmd === "test") return printJson(await testConnection({ profile: opt.profile }));
  if (cmd === "encode") return process.stdout.write(encodeSql(sqlFrom(pos, opt)) + "\n");
  if (cmd === "url") return process.stdout.write(reportUrl(sqlFrom(pos, opt), { profile: opt.profile, format: opt.format || "csv" }) + "\n");

  if (cmd === "profile") {
    const [sub, name] = pos;
    if (!sub || sub === "list") {
      const c = publicConfig();
      if (!isTTY || opt.json) return printJson(c);
      if (!c.profiles.length && !c.environment) return process.stdout.write("No connections yet. Add one:\n  fusion-sql profile add DEV --url https://<pod>.fa.<dc>.oraclecloud.com --user <user>\n");
      for (const p of c.profiles) process.stdout.write(`${p.name === c.active ? "*" : " "} ${p.name.padEnd(12)} ${p.url}  ${p.username}  ${p.report_path}  (password: ${p.password_store})\n`);
      if (c.environment) process.stdout.write(`${c.source === "env" ? "*" : " "} ${"Environment".padEnd(12)} ${c.environment.url}  ${c.environment.username}\n`);
      return process.stdout.write(`\nSaved in ${c.config_file}\n`);
    }
    if (sub === "add") {
      if (!name) throw new Error("Usage: fusion-sql profile add NAME --url URL --user USER");
      let pw = process.env.FUSION_PASSWORD || "";
      if (opt.passwordStdin) pw = readStdin().replace(/\r?\n$/, "");
      else if (!pw && process.stdin.isTTY) pw = await hiddenPrompt(`Fusion password for ${opt.user}: `);
      const r = saveProfile({ name, url: opt.url, username: opt.user, password: pw || undefined, report_path: opt.reportPath, query_param: opt.param, make_active: !opt.noActivate });
      process.stderr.write(`Saved ${name} (password in ${r.password_store}). Testing…\n`);
      try { return printJson(await testConnection({ profile: name })); }
      catch (e) { process.stderr.write(`Saved, but the test failed: ${e.message}\n`); process.exitCode = 1; return; }
    }
    if (sub === "use") { useProfile({ name }); return process.stdout.write(`Now using ${name}\n`); }
    if (sub === "remove" || sub === "delete") { deleteProfile({ name }); return process.stdout.write(`Removed ${name} and its saved password\n`); }
    throw new Error("Unknown profile command " + sub);
  }

  if (cmd === "schema") {
    const [sub, ...words] = pos;
    if (sub === "search") {
      const hits = search(words, Number(opt.limit) || 15);
      if (opt.json || !isTTY) return printJson(hits.map((t) => ({ table: t.n, module: t.m, about: t.d.slice(0, 240) })));
      if (!hits.length) return process.stdout.write("No match in the bundled reference. Check the live dictionary:\n  fusion-sql run \"SELECT table_name FROM all_tables WHERE table_name LIKE '%WORD%'\"\n");
      for (const t of hits) process.stdout.write(`${t.n.padEnd(34)} ${t.m}\n    ${t.d.slice(0, 150)}${t.d.length > 150 ? "…" : ""}\n`);
      return;
    }
    if (sub === "describe") {
      const n = String(words[0] || "").toUpperCase();
      const t = cat().tables.find((x) => x.n === n);
      if (!t) throw new Error(`${n} is not in the bundled reference. Check the live dictionary:\n  fusion-sql run "SELECT column_name, data_type FROM all_tab_columns WHERE table_name = '${n}' ORDER BY column_id"`);
      if (opt.json || !isTTY) return printJson({ table: t.n, module: t.m, description: t.d, primary_key: t.pk, caveats: t.note || undefined, columns: t.c.map(([c, ty, cm]) => ({ name: c, type: ty, comment: cm || undefined })) });
      process.stdout.write(`${t.n}  (${t.m})\n${t.d}\nPrimary key: ${t.pk.join(", ") || "—"}\n${t.note ? "Caveats: " + t.note + "\n" : ""}\n`);
      const w = Math.max(...t.c.map((c) => c[0].length));
      for (const [c, ty, cm] of t.c) process.stdout.write(`  ${c.padEnd(w)}  ${ty.padEnd(16)} ${cm ? cm.slice(0, 90) : ""}\n`);
      return;
    }
    if (sub === "joins") return process.stdout.write(fs.readFileSync(new URL("../references/join-paths.md", import.meta.url), "utf8"));
    throw new Error("Usage: fusion-sql schema search WORDS | describe TABLE | joins");
  }
  throw new Error(`Unknown command "${cmd}". Run fusion-sql help.`);
}

main().catch((e) => {
  const fmt = process.argv.includes("--format") ? process.argv[process.argv.indexOf("--format") + 1] : (isTTY ? "table" : "json");
  if (fmt === "json" && process.argv[2] === "run") process.stdout.write(JSON.stringify({ error: e.message, detail: e.detail || undefined }) + "\n");
  process.stderr.write("Error: " + e.message + "\n");
  process.exit(1);
});
