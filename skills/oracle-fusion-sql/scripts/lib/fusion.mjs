/*
 * Oracle Fusion SQL — shared core used by the CLI (fusion-sql.mjs) and the MCP server (mcp-server.mjs).
 *
 * Runs read-only SQL against Oracle Fusion Cloud through BI Publisher's
 * ExternalReportWSSService.runReport, using a "dynamic SQL" report: a data model that
 * base64-decodes its :query parameter and opens a REF CURSOR on it (see fusion-setup/).
 *
 * Node 18+, no dependencies. Connection profiles live in ~/.fusion-sql-bridge/config.json
 * (override with FUSION_BRIDGE_HOME). Passwords go to the macOS Keychain, the Linux keyring
 * (secret-tool) or, failing both, a file readable only by the current user.
 *
 * Environment fallback when no profile is saved: FUSION_URL, FUSION_USERNAME,
 * FUSION_PASSWORD or FUSION_PASSWORD_CMD, FUSION_REPORT_PATH, FUSION_QUERY_PARAM.
 * Always from the environment: FUSION_TIMEOUT_MS (110000), FUSION_MAX_ROWS (5000).
 */
import { execSync, execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

export const VERSION = "1.2.0";
const env = process.env;
export const DEFAULT_REPORT = "/Custom/Claude/FusionSQL.xdo";
export const HOME_DIR = env.FUSION_BRIDGE_HOME || path.join(os.homedir(), ".fusion-sql-bridge");
const CONFIG_FILE = path.join(HOME_DIR, "config.json");
const SECRETS_FILE = path.join(HOME_DIR, "secrets.json");
const KEY_SERVICE = "fusion-sql-bridge";
const LIMITS = { timeout: Number(env.FUSION_TIMEOUT_MS || 110000), maxRows: Number(env.FUSION_MAX_ROWS || 5000) };

// ---------- profiles ----------
function readJson(f, d) { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch { return d; } }
function writePrivate(f, obj) {
  fs.mkdirSync(HOME_DIR, { recursive: true, mode: 0o700 });
  const tmp = f + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, f);
  try { fs.chmodSync(f, 0o600); } catch {}
}
const loadFile = () => { const c = readJson(CONFIG_FILE, null); return c && c.profiles ? c : { active: null, profiles: {} }; };
const envProfile = () => env.FUSION_URL ? {
  url: env.FUSION_URL, user: env.FUSION_USERNAME || "", reportPath: env.FUSION_REPORT_PATH || DEFAULT_REPORT,
  param: env.FUSION_QUERY_PARAM || "query", passwordStore: env.FUSION_PASSWORD ? "env" : env.FUSION_PASSWORD_CMD ? "command" : "none",
} : null;

// The profile every call uses: the saved active one, else the environment.
export function active(name) {
  const f = loadFile();
  if (name && name !== "Environment") {
    if (!f.profiles[name]) throw new Error(`No profile named ${name}. Run: fusion-sql profile list`);
    return { name, source: "profile", ...f.profiles[name] };
  }
  if (name === "Environment") { const e = envProfile(); if (!e) throw new Error("FUSION_URL is not set."); return { name: "Environment", source: "env", ...e }; }
  if (f.active && f.profiles[f.active]) return { name: f.active, source: "profile", ...f.profiles[f.active] };
  const e = envProfile();
  if (e) return { name: "Environment", source: "env", ...e };
  return null;
}

