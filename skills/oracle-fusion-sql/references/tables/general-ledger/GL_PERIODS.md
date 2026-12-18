# GL_PERIODS

**Module:** General Ledger
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** GL
**Source:** Oracle Fusion Cloud Financials 25D — https://docs.oracle.com/en/cloud/saas/financials/25d/oedmf/glperiods-23652.html

## Description
GL_PERIODS contains information about the accounting periods that are defined using the Accounting Calendar form. Each row includes the start date and end date of the period, period type, fiscal year, period number, and other information. There is a one-to-many relationship between a row in `GL_PERIOD_SETS` and rows in this table: `PERIOD_SET_NAME` identifies which accounting calendar (period set) a period belongs to, and that same `PERIOD_SET_NAME` is assigned to one or more ledgers via `GL_LEDGERS.PERIOD_SET_NAME`.

`START_DATE`/`END_DATE` define the period's date range and are the columns most commonly used in report SQL to resolve "which accounting period does a given date fall in" (e.g. `:p_date BETWEEN gp.START_DATE AND gp.END_DATE`, joined through the ledger's `PERIOD_SET_NAME`). `PERIOD_NAME` is the period's unique display code (for example `Jan-25`), the same value stored on `GL_BALANCES.PERIOD_NAME` and on journal headers throughout GL. `PERIOD_YEAR`, `PERIOD_NUM`, `QUARTER_NUM`, and `PERIOD_TYPE` give the calendar hierarchy (year/quarter/period-within-year and period granularity such as Monthly or Weekly) without having to parse `PERIOD_NAME`. `ADJUSTMENT_PERIOD_FLAG` marks non-standard periods (for example a 13th/adjustment period) that fall outside the normal monthly cycle.

**Important caveat on "period status":** GL_PERIODS itself does not carry the open/closed/future-enterable/permanently-closed posting status that reports usually mean by "period status" — that status is ledger- and application-specific (a period can be open for GL but closed for Payables in the same calendar) and lives on the companion table `GL_PERIOD_STATUSES` (primary key `APPLICATION_ID, LEDGER_ID, PERIOD_NAME`), whose `CLOSING_STATUS` column holds the actual `O`/`F`/`C`/`P`/`N` status code. GL_PERIODS's own `CONFIRMATION_STATUS` column only reflects whether the calendar period definition itself has been confirmed, not whether it is open for posting. Join `GL_PERIOD_STATUSES.(LEDGER_ID, PERIOD_NAME)` to `GL_LEDGERS.LEDGER_ID` / `GL_PERIODS.PERIOD_NAME` when a report needs true period-open/closed logic.

## Primary Key
| Name | Columns |
| --- | --- |
| GL_PERIODS_PK_ | LAST_UPDATE_DATE, LAST_UPDATED_BY, PERIOD_SET_NAME, PERIOD_NAME |

Note: this is the primary key as documented on Oracle's own reference page (unusual in that it embeds the "who" columns `LAST_UPDATE_DATE`/`LAST_UPDATED_BY` alongside the natural key). For practical report-writing purposes, `PERIOD_SET_NAME` + `PERIOD_NAME` is the natural business-unique key for a period — that combination is also exposed as the non-unique index `GL_PERIODS_N1_`.

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| PERIOD_NAME | VARCHAR2 | 15 | | Yes | System generated accounting period name. |
| PERIOD_SET_NAME | VARCHAR2 | 15 | | Yes | Name of the accounting calendar. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| START_DATE | DATE | | | | Date when the accounting period begins. |
| END_DATE | DATE | | | | Date when the accounting period ends. |
| YEAR_START_DATE | DATE | | | | Date when the year containing this accounting period starts. |
| QUARTER_START_DATE | DATE | | | | Date when the quarter containing this accounting period starts. |
| PERIOD_TYPE | VARCHAR2 | 15 | | | Accounting period type. Examples are Weekly, Monthly, Quarterly. |
| PERIOD_YEAR | NUMBER | | 18 | | Denotes the accounting calendar year represented by a numerical value, such as 2009. |
| PERIOD_NUM | NUMBER | | 18 | | Unique period number within accounting calendar year. |
| QUARTER_NUM | NUMBER | | 18 | | Quarter number of accounting period. |
| ENTERED_PERIOD_NAME | VARCHAR2 | 15 | | | User entered accounting period name. |
| ADJUSTMENT_PERIOD_FLAG | VARCHAR2 | 1 | | | Calendar period adjustment status. |
| DESCRIPTION | VARCHAR2 | 240 | | | User defined description of the period. |
| CONFIRMATION_STATUS | VARCHAR2 | 1 | | | Period confirmation status of the period. |
| ENTERPRISE_ID | NUMBER | | 18 | | Enterprise or business group identifier. |
| FISCAL_YEAR | VARCHAR2 | 30 | | | The fiscal year of a period for Budgetary Control Only Calendars. Free text field. Not validated. |
| CREATION_DATE | TIMESTAMP | | | | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | | Who column: indicates the user who created the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | | Used to implement optimistic locking. This number is incremented every time that the row is updated. The number is compared at the start and end of a transaction to detect whether another session has updated the row since it was queried. |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 150 | | | Descriptive Flexfield: structure definition of the user descriptive flexfield. |
| ATTRIBUTE1 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE2 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE3 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE4 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE5 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE6 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE7 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE8 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER1 | NUMBER | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER2 | NUMBER | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER3 | NUMBER | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER4 | NUMBER | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER5 | NUMBER | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE1 | DATE | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE2 | DATE | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE3 | DATE | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE4 | DATE | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE5 | DATE | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| GLOBAL_ATTRIBUTE_CATEGORY | VARCHAR2 | 30 | | | Global Descriptive Flexfield: structure definition of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE1 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE2 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE3 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE4 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE5 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE6 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE7 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE8 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE9 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE10 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE11 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE12 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE13 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE14 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE15 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE16 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE17 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE18 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE19 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE20 | VARCHAR2 | 150 | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE_NUMBER1 | NUMBER | | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE_NUMBER2 | NUMBER | | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE_NUMBER3 | NUMBER | | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE_NUMBER4 | NUMBER | | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE_NUMBER5 | NUMBER | | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE_DATE1 | DATE | | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE_DATE2 | DATE | | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE_DATE3 | DATE | | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE_DATE4 | DATE | | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| GLOBAL_ATTRIBUTE_DATE5 | DATE | | | | Global Descriptive Flexfield: segment of the global descriptive flexfield. |
| AUDIT_ACTION_TYPE_ | VARCHAR2 | 10 | | | Action type audit column — values include INSERT, UPDATE, and DELETE. |
| AUDIT_CHANGE_BIT_MAP_ | VARCHAR2 | 1000 | | | Used to store a bit map of 1s and 0s for each column in the table, for audit-history change tracking. |
| AUDIT_IMPERSONATOR_ | VARCHAR2 | 64 | | | Original impersonator user, for audit-history tracking. |

This is the complete column list from Oracle's documentation (75 columns) — not condensed.
