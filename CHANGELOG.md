# Changelog

## 1.2.0
- Packaged as a portable Agent Skill (`skills/oracle-fusion-sql/`) with a 94-table Fusion reference, SQL conventions and join paths.
- New `fusion-sql` CLI: `run`, `test`, `profile`, `schema`, `encode`, `url`.
- Shared core library for the CLI and the MCP server. Each call can pick a profile, and concurrent calls can't mix connections.
- Self-contained table reference: `npm run build:catalog` regenerates `catalog.json` and `tables/INDEX.md` from the table files.
- `npm test` suite against a fake BI Publisher endpoint. `npm run build:mcpb` builds the Claude Desktop extension.

## 1.1.1
- Desktop extension renamed "Oracle Fusion SQL Query Tool".

## 1.1.0
- Connection profiles (DEV/TEST/PROD) managed from the query tool, with passwords in the OS keychain.

## 1.0.0
- First local MCP bridge: `run_sql` and `test_connection` through BI Publisher `runReport`.
