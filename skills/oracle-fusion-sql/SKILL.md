---
name: oracle-fusion-sql
description: Write, run and troubleshoot read-only SQL against Oracle Fusion Cloud (ERP, SCM, Procurement, Financials) through BI Publisher. Use when someone asks for Fusion data ("show me open POs over 10k", "which receipts aren't invoiced"), wants a Fusion SQL query written or fixed, needs table or column details for Fusion tables, or hits an ORA- error from a BIP data model.
license: MIT
compatibility: Writing SQL needs nothing else. Running it needs Node.js 18+ and network access to the Fusion pod, plus the FusionSQL dynamic SQL report set up in Fusion (fusion-setup/ in the repository).
metadata:
  version: "1.2.0"
  author: "Yasser Itani"
---

# Oracle Fusion SQL

Answer questions with data from Oracle Fusion Cloud: find the right tables, write Oracle SQL that follows Fusion's conventions, run it read-only through BI Publisher, fix it if it fails, and present the result.

## What's in this skill

- `references/sql-conventions.md`: the rules every query must follow, plus an ORA- error fix table. **Read it before writing SQL.**
- `references/join-paths.md`: join paths for the main flows (requisition → PO → receipt, order → shipment, AR, GL, TCA) and Fusion naming conventions.
- `references/tables/`: one file per Fusion table (94 tables) with columns, types, Oracle's comments, primary key and caveats. `references/tables/INDEX.md` lists them all.
- `scripts/fusion-sql.mjs`: a zero-dependency command-line tool that runs SQL, manages connections and searches the table reference.
- `scripts/mcp-server.mjs`: the same functions as an MCP server (`run_sql`, `test_connection`, profile tools).

## How to run things

Use whichever access you have, in this order:

1. **MCP tools.** If tools such as `run_sql` and `test_connection` from an "Oracle Fusion SQL" server are available, use them.
2. **Shell.** Run the CLI with Node 18+. The path is relative to this skill's folder:
   ```bash
   node scripts/fusion-sql.mjs test                           # check the active connection
   node scripts/fusion-sql.mjs run "SELECT ..." --max-rows 50 --format json
   node scripts/fusion-sql.mjs schema search purchase order   # find tables
   node scripts/fusion-sql.mjs schema describe PO_HEADERS_ALL # columns of one table
   ```
   When its output is piped, the CLI prints JSON: `{columns, rows, row_count, truncated, max_rows, elapsed_ms, profile}`, or `{error}` with exit code 1.
3. **No execution.** If you can't run anything, write the SQL and give the user ways to run it:
   - `node scripts/fusion-sql.mjs url "<SQL>"` builds a browser link that runs it under their own Fusion sign-in.
   - `node scripts/fusion-sql.mjs encode "<SQL>"` produces the base64 value for the data model's `query` parameter. That is also how to create BIP sample data.

If `test` reports no connection, the user has to add one. Their password is involved, so ask them to run this themselves rather than typing it into the chat:
```bash
node scripts/fusion-sql.mjs profile add DEV --url https://<pod>.fa.<dc>.oraclecloud.com --user <user>
```
Never ask for, echo or store a password yourself.

## Workflow

1. **Pin down the question.** Find out the business entity, filters (BU, dates, status), the columns the user wants, and how many rows. Ask only about values that block the query, such as which business unit. Otherwise choose sensible defaults and say what you chose.
2. **Find the tables.** Start from `join-paths.md` for the flow involved. Then read each table's file in `references/tables/`, or run `schema describe`. For a table that isn't in the reference, query `ALL_TAB_COLUMNS` (with `run --max-rows 300`) before using it.
3. **Write the SQL** following `sql-conventions.md`: one SELECT, literal values, `UPPER_SNAKE_CASE` aliases, readable names next to IDs, a date filter on large tables, and an `ORDER BY`. Start it with a short comment saying what it does and naming any placeholder.
4. **Test small.** Run with `--max-rows 5` (or `max_rows: 5`). If it fails, read the ORA- message, fix it with the error table in `sql-conventions.md`, and retry. Stop after 3 failed attempts, show the user the error and your best version, and ask.
5. **Run for real.** Use the row cap the user wants (default 500, maximum 5000). If `truncated` is true, say so and suggest a tighter filter or a higher cap.
6. **Present the result.**
   - Show a short table: the top rows or an aggregate, not thousands of rows.
   - Give the row count and anything notable.
   - Show the final SQL in a code block.
   - Add a one-line note on assumptions or placeholders.
   - For large results, use `--format csv --out file.csv` and point the user to the file.

## Guardrails

- **Read-only.** The runner rejects anything but a single SELECT or WITH. Don't try to work around that.
- **Data security.** The dynamic SQL report bypasses Fusion's row-level data security, so results may include business units or ledgers the user can't see in the UI. Don't use that to reach data the user shouldn't have. Point it out if results look broader than expected.
- **Personal data.** HCM, payroll, bank and personal data need care. Return only the columns the question needs, and avoid bulk exports of personal data unless the user explicitly needs them.
- **Production.** Prefer test environments for exploratory queries. On PROD, keep row caps low and filters selective.
- **No guessed schema.** Every column you use should come from the reference or the live dictionary. Say so when you couldn't verify one.