// ---------- password storage ----------
function hasCmd(c) { try { execFileSync(process.platform === "win32" ? "where" : "which", [c], { stdio: "ignore" }); return true; } catch { return false; } }
function storePassword(profile, pw) {
  if (process.platform === "darwin" && hasCmd("security")) {
    execFileSync("security", ["add-generic-password", "-U", "-s", KEY_SERVICE, "-a", profile, "-w", pw], { stdio: "ignore" });
    return "keychain";
  }
  if (process.platform === "linux" && hasCmd("secret-tool")) {
    try {
      execFileSync("secret-tool", ["store", "--label", `Fusion SQL bridge (${profile})`, "service", KEY_SERVICE, "profile", profile], { input: pw, stdio: ["pipe", "ignore", "ignore"], timeout: 15000 });
      return "secret-tool";
    } catch { /* no keyring running: fall through to the file */ }
  }
  const s = readJson(SECRETS_FILE, {}); s[profile] = pw; writePrivate(SECRETS_FILE, s);
  return "file";
}
function loadPassword(p) {
  if (p.source === "env") {
    if (env.FUSION_PASSWORD) return env.FUSION_PASSWORD;
    if (env.FUSION_PASSWORD_CMD) return execSync(env.FUSION_PASSWORD_CMD, { encoding: "utf8" }).replace(/\r?\n$/, "");
    throw new Error("No password: save a profile (fusion-sql profile add) or set FUSION_PASSWORD.");
  }
  try {
    if (p.passwordStore === "keychain") return execFileSync("security", ["find-generic-password", "-s", KEY_SERVICE, "-a", p.name, "-w"], { encoding: "utf8" }).replace(/\r?\n$/, "");
    if (p.passwordStore === "secret-tool") return execFileSync("secret-tool", ["lookup", "service", KEY_SERVICE, "profile", p.name], { encoding: "utf8" }).replace(/\r?\n$/, "");
    const s = readJson(SECRETS_FILE, {});
    if (s[p.name] != null) return s[p.name];
  } catch {}
  throw new Error(`No saved password for profile ${p.name}. Save it again: fusion-sql profile add ${p.name} ...`);
}
function forgetPassword(p) {
  try {
    if (p.passwordStore === "keychain") execFileSync("security", ["delete-generic-password", "-s", KEY_SERVICE, "-a", p.name], { stdio: "ignore" });
    else if (p.passwordStore === "secret-tool") execFileSync("secret-tool", ["clear", "service", KEY_SERVICE, "profile", p.name], { stdio: "ignore" });
  } catch {}
  const s = readJson(SECRETS_FILE, null);
  if (s && p.name in s) { delete s[p.name]; writePrivate(SECRETS_FILE, s); }
}

// Each call resolves its own connection, so concurrent calls on different profiles can't mix.
const pwCache = new Map();
function password(cfg) {
  const p = cfg.profile;
  const key = p.name + "|" + p.passwordStore + "|" + (p.savedAt || "");
  if (!pwCache.has(key)) pwCache.set(key, loadPassword(p));
  return pwCache.get(key);
}
export function resolveConnection(profileName) {
  const p = active(profileName);
  if (!p) throw new Error("No Fusion connection yet: run `fusion-sql profile add <NAME> --url <https://...> --user <user>` (or use the query tool's Connection panel).");
  const cfg = { url: String(p.url || "").replace(/\/+$/, ""), user: p.user || "", reportPath: p.reportPath || DEFAULT_REPORT, param: p.param || "query", timeout: LIMITS.timeout, maxRows: LIMITS.maxRows, profile: p };
  if (!cfg.url || !cfg.user) throw new Error(`Profile ${p.name} needs a Fusion URL and a username.`);
  validUrl(cfg.url);
  return cfg;
}
function validUrl(u) {
  let x; try { x = new URL(u); } catch { throw new Error("The Fusion URL isn't a valid address. Use https://<pod>.fa.<dc>.oraclecloud.com"); }
  const local = ["localhost", "127.0.0.1"].includes(x.hostname);
  if (x.protocol !== "https:" && !local) throw new Error("The Fusion URL must start with https://");
  return x.origin;
}

