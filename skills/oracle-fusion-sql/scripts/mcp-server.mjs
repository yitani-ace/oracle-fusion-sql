#!/usr/bin/env node
/*
 * Oracle Fusion SQL — MCP server (stdio). Exposes run_sql, test_connection and connection-profile tools
 * to any MCP client (Claude Desktop/Code, Cursor, VS Code, Codex, Gemini CLI ...). See docs/mcp-clients.md.
 */
import { createInterface } from "node:readline";
import { VERSION, DEFAULT_REPORT, active, runSql, testConnection, publicConfig, saveProfile, useProfile, deleteProfile } from "./lib/fusion.mjs";

const TOOLS = [
  {
    name: "run_sql",
    title: "Run Fusion SQL",
    description:
      "Run one read-only Oracle SQL SELECT (or WITH) against Oracle Fusion Cloud through BI Publisher and return rows. " +
      "Returns {columns, rows, row_count, truncated, max_rows, elapsed_ms}. No trailing semicolon needed. Errors come back as the ORA- message.",
    inputSchema: {
      type: "object",
      properties: {
        sql: { type: "string", description: "A single SELECT or WITH statement." },
        max_rows: { type: "integer", minimum: 1, maximum: 5000, description: "Row cap, default 500." },
        profile: { type: "string", description: "Saved connection profile to use (e.g. DEV). Default: the active one." },
      },
      required: ["sql"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "test_connection",
    title: "Test Fusion connection",
    description: "Check that the bridge can sign in to Fusion and run the dynamic SQL report. Returns the database user, date and the Fusion host.",
    inputSchema: { type: "object", properties: { profile: { type: "string", description: "Profile to test. Default: the active one." } } },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "get_config",
    title: "Show Fusion connections",
    description: "List the saved Fusion connection profiles and which one is active. Never returns passwords.",
    inputSchema: { type: "object", properties: {} },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "save_profile",
    title: "Save Fusion connection",
    description: "Create or update a named Fusion connection profile (e.g. DEV, TEST, PROD). The password is stored in the OS keychain where available. Omit password to keep the saved one.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string" },
        url: { type: "string", description: "https://<pod>.fa.<dc>.oraclecloud.com" },
        username: { type: "string" },
        password: { type: "string" },
        report_path: { type: "string", description: "Default " + DEFAULT_REPORT },
        query_param: { type: "string", description: "Default query" },
        make_active: { type: "boolean", description: "Default true" },
      },
      required: ["name", "url", "username"],
    },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
  },
  {
    name: "use_profile",
    title: "Switch Fusion connection",
    description: "Make a saved profile the active connection. Name \"Environment\" switches back to the server's environment variables.",
    inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
  },
  {
    name: "delete_profile",
    title: "Delete Fusion connection",
    description: "Delete a saved profile and its stored password.",
    inputSchema: { type: "object", properties: { name: { type: "string" } }, required: ["name"] },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false },
  },
];

async function callToolByName(name, args) {
  if (name === "run_sql") return runSql(args || {});
  if (name === "test_connection") return testConnection(args || {});
  if (name === "get_config") return publicConfig();
  if (name === "save_profile") return saveProfile(args || {});
  if (name === "use_profile") return useProfile(args || {});
  if (name === "delete_profile") return deleteProfile(args || {});
  throw new Error("Unknown tool " + name);
}

function send(msg) { process.stdout.write(JSON.stringify(msg) + "\n"); }
async function handle(msg) {
  const { id, method, params } = msg;
  if (id === undefined) return; // notifications
  try {
    if (method === "initialize") {
      return send({ jsonrpc: "2.0", id, result: {
        protocolVersion: params?.protocolVersion || "2025-06-18",
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "oracle-fusion", title: "Oracle Fusion SQL Query Tool", version: VERSION },
        instructions: "Read-only SQL access to Oracle Fusion Cloud through BI Publisher. Use run_sql with one SELECT at a time.",
      } });
    }
    if (method === "ping") return send({ jsonrpc: "2.0", id, result: {} });
    if (method === "tools/list") return send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
    if (method === "tools/call") {
      try {
        const data = await callToolByName(params?.name, params?.arguments);
        return send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data } });
      } catch (e) {
        const err = { error: e.message, detail: e.detail || undefined };
        return send({ jsonrpc: "2.0", id, result: { isError: true, content: [{ type: "text", text: JSON.stringify(err) }], structuredContent: err } });
      }
    }
    if (method === "resources/list") return send({ jsonrpc: "2.0", id, result: { resources: [] } });
    if (method === "prompts/list") return send({ jsonrpc: "2.0", id, result: { prompts: [] } });
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found: " + method } });
  } catch (e) {
    send({ jsonrpc: "2.0", id, error: { code: -32603, message: e.message } });
  }
}

{
  const rl = createInterface({ input: process.stdin });
  rl.on("line", (line) => {
    if (!line.trim()) return;
    let msg; try { msg = JSON.parse(line); } catch { return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); }
    Promise.resolve(handle(msg));
  });
  let a = null; try { a = active(); } catch {}
  process.stderr.write(`oracle-fusion MCP server ${VERSION} ready (active connection: ${a?.name || "none yet"})\n`);
}
