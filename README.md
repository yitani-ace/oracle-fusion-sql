# Oracle Fusion SQL

**Author:** Yasser Itani · **Published:** 18 December 2026 · **License:** [MIT](LICENSE)

Ask an AI agent for Oracle Fusion Cloud data in plain English. The agent finds the right tables, writes Fusion SQL, runs it read-only through BI Publisher, and shows you the rows.

This repo contains:

| Part | What it is | Who uses it |
| --- | --- | --- |
| `skills/oracle-fusion-sql/` | An [Agent Skills](https://agentskills.io) skill: `SKILL.md`, Fusion SQL conventions, join paths and a 94-table column reference | Any agent that reads SKILL.md (Claude, Codex, Cursor, Gemini CLI, GitHub Copilot and others), or any LLM you paste the instructions into |
| `skills/oracle-fusion-sql/scripts/fusion-sql.mjs` | `fusion-sql`, a zero-dependency CLI: run SQL, manage connections, search the table reference | People, and any agent that can run shell commands |
| `skills/oracle-fusion-sql/scripts/mcp-server.mjs` | An MCP server with the same functions | MCP clients: Claude Desktop/Code, Cursor, VS Code, Codex, Gemini CLI |
| `extension/` and `npm run build:mcpb` | The MCP server packaged as a one-click Claude Desktop extension | Claude Desktop users (your org admin may need to allow it) |
| `fusion-setup/` | The BI Publisher dynamic SQL data model and report that queries run through | Set up once per Fusion pod |
| `apps/claude-query-tool/` | A browser query console that runs as a Claude artifact | Optional |

Everything runs on Node.js 18+ and needs no `npm install`.

## How it works

```
agent ──(skill instructions)──▶ writes SQL
      ──(fusion-sql CLI or MCP run_sql)──▶ HTTPS SOAP: BI Publisher ExternalReportWSSService.runReport
                                           └▶ FusionSQL report (base64 SQL → REF CURSOR) ──▶ rows
```

The runner accepts one `SELECT`/`WITH` statement, wraps it with a row cap, base64-encodes it and calls the FusionSQL report. It then parses the XML rows into `{columns, rows}`. Plain and MTOM SOAP responses are both handled, and so is CSV output.

## Setup

1. **Fusion (once per pod, about 10 minutes):** create the dynamic SQL data model and report. See [`fusion-setup/README.md`](fusion-setup/README.md), and **read its security section first**.
2. **Get the code:** `git clone <this repo>`. Optionally run `npm link` to put `fusion-sql` and `fusion-sql-mcp` on your PATH.
3. **Add a connection.** You type the password at a hidden prompt, and it goes to the OS keychain where one is available:
   ```bash
   fusion-sql profile add DEV --url https://<pod>.fa.<dc>.oraclecloud.com --user <user>
   fusion-sql test
   ```
   Without `npm link`, run `node skills/oracle-fusion-sql/scripts/fusion-sql.mjs ...` instead.
4. **Give it to your agent.** Install the skill ([`docs/install-skill.md`](docs/install-skill.md)), connect the MCP server ([`docs/mcp-clients.md`](docs/mcp-clients.md)), or both.

## CLI quick reference

```bash
fusion-sql run "SELECT segment1 AS PO_NUMBER, creation_date AS CREATED FROM po_headers_all WHERE creation_date > SYSDATE - 7"
fusion-sql run -f query.sql --max-rows 2000 --format csv --out pos.csv
fusion-sql run "..." --profile PROD          # one-off run on another saved connection
fusion-sql schema search receipt not invoiced
fusion-sql schema describe RCV_TRANSACTIONS
fusion-sql schema joins                      # join paths and conventions
fusion-sql profile list | use TEST | remove TEST
fusion-sql encode "SELECT ..."               # base64 for the data model's query parameter (BIP sample data)
fusion-sql url "SELECT ..."                  # browser link that runs it under your own (SSO) sign-in
```

Output is a table in a terminal and JSON when piped, so agents can parse it. Use `--format json|csv|tsv|table` to choose.

## Where things are stored

| What | Where |
| --- | --- |
| Connection profiles | `~/.fusion-sql-bridge/config.json` (file mode 600). Change the folder with `FUSION_BRIDGE_HOME`. |
| Passwords | macOS Keychain, or the Linux keyring through `secret-tool`. Otherwise `~/.fusion-sql-bridge/secrets.json`, readable only by your user; this is what happens on Windows. |
| Environment fallback, used when no profile is saved | `FUSION_URL`, `FUSION_USERNAME`, `FUSION_PASSWORD` or `FUSION_PASSWORD_CMD`, `FUSION_REPORT_PATH`, `FUSION_QUERY_PARAM` |
| Limits | `FUSION_TIMEOUT_MS` (default 110000), `FUSION_MAX_ROWS` (default 5000) |

The CLI, the MCP server and the Claude Desktop extension all share these profiles.

## Security

- **Data security is bypassed.** The dynamic SQL report runs any SELECT that BI Publisher's database connection can see, without Fusion's business-unit and ledger data security. Restrict who can run it (see `fusion-setup/`), and start in a non-production pod.
- **Read-only.** The runner refuses anything but one SELECT/WITH, and a REF CURSOR can't execute DML. Who can run the report is still the real control.
- **Passwords.** They never pass through the agent: `profile add` reads them at a hidden prompt or from stdin. Agents are told never to ask for one.
- **SSO accounts don't work.** Basic authentication needs a Fusion user that has its own password, such as an integration user.

## Development

```bash
npm test              # 15 tests against a fake BI Publisher endpoint
npm run build:mcpb    # dist/oracle-fusion-sql-<version>.mcpb (uses npx @anthropic-ai/mcpb)
```

### About the table reference

`skills/oracle-fusion-sql/references/tables/` has one Markdown file per Fusion table or view. Each file gives the columns, types, Oracle's column comments, the primary key, and a **Source** line naming where that file's information came from. Most sources are Oracle's published table documentation; a few files flag gaps where Oracle's page couldn't be reached, so check those against a live instance. `join-paths.md` covers how the tables join, and `tables/INDEX.md` lists them all.

`catalog.json`, the searchable form used by `fusion-sql schema` and the query tool, and `tables/INDEX.md` are generated from those files. After editing or adding a table file, run:

```bash
npm run build:catalog
```

## License

MIT. See [LICENSE](LICENSE). Copyright (c) 2026 Yasser Itani.