export function publicConfig() {
  const f = loadFile();
  const e = envProfile();
  const a = active();
  return {
    active: a ? a.name : null,
    source: a ? a.source : null,
    profiles: Object.entries(f.profiles).map(([name, p]) => ({ name, url: p.url, username: p.user, report_path: p.reportPath, query_param: p.param, password_store: p.passwordStore, saved_at: p.savedAt })),
    environment: e ? { url: e.url, username: e.user, report_path: e.reportPath, password_store: e.passwordStore } : null,
    config_file: CONFIG_FILE,
    bridge_version: VERSION,
  };
}
const NAME_RE = /^[A-Za-z0-9][A-Za-z0-9 _.-]{0,39}$/;
export function saveProfile(a) {
  const name = String(a.name || "").trim();
  if (!NAME_RE.test(name)) throw new Error("Profile name: 1-40 letters, digits, spaces, dots, dashes or underscores.");
  const f = loadFile();
  const prev = f.profiles[name];
  const url = validUrl(String(a.url || "").trim());
  const user = String(a.username || "").trim();
  if (!user) throw new Error("Username is required.");
  const reportPath = String(a.report_path || prev?.reportPath || DEFAULT_REPORT).trim();
  if (!/^\/.+\.xdo$/i.test(reportPath)) throw new Error("Report path must start with / and end with .xdo, e.g. " + DEFAULT_REPORT);
  const param = String(a.query_param || prev?.param || "query").trim();
  if (!/^[A-Za-z_][A-Za-z0-9_]{0,29}$/.test(param)) throw new Error("Query parameter must be a plain BIP parameter name.");
  let passwordStore = prev?.passwordStore;
  if (a.password) {
    if (prev && prev.passwordStore) forgetPassword({ name, passwordStore: prev.passwordStore });
    passwordStore = storePassword(name, String(a.password));
  } else if (!prev) throw new Error("Password is required for a new profile.");
  f.profiles[name] = { url, user, reportPath, param, passwordStore, savedAt: new Date().toISOString() };
  if (a.make_active !== false || !f.active) f.active = name;
  writePrivate(CONFIG_FILE, f);
  return { saved: name, password_store: passwordStore, ...publicConfig() };
}
export function useProfile({ name }) {
  const f = loadFile();
  if (name === "Environment" || name == null) { f.active = null; writePrivate(CONFIG_FILE, f); return publicConfig(); }
  if (!f.profiles[name]) throw new Error("No profile named " + name);
  f.active = name; writePrivate(CONFIG_FILE, f);
  return publicConfig();
}
export function deleteProfile({ name }) {
  const f = loadFile();
  const p = f.profiles[name];
  if (!p) throw new Error("No profile named " + name);
  forgetPassword({ name, passwordStore: p.passwordStore });
  delete f.profiles[name];
  if (f.active === name) f.active = Object.keys(f.profiles)[0] || null;
  writePrivate(CONFIG_FILE, f);
  return publicConfig();
}

