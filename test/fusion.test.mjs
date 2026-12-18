// Tests against a fake BI Publisher SOAP endpoint. Run: npm test  (Node 18+, no dependencies)
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CLI = path.join(root, "skills/oracle-fusion-sql/scripts/fusion-sql.mjs");
const MCP = path.join(root, "skills/oracle-fusion-sql/scripts/mcp-server.mjs");
const home = fs.mkdtempSync(path.join(os.tmpdir(), "fusion-sql-test-"));
let port, server, mode = "plain", lastSql = "";

const DATA = `<?xml version="1.0" encoding="UTF-8"?>
<DATA_DS><G_1><PO_NUMBER>1001</PO_NUMBER><SUPPLIER_NAME>Acme &amp; Sons</SUPPLIER_NAME><AMOUNT>1250.5</AMOUNT><CLOSED_DATE/></G_1>
<G_1><PO_NUMBER>1002</PO_NUMBER><SUPPLIER_NAME>Globex</SUPPLIER_NAME><AMOUNT>99</AMOUNT><CLOSED_DATE>2026-01-02T00:00:00.000+00:00</CLOSED_DATE></G_1>
<G_1><PO_NUMBER>1003</PO_NUMBER><SUPPLIER_NAME>Initech</SUPPLIER_NAME><AMOUNT>1</AMOUNT><CLOSED_DATE/></G_1></DATA_DS>`;

