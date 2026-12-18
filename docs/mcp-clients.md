# Connecting the MCP server

The server is `skills/oracle-fusion-sql/scripts/mcp-server.mjs`. It talks MCP over stdio, needs Node 18+, and has no dependencies. Replace `/ABS/PATH` below with the absolute path to your clone. On Windows, write it in JSON as `C:\\Users\\you\\oracle-fusion-sql\\...`.

**Tools:**
- `run_sql` takes `sql`, `max_rows` and `profile`.
- `test_connection` takes `profile`.
- `get_config`, `save_profile`, `use_profile` and `delete_profile` manage connections.

Connections are shared with the `fusion-sql` CLI, so you can add them with `fusion-sql profile add`. The server needs no environment variables.

These config formats were current when this was written. If one doesn't load, check your client's MCP docs.

## Claude Desktop

The easiest route is the extension. Run `npm run build:mcpb` and install `dist/oracle-fusion-sql-<version>.mcpb` from **Settings > Desktop app > Extensions > Advanced settings > Install Extension**. If your organization uses an allowlist, an Owner adds it under **Organization settings > Connectors > Desktop > Add custom extension**.

Or edit `claude_desktop_config.json`: `~/Library/Application Support/Claude/` on macOS, `%APPDATA%\Claude\` on Windows.

```json
{ "mcpServers": { "oracle-fusion": { "command": "node", "args": ["/ABS/PATH/skills/oracle-fusion-sql/scripts/mcp-server.mjs"] } } }
```

## Claude Code

```bash
claude mcp add oracle-fusion -- node /ABS/PATH/skills/oracle-fusion-sql/scripts/mcp-server.mjs
```

## Cursor

`~/.cursor/mcp.json` (all projects) or `.cursor/mcp.json` (one project):

```json
{ "mcpServers": { "oracle-fusion": { "command": "node", "args": ["/ABS/PATH/skills/oracle-fusion-sql/scripts/mcp-server.mjs"] } } }
```

## VS Code (GitHub Copilot agent mode)

`.vscode/mcp.json`:

```json
{ "servers": { "oracle-fusion": { "type": "stdio", "command": "node", "args": ["/ABS/PATH/skills/oracle-fusion-sql/scripts/mcp-server.mjs"] } } }
```

## OpenAI Codex CLI

`~/.codex/config.toml`:

```toml
[mcp_servers.oracle-fusion]
command = "node"
args = ["/ABS/PATH/skills/oracle-fusion-sql/scripts/mcp-server.mjs"]
```

## Gemini CLI

`~/.gemini/settings.json`:

```json
{ "mcpServers": { "oracle-fusion": { "command": "node", "args": ["/ABS/PATH/skills/oracle-fusion-sql/scripts/mcp-server.mjs"] } } }
```

## Any other MCP client

Use the stdio command `node /ABS/PATH/skills/oracle-fusion-sql/scripts/mcp-server.mjs`.

## No MCP at all

Agents that can run shell commands can use the CLI directly. The skill tells them how.