// ---------- SQL guard ----------
export function stripComments(s) {
  return s.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/--[^\n]*/g, " ");
}
export function prepareSql(sql, maxRows) {
  let s = String(sql || "").trim().replace(/;\s*$/, "").trim();
  if (s.endsWith("/")) s = s.slice(0, -1).trim();
  const bare = stripComments(s).trim();
  if (!bare) throw new Error("Empty SQL.");
  if (!/^(select|with)\b/i.test(bare)) throw new Error("Only SELECT or WITH queries can run here (read-only bridge).");
  if (/;\s*\S/.test(bare.replace(/'([^']|'')*'/g, "''"))) throw new Error("Send one statement at a time (found a ';' in the middle).");
  // Fetch one extra row so we can tell the caller the result was cut off.
  return `SELECT * FROM (\n${s}\n) WHERE ROWNUM <= ${maxRows + 1}`;
}

// ---------- SOAP ----------
const xmlEsc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function envelope(b64sql, format, cfg) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope" xmlns:pub="http://xmlns.oracle.com/oxp/service/PublicReportService">
  <soap:Header/>
  <soap:Body>
    <pub:runReport>
      <pub:reportRequest>
        <pub:attributeFormat>${xmlEsc(format)}</pub:attributeFormat>
        <pub:flattenXML>false</pub:flattenXML>
        <pub:byPassCache>true</pub:byPassCache>
        <pub:parameterNameValues>
          <pub:item>
            <pub:name>${xmlEsc(cfg.param)}</pub:name>
            <pub:values><pub:item>${b64sql}</pub:item></pub:values>
          </pub:item>
        </pub:parameterNameValues>
        <pub:reportAbsolutePath>${xmlEsc(cfg.reportPath)}</pub:reportAbsolutePath>
        <pub:sizeOfDataChunkDownload>-1</pub:sizeOfDataChunkDownload>
      </pub:reportRequest>
      <pub:appParams></pub:appParams>
    </pub:runReport>
  </soap:Body>
</soap:Envelope>`;
}

function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|lt|gt|amp|quot|apos);/gi, (m, e) => {
    const k = e.toLowerCase();
    if (k === "lt") return "<"; if (k === "gt") return ">"; if (k === "amp") return "&";
    if (k === "quot") return '"'; if (k === "apos") return "'";
    const cp = k[1] === "x" ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10);
    return Number.isFinite(cp) ? String.fromCodePoint(cp) : m;
  });
}

function faultMessage(text) {
  const m = text.match(/<(?:\w+:)?(?:Text|faultstring)[^>]*>([\s\S]*?)<\/(?:\w+:)?(?:Text|faultstring)>/);
  const raw = decodeEntities(m ? m[1] : text.slice(0, 2000)).trim();
  const ora = raw.match(/ORA-\d{5}:[^\n]*/);
  return { message: ora ? ora[0].trim() : raw.split("\n")[0].slice(0, 500), detail: raw.slice(0, 4000) };
}

// Pull reportBytes out of a plain or MTOM (multipart/related) SOAP response.
export function extractReportBytes(buf, contentType) {
  const ct = contentType || "";
  if (/multipart\/related/i.test(ct)) {
    const boundary = (ct.match(/boundary="?([^";]+)"?/i) || [])[1];
    const text = buf.toString("latin1");
    const parts = text.split("--" + boundary).filter((p) => p.includes("\r\n\r\n"));
    const parsed = parts.map((p) => {
      const i = p.indexOf("\r\n\r\n");
      return { head: p.slice(0, i), body: p.slice(i + 4).replace(/\r\n$/, "") };
    });
    const soap = parsed.find((p) => /<(?:\w+:)?Envelope/.test(p.body));
    if (!soap) throw new Error("Unexpected MTOM response from Fusion.");
    const inc = soap.body.match(/<(?:\w+:)?reportBytes[^>]*>\s*<(?:\w+:)?Include[^>]*href="cid:([^"]+)"/);
    if (inc) {
      const cid = decodeURIComponent(inc[1]);
      const part = parsed.find((p) => p.head.includes(cid));
      if (!part) throw new Error("MTOM attachment " + cid + " missing.");
      return { bytes: Buffer.from(part.body, "latin1"), soap: soap.body };
    }
    return extractReportBytes(Buffer.from(soap.body, "latin1"), "text/xml");
  }
  const text = buf.toString("utf8");
  const m = text.match(/<(?:\w+:)?reportBytes[^>]*>([\s\S]*?)<\/(?:\w+:)?reportBytes>/);
  if (!m) return { bytes: null, soap: text };
  return { bytes: Buffer.from(m[1].replace(/\s+/g, ""), "base64"), soap: text };
}

async function callFusion(sqlText, cfg, format = "xml") {
  const b64 = Buffer.from(sqlText, "utf8").toString("base64");
  const auth = "Basic " + Buffer.from(`${cfg.user}:${password(cfg)}`).toString("base64");
  const res = await fetch(`${cfg.url}/xmlpserver/services/ExternalReportWSSService`, {
    method: "POST",
    headers: {
      "Content-Type": 'application/soap+xml; charset=UTF-8; action="runReport"',
      Accept: "application/soap+xml, multipart/related, text/xml",
      Authorization: auth,
    },
    body: envelope(b64, format, cfg),
    signal: AbortSignal.timeout(cfg.timeout),
  }).catch((e) => {
    if (e.name === "TimeoutError") throw new Error(`Fusion did not answer within ${cfg.timeout / 1000}s. Narrow the query or add filters.`);
    throw new Error("Could not reach Fusion: " + (e.cause?.code || e.message));
  });
  const buf = Buffer.from(await res.arrayBuffer());
  if (res.status === 401 || res.status === 403) pwCache.clear();
  if (res.status === 401 || res.status === 403) throw new Error(`Fusion refused the sign-in (HTTP ${res.status}). Check the username and password in profile ${cfg.profile.name}, and that this user can run ${cfg.reportPath}.`);
  const { bytes, soap } = extractReportBytes(buf, res.headers.get("content-type"));
  if (!res.ok || !bytes) {
    const f = faultMessage(soap);
    const err = new Error(f.message || `Fusion returned HTTP ${res.status}`);
    err.detail = f.detail;
    throw err;
  }
  return bytes.toString("utf8");
}

// ---------- Result parsing ----------
function parseXml(xml) {
  // Tiny tolerant parser: elements, text, CDATA; ignores PI, comments, doctype, attributes.
  const root = { tag: "#root", kids: [], text: "" };
  const stack = [root];
  const re = /<!\[CDATA\[([\s\S]*?)\]\]>|<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!DOCTYPE[^>]*>|<\/([^\s>]+)\s*>|<([^\s/>]+)((?:\s+[^\s=/>]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(xml))) {
    const top = stack[stack.length - 1];
    if (m[1] != null) top.text += m[1];
    else if (m[2]) { if (stack.length > 1) stack.pop(); }
    else if (m[3]) {
      const el = { tag: m[3].replace(/^\w+:/, ""), kids: [], text: "", nil: /xsi:nil\s*=\s*"true"/.test(m[4] || "") };
      top.kids.push(el);
      if (!m[5]) stack.push(el);
    } else if (m[6]) top.text += decodeEntities(m[6]);
  }
  return root;
}
const decodeTag = (t) => t.replace(/_x([0-9A-Fa-f]{4})_/g, (_, h) => String.fromCharCode(parseInt(h, 16)));

export function rowsFromXml(xml) {
  const doc = parseXml(xml);
  const top = doc.kids.find((k) => k.tag) || { kids: [] };
  const groups = new Map();
  (function walk(el, depth) {
    for (const k of el.kids) {
      if (!k.kids.length) continue;
      const leafOnly = k.kids.every((g) => !g.kids.length);
      if (leafOnly) {
        if (!groups.has(k.tag)) groups.set(k.tag, []);
        groups.get(k.tag).push(k);
      } else walk(k, depth + 1);
    }
  })(top, 0);
  let rowsEls = [];
  for (const g of groups.values()) if (g.length > rowsEls.length) rowsEls = g;
  const cols = [];
  const seen = new Set();
  for (const r of rowsEls) for (const c of r.kids) if (!seen.has(c.tag)) { seen.add(c.tag); cols.push(c.tag); }
  const idx = new Map(cols.map((c, i) => [c, i]));
  const rows = rowsEls.map((r) => {
    const a = new Array(cols.length).fill(null);
    for (const c of r.kids) a[idx.get(c.tag)] = c.nil || c.text === "" ? null : c.text;
    return a;
  });
  return { columns: cols.map(decodeTag), rows };
}

export function rowsFromCsv(text) {
  const out = []; let row = []; let f = ""; let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; }
    else if (ch === '"') q = true;
    else if (ch === ",") { row.push(f); f = ""; }
    else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(f); out.push(row); row = []; f = ""; }
    else f += ch;
  }
  if (f || row.length) { row.push(f); out.push(row); }
  const [head = [], ...body] = out.filter((r) => r.length > 1 || r[0] !== "");
  return { columns: head.map((h) => h.replace(/^﻿/, "")), rows: body.map((r) => r.map((v) => (v === "" ? null : v))) };
}

const CELL_MAX = 4000;
export async function runSql({ sql, max_rows, profile }) {
  const cfg = resolveConnection(profile);
  const want = Math.max(1, Math.min(Number(max_rows) || 500, cfg.maxRows));
  const wrapped = prepareSql(sql, want);
  const t0 = Date.now();
  const out = await callFusion(wrapped, cfg);
  const parsed = /^\s*</.test(out) ? rowsFromXml(out) : rowsFromCsv(out);
  const truncated = parsed.rows.length > want;
  const rows = parsed.rows.slice(0, want).map((r) => r.map((v) => (v != null && v.length > CELL_MAX ? v.slice(0, CELL_MAX) + "…" : v)));
  return { columns: parsed.columns, rows, row_count: rows.length, truncated, max_rows: want, elapsed_ms: Date.now() - t0, profile: cfg.profile.name };
}

export async function testConnection({ profile } = {}) {
  const r = await runSql({ sql: "SELECT USER AS DB_USER, TO_CHAR(SYSDATE,'YYYY-MM-DD HH24:MI:SS') AS DB_TIME, SYS_CONTEXT('USERENV','DB_NAME') AS DB_NAME FROM DUAL", max_rows: 1, profile });
  const cfg = resolveConnection(profile);
  return { ok: true, profile: cfg.profile.name, host: new URL(cfg.url).host, report: cfg.reportPath, user: cfg.user, db: Object.fromEntries(r.columns.map((c, i) => [c, r.rows[0]?.[i] ?? null])), elapsed_ms: r.elapsed_ms };
}

/** Base64 of the SQL, exactly as the dynamic SQL data model expects in its query parameter. */
export function encodeSql(sql) {
  return Buffer.from(String(sql).trim().replace(/;\s*$/, ""), "utf8").toString("base64");
}

/**
 * A browser link that runs the SQL through the report under the user's own Fusion sign-in (SSO works).
 * Output format depends on what the report allows: csv usually needs a layout, xml returns data.
 */
export function reportUrl(sql, { profile, format = "csv" } = {}) {
  const cfg = resolveConnection(profile);
  const qs = new URLSearchParams({ _xpt: "1", _xf: format });
  qs.set(cfg.param, encodeSql(sql));
  return `${cfg.url}/xmlpserver${cfg.reportPath.split("/").map(encodeURIComponent).join("/")}?${qs}`;
}
