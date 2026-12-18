# Writing SQL for Oracle Fusion Cloud

These rules apply to queries run through the dynamic SQL report (`fusion-sql run`, or the `run_sql` MCP tool). They're based on standard BI Publisher data model practice for Fusion, adapted for ad-hoc querying.

## Hard rules

- **Send one read-only statement.** That means one `SELECT`, or a `WITH ... SELECT`, with no trailing semicolon. No DML, no DDL, no PL/SQL. The runner refuses anything else.
- **Use literals, not parameters.** Don't use bind variables (`:P_X`) or lexicals (`&X`). Write the user's values straight into the SQL. If a value is missing (a business unit name, an inventory org code), put an obvious placeholder such as `'YOUR_BU_NAME'` and tell the user.
- **Alias every selected column in `UPPER_SNAKE_CASE`.** The alias becomes the XML tag BI Publisher returns, so an expression without an alias produces an unusable column name.
- **Never invent a column.** Check the table in `references/tables/` (or run `fusion-sql schema describe <TABLE>`). If the table isn't in the reference, read the live data dictionary:
  ```sql
  SELECT column_name, data_type FROM all_tab_columns WHERE table_name = 'XX_TABLE' ORDER BY column_id
  ```
  If neither confirms the column, say so. Don't guess.
- **Don't add `ROWNUM`.** The runner wraps the query and applies the row cap itself (`--max-rows`, default 500, maximum 5000).

## Choosing columns and filters

- Select 5 to 15 useful columns. Pair IDs with names people can read: supplier name, BU name, item number, buyer name. Avoid `SELECT *` on wide tables.
- Add an `ORDER BY` that matches the question.
- On large transaction tables (PO, AP, AR, GL, inventory transactions), add a date filter when the request implies recency, for example `creation_date >= TRUNC(SYSDATE) - 30`. Unfiltered scans can run into the roughly 2-minute timeout.
- Keep amounts and dates raw (no `TO_CHAR`) unless the user asks for formatting. Then they sort and export correctly.

## Fusion data model patterns

- **Multi-org tables end in `_ALL`.** Filter or show the business unit through `PRC_BU_ID`, `REQ_BU_ID`, `ORG_ID`, `BU_ID` and similar columns. To get names, join `FUN_ALL_BUSINESS_UNITS_V` (or `HR_ALL_ORGANIZATION_UNITS_TL` with `LANGUAGE = USERENV('LANG')`).
- **`_B` / `_TL` pairs.** Join the `_TL` table with `LANGUAGE = USERENV('LANG')`, or you get one row per installed language.
- **Date-effective `_F` tables** (HCM, some setups). Use `TRUNC(SYSDATE) BETWEEN effective_start_date AND effective_end_date` to get the current row.
- **Lookups.** `FND_LOOKUP_VALUES` has one row per language and per set. Filter `LANGUAGE`, `VIEW_APPLICATION_ID` and `SET_ID` as needed, or use `FND_LOOKUPS` or a module's `*_LOOKUPS` view. Prefer a lookup join over a hard-coded `DECODE` of codes.
- **Views.** Prefer sanctioned views over base tables where you know them. When unsure whether a view exists, query `ALL_VIEWS` / `ALL_TAB_COLUMNS`.
- **Data security.** The dynamic SQL report runs as the BI Publisher database connection. Fusion's business-unit and ledger data security (VPD) is not applied, so the user may see rows they couldn't see in the UI. Don't use this to work around access controls. Mention it when results look broader than expected.
- **Join paths.** For the main flows (requisition → PO → receipt, order → fulfilment → shipment, AR invoice → lines → distributions → tax, GL balances, TCA party / customer), see `join-paths.md`.

## When a query fails

| Error | Usual cause | Fix |
| --- | --- | --- |
| `ORA-00904: invalid identifier` | Wrong column name, or an alias used in `WHERE` | Check the column in the reference or `ALL_TAB_COLUMNS`. Repeat the expression in `WHERE` instead of using its alias. |
| `ORA-00942: table or view does not exist` | Wrong name, or not visible to the BI connection | Check `ALL_TABLES` / `ALL_VIEWS`, and try the `_ALL`, `_V` or `_VL` variant. |
| `ORA-01427: single-row subquery returns more than one row` | A missing `_TL` language filter, or a 1-to-many join in a scalar subquery | Add `LANGUAGE = USERENV('LANG')`, or aggregate. |
| `ORA-00918: column ambiguously defined` | A column in two joined tables without a table alias | Qualify every column with its table alias. |
| `ORA-01861` / `ORA-01843` (date format) | A date compared to a string | Use `DATE '2026-01-31'` or `TO_DATE('2026-01-31','YYYY-MM-DD')`. |
| Timeout | Full scan of a big table | Add selective filters (date, BU, status) and drop unneeded joins. |
| HTTP 401 / 403 | Wrong user or password, an SSO-only account, or a user without access to the report | Use a Fusion user with its own password that can run the report. |