before(async () => {
  server = http.createServer((req, res) => {
    let b = ""; req.on("data", (d) => (b += d)); req.on("end", () => {
      if (req.headers.authorization !== "Basic " + Buffer.from("u:good").toString("base64")) { res.writeHead(401); return res.end(); }
      lastSql = Buffer.from(b.match(/<pub:values><pub:item>([^<]+)/)[1], "base64").toString();
      if (/bad_table/i.test(lastSql)) {
        res.writeHead(500, { "content-type": "application/soap+xml" });
        return res.end(`<env:Envelope xmlns:env="http://www.w3.org/2003/05/soap-envelope"><env:Body><env:Fault><env:Reason><env:Text xml:lang="en">oracle.xdo.XDOException: java.sql.SQLSyntaxErrorException: ORA-00942: table or view does not exist
</env:Text></env:Reason></env:Fault></env:Body></env:Envelope>`);
      }
      if (mode === "mtom") {
        const bd = "uuid:abc";
        res.writeHead(200, { "content-type": `multipart/related; type="application/xop+xml"; boundary="${bd}"` });
        return res.end(`--${bd}\r\nContent-Type: application/xop+xml\r\nContent-ID: <root>\r\n\r\n<env:Envelope xmlns:env="x"><env:Body><ns2:runReportResponse xmlns:ns2="y"><ns2:runReportReturn><ns2:reportBytes><xop:Include xmlns:xop="http://www.w3.org/2004/08/xop/include" href="cid:part1%40x"/></ns2:reportBytes></ns2:runReportReturn></ns2:runReportResponse></env:Body></env:Envelope>\r\n--${bd}\r\nContent-Type: application/octet-stream\r\nContent-ID: <part1@x>\r\n\r\n${DATA}\r\n--${bd}--`);
      }
      res.writeHead(200, { "content-type": "application/soap+xml" });
      res.end(`<env:Envelope xmlns:env="http://www.w3.org/2003/05/soap-envelope"><env:Body><ns2:runReportResponse xmlns:ns2="p"><ns2:runReportReturn><ns2:reportBytes>${Buffer.from(DATA).toString("base64")}</ns2:reportBytes></ns2:runReportReturn></ns2:runReportResponse></env:Body></env:Envelope>`);
    });
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  port = server.address().port;
});
after(() => { server.close(); fs.rmSync(home, { recursive: true, force: true }); });

const env = (extra = {}) => ({ ...process.env, FUSION_BRIDGE_HOME: home, FUSION_URL: "", FUSION_PASSWORD: "", ...extra });
function cli(args, extra = {}, input) {
  return new Promise((resolve) => {
    const p = spawn(process.execPath, [CLI, ...args], { env: env(extra), stdio: ["pipe", "pipe", "pipe"] });
    let out = "", err = "";
    p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (err += d));
    p.on("close", (code) => resolve({ code, out, err }));
    p.stdin.end(input ?? "");
  });
}

test("no connection yet gives a clear error", async () => {
  const r = await cli(["run", "select 1 x from dual"]);
  assert.equal(r.code, 1);
  assert.match(r.err, /No Fusion connection yet/);
});

test("profile add rejects a non-https URL", async () => {
  const r = await cli(["profile", "add", "DEV", "--url", "http://example.com", "--user", "u", "--password-stdin"], {}, "good\n");
  assert.equal(r.code, 1);
  assert.match(r.err, /https/);
});

test("profile add with a wrong password saves, then reports the failed test", async () => {
  const r = await cli(["profile", "add", "TEST", "--url", `http://localhost:${port}`, "--user", "u", "--password-stdin"], {}, "wrong\n");
  assert.equal(r.code, 1);
  assert.match(r.err, /401/);
});

test("profile add, list and test", async () => {
  const r = await cli(["profile", "add", "DEV", "--url", `http://localhost:${port}/`, "--user", "u", "--password-stdin"], {}, "good\n");
  assert.equal(r.code, 0, r.err);
  assert.equal(JSON.parse(r.out).profile, "DEV");
  const l = JSON.parse((await cli(["profile", "list"])).out);
  assert.equal(l.active, "DEV");
  assert.deepEqual(l.profiles.map((p) => p.name).sort(), ["DEV", "TEST"]);
  assert.ok(!JSON.stringify(l).includes("good"), "passwords never listed");
  if (process.platform !== "win32") {
    const mode = fs.statSync(path.join(home, "config.json")).mode & 0o777;
    assert.equal(mode, 0o600);
  }
});

test("run returns parsed rows as JSON, wrapped with a row cap", async () => {
  const r = await cli(["run", "select * from po_headers_all;", "--max-rows", "2"]);
  assert.equal(r.code, 0, r.err);
  const j = JSON.parse(r.out);
  assert.deepEqual(j.columns, ["PO_NUMBER", "SUPPLIER_NAME", "AMOUNT", "CLOSED_DATE"]);
  assert.equal(j.row_count, 2);
  assert.equal(j.truncated, true);
  assert.equal(j.rows[0][1], "Acme & Sons");
  assert.equal(j.rows[0][3], null);
  assert.match(lastSql, /^SELECT \* FROM \(\nselect \* from po_headers_all\n\) WHERE ROWNUM <= 3$/);
});

test("run reads SQL from a file and prints CSV", async () => {
  const f = path.join(home, "q.sql"); fs.writeFileSync(f, "-- comment\nSELECT ';' AS X FROM dual");
  const r = await cli(["run", "-f", f, "--format", "csv"]);
  assert.equal(r.code, 0, r.err);
  assert.equal(r.out.split("\n")[0], "PO_NUMBER,SUPPLIER_NAME,AMOUNT,CLOSED_DATE");
  assert.match(r.out, /"Acme & Sons"|Acme & Sons/);
});

test("ORA errors come back as the message, exit 1", async () => {
  const r = await cli(["run", "select * from bad_table"]);
  assert.equal(r.code, 1);
  assert.equal(JSON.parse(r.out).error, "ORA-00942: table or view does not exist");
});

test("non-SELECT and multiple statements are refused before reaching Fusion", async () => {
  assert.match((await cli(["run", "delete from po_headers_all"])).err, /Only SELECT or WITH/);
  assert.match((await cli(["run", "select 1 from dual; drop table x"])).err, /one statement/);
});

test("per-call profile override and MTOM responses", async () => {
  mode = "mtom";
  const r = await cli(["run", "select 1 from dual", "--profile", "DEV"]);
  mode = "plain";
  assert.equal(r.code, 0, r.err);
  assert.equal(JSON.parse(r.out).row_count, 3);
  assert.match((await cli(["run", "select 1 from dual", "--profile", "NOPE"])).err, /No profile named NOPE/);
});

test("encode and url", async () => {
  const e = await cli(["encode", "SELECT 1 AS X FROM DUAL;"]);
  assert.equal(Buffer.from(e.out.trim(), "base64").toString(), "SELECT 1 AS X FROM DUAL");
  const u = new URL((await cli(["url", "SELECT 1 AS X FROM DUAL"])).out.trim());
  assert.equal(u.pathname, "/xmlpserver/Custom/Claude/FusionSQL.xdo");
  assert.equal(u.searchParams.get("_xf"), "csv");
  assert.equal(Buffer.from(u.searchParams.get("query"), "base64").toString(), "SELECT 1 AS X FROM DUAL");
});

test("schema search and describe use the bundled reference", async () => {
  const s = JSON.parse((await cli(["schema", "search", "purchase", "order", "header"])).out);
  assert.ok(s.some((t) => t.table === "PO_HEADERS_ALL"));
  const d = JSON.parse((await cli(["schema", "describe", "po_headers_all"])).out);
  assert.ok(d.columns.some((c) => c.name === "SEGMENT1"));
  assert.equal((await cli(["schema", "describe", "NOT_A_TABLE"])).code, 1);
});

test("profile use / remove", async () => {
  assert.equal((await cli(["profile", "use", "TEST"])).code, 0);
  assert.equal(JSON.parse((await cli(["profile", "list"])).out).active, "TEST");
  assert.equal((await cli(["profile", "remove", "TEST"])).code, 0);
  assert.equal(JSON.parse((await cli(["profile", "list"])).out).active, "DEV");
});

test("environment variables work when no profile is saved", async () => {
  const h2 = fs.mkdtempSync(path.join(os.tmpdir(), "fusion-sql-env-"));
  const r = await cli(["run", "select 1 from dual"], { FUSION_BRIDGE_HOME: h2, FUSION_URL: `http://localhost:${port}`, FUSION_USERNAME: "u", FUSION_PASSWORD: "good" });
  fs.rmSync(h2, { recursive: true, force: true });
  assert.equal(r.code, 0, r.err);
  assert.equal(JSON.parse(r.out).profile, "Environment");
});

test("MCP server lists tools and runs SQL", async () => {
  const p = spawn(process.execPath, [MCP], { env: env(), stdio: ["pipe", "pipe", "pipe"] });
  const pending = new Map(); let buf = "";
  p.stdout.on("data", (d) => { buf += d; let i; while ((i = buf.indexOf("\n")) >= 0) { const m = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1); pending.get(m.id)?.(m); } });
  let id = 0;
  const rpc = (method, params) => new Promise((r) => { const k = ++id; pending.set(k, r); p.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: k, method, params }) + "\n"); });
  try {
    const init = await rpc("initialize", { protocolVersion: "2025-06-18" });
    assert.equal(init.result.serverInfo.name, "oracle-fusion");
    const tools = (await rpc("tools/list")).result.tools.map((t) => t.name);
    assert.deepEqual(tools, ["run_sql", "test_connection", "get_config", "save_profile", "use_profile", "delete_profile"]);
    const run = (await rpc("tools/call", { name: "run_sql", arguments: { sql: "select 1 from dual", max_rows: 1 } })).result;
    assert.equal(run.structuredContent.row_count, 1);
    const bad = (await rpc("tools/call", { name: "run_sql", arguments: { sql: "select * from bad_table" } })).result;
    assert.equal(bad.isError, true);
    assert.match(bad.structuredContent.error, /ORA-00942/);
  } finally { p.kill(); }
});

test("CLI help works without any setup", () => {
  const r = spawnSync(process.execPath, [CLI, "help"], { env: env(), encoding: "utf8" });
  assert.equal(r.status, 0);
  assert.match(r.stdout, /fusion-sql run/);
});
