# GL_BALANCES

**Module:** General Ledger
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** GL
**Source:** Oracle Fusion Cloud Financials 26C — https://docs.oracle.com/en/cloud/saas/financials/26c/oedmf/glbalances-25513.html

## Description
GL_BALANCES contains actual, budget, and encumbrance balances for detail and summary accounts. This table stores ledger currency, foreign currency, and statistical balances for each accounting period that has ever been opened. `ACTUAL_FLAG` is either `A`, `B`, or `E` for actual, budget, or encumbrance balances, respectively. If `ACTUAL_FLAG` is `E`, then `ENCUMBRANCE_TYPE_ID` is required. GL_BALANCES stores period activity for an account in the `PERIOD_NET_DR` and `PERIOD_NET_CR` columns, and the period beginning balances in `BEGIN_BALANCE_DR`/`BEGIN_BALANCE_CR`. An account's year-to-date balance is calculated as `BEGIN_BALANCE_DR - BEGIN_BALANCE_CR + PERIOD_NET_DR - PERIOD_NET_CR`.

For foreign currency rows, the begin balance and period net columns hold the foreign currency balance, while the `_BEQ` (base-currency-equivalent) columns hold the converted ledger currency balance. `TRANSLATED_FLAG` set to `R` marks a row resulting from posted foreign currency journal entries as a candidate for revaluation; `Y`/`N` mark detail foreign currency balances resulting from translation as current/out-of-date. Summary foreign currency balances from translation have `TRANSLATED_FLAG` set to `NULL`. All summary account balances have `TEMPLATE_ID` not null. Columns ending in `_ADB` and the `REVALUATION_STATUS` column are not currently used.

## Primary Key
| Name | Columns |
| --- | --- |
| (unnamed) | LEDGER_ID, CODE_COMBINATION_ID, CURRENCY_CODE, PERIOD_NAME, ACTUAL_FLAG |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| LEDGER_ID | NUMBER | | 18 | Yes | Ledger identifier of Oracle Fusion General Ledger balance. |
| CODE_COMBINATION_ID | NUMBER | | 18 | Yes | Key flexfield combination identifier. |
| CURRENCY_CODE | VARCHAR2 | 15 | | Yes | Currency code of Oracle Fusion General Ledger balance. |
| PERIOD_NAME | VARCHAR2 | 15 | | Yes | Accounting period name code of Oracle Fusion General Ledger balance. |
| ACTUAL_FLAG | VARCHAR2 | 1 | | Yes | Balance type (Actual, Budget, or Encumbrance). |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| BUDGET_VERSION_ID | NUMBER | | 18 | | Not currently used. |
| ENCUMBRANCE_TYPE_ID | NUMBER | | 18 | | Encumbrance type defining column. |
| TRANSLATED_FLAG | VARCHAR2 | 1 | | | Translation status of the balance. |
| REVALUATION_STATUS | VARCHAR2 | 1 | | | Not currently used. |
| PERIOD_TYPE | VARCHAR2 | 15 | | | Accounting period type code of Oracle Fusion General Ledger balance. |
| PERIOD_YEAR | NUMBER | | 18 | | Accounting period year code of Oracle Fusion General Ledger balance. |
| PERIOD_NUM | NUMBER | | 18 | | Accounting period number code of Oracle Fusion General Ledger balance. |
| PERIOD_NET_DR | NUMBER | | | | Accounting period net debit balance. |
| PERIOD_NET_CR | NUMBER | | | | Accounting period net credit balance. |
| PERIOD_TO_DATE_ADB | NUMBER | | | | Not currently used. |
| QUARTER_TO_DATE_DR | NUMBER | | | | Quarter to date period debit balance. |
| QUARTER_TO_DATE_CR | NUMBER | | | | Quarter to date period credit balance. |
| QUARTER_TO_DATE_ADB | NUMBER | | | | Not currently used. |
| YEAR_TO_DATE_ADB | NUMBER | | | | Not currently used. |
| PROJECT_TO_DATE_DR | NUMBER | | | | Accumulated project debit balance (life to date balance). |
| PROJECT_TO_DATE_CR | NUMBER | | | | Accumulated project credit balance. |
| PROJECT_TO_DATE_ADB | NUMBER | | | | Not currently used. |
| BEGIN_BALANCE_DR | NUMBER | | | | Beginning period debit balance. |
| BEGIN_BALANCE_CR | NUMBER | | | | Beginning period credit balance. |
| PERIOD_NET_DR_BEQ | NUMBER | | | | Period net debit balance in base currency. |
| PERIOD_NET_CR_BEQ | NUMBER | | | | Period net credit balance in base currency. |
| QUARTER_TO_DATE_DR_BEQ | NUMBER | | | | Quarter to date debit balance in base currency. |
| QUARTER_TO_DATE_CR_BEQ | NUMBER | | | | Quarter to date credit balance in base currency. |
| PROJECT_TO_DATE_DR_BEQ | NUMBER | | | | Accumulated project debit balance (life to date balance) in base currency. |
| PROJECT_TO_DATE_CR_BEQ | NUMBER | | | | Accumulated project credit balance (life to date balance) in base currency. |
| BEGIN_BALANCE_DR_BEQ | NUMBER | | | | Beginning debit balance in base currency. |
| BEGIN_BALANCE_CR_BEQ | NUMBER | | | | Beginning credit balance in base currency. |
| TEMPLATE_ID | NUMBER | | 18 | | Summary template identifier. |
| ENCUMBRANCE_DOC_ID | NUMBER | | 18 | | Not currently used. |
| ENCUMBRANCE_LINE_NUM | NUMBER | | 18 | | Not currently used. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. |
| PARTITION_GROUP_CODE | VARCHAR2 | 15 | | | Partition grouping information which, combined with the period, determines the database partition this balance is stored in. |
