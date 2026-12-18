# Fusion query tool (Claude artifact)

`index.html` is a browser console for asking in English, reviewing the SQL Claude writes, and browsing results in a sortable, filterable grid. It also has a table browser, query history, CSV export and a Connection panel for profiles.

It runs only as a **Claude artifact**, because it uses Claude's page capabilities:
- `sample` lets the page ask Claude to write the SQL.
- `mcp` reaches the desktop extension, registered as `host:Oracle_Fusion_SQL_Query_Tool` (or `host:oracle-fusion` for a config-file install).
- `downloads` handles CSV export.

To publish your own copy, publish `index.html` together with `skills/oracle-fusion-sql/references/catalog.json` (served as `catalog.json`). Then declare those capabilities with the tools `run_sql`, `test_connection`, `get_config`, `save_profile`, `use_profile` and `delete_profile`. Running queries needs the Claude desktop app with the extension installed.
