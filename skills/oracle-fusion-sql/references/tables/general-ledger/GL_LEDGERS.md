# GL_LEDGERS

**Module:** General Ledger
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** GL
**Source:** Oracle Fusion Cloud Financials 25D — https://docs.oracle.com/en/cloud/saas/financials/25d/oedmf/glledgers-28219.html

## Description
GL_LEDGERS contains information about the ledgers defined in the Accounting Setup Manager and the ledger sets defined in the Ledger Set form. Each row includes the ledger or ledger set name, short name, description, ledger currency, calendar, period type, chart of accounts, and other information. Some columns in this table are not applicable for ledger sets, in which case default values are inserted. `OBJECT_TYPE_CODE` distinguishes an actual ledger row from a ledger-set row; `LEDGER_CATEGORY_CODE` further classifies a ledger as `PRIMARY`, `SECONDARY`, or `ALC` (reporting currency).

This is the ledger-definition table that `GL_BALANCES.LEDGER_ID` and every subledger's ledger-context column (e.g. the legacy `SET_OF_BOOKS_ID`-style references that `RA_CUSTOMER_TRX_ALL`-type tables carry forward) ultimately resolve against. `CHART_OF_ACCOUNTS_ID` identifies the key flexfield structure (chart of accounts) assigned to the ledger, `CURRENCY_CODE` is the ledger's functional currency, and `PERIOD_SET_NAME`/`ACCOUNTED_PERIOD_TYPE` identify the accounting calendar and period type assigned to the ledger — join `PERIOD_SET_NAME` to `GL_PERIODS.PERIOD_SET_NAME` to resolve which accounting periods belong to a given ledger's calendar. `COMPLETE_FLAG`/`COMPLETION_STATUS_CODE` indicate whether the ledger's setup (accounting setup, subledger accounting method, and so on) has been finished, and `LATEST_OPENED_PERIOD_NAME` tracks the most recently opened accounting period for the ledger. A family of `*_CODE_COMBINATION_ID`/`*_CCID` columns (`RET_EARN_CODE_COMBINATION_ID`, `CUM_TRANS_CODE_COMBINATION_ID`, `RES_ENCUMB_CODE_COMBINATION_ID`, `NET_INCOME_CODE_COMBINATION_ID`, `ROUNDING_CODE_COMBINATION_ID`, `CROSS_LGR_CLR_ACC_CCID`, `INTERCO_GAIN_LOSS_CCID`) point to `GL_CODE_COMBINATIONS.CODE_COMBINATION_ID` for the ledger's default retained-earnings, cumulative translation adjustment, reserve-for-encumbrance, net income, rounding, and intercompany accounts.

## Primary Key
| Name | Columns |
| --- | --- |
| GL_LEDGERS_PK | LEDGER_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| LEDGER_ID | NUMBER | | 18 | Yes | Unique ledger identifier. |
| NAME | VARCHAR2 | 30 | | Yes | User entered unique ledger name. |
| SHORT_NAME | VARCHAR2 | 20 | | Yes | User entered unique ledger short name. |
| DESCRIPTION | VARCHAR2 | 240 | | | Description of the ledger definition. |
| LEDGER_CATEGORY_CODE | VARCHAR2 | 30 | | Yes | Type of ledger. Valid values are PRIMARY, SECONDARY and ALC. |
| OBJECT_TYPE_CODE | VARCHAR2 | 1 | | Yes | Ledger type (ledger or ledger set). |
| LE_LEDGER_TYPE_CODE | VARCHAR2 | 1 | | Yes | Ledger legal type (legal or management). |
| COMPLETION_STATUS_CODE | VARCHAR2 | 30 | | | Ledger setup status (Not Started, Incomplete, and Complete). |
| CONFIGURATION_ID | NUMBER | | 18 | | Link to an accounting setup identifier. |
| CHART_OF_ACCOUNTS_ID | NUMBER | | 18 | Yes | Key flexfield structure identifier. |
| CURRENCY_CODE | VARCHAR2 | 15 | | Yes | Functional currency of the ledger. |
| PERIOD_SET_NAME | VARCHAR2 | 15 | | Yes | A period of time, extending from one date to another, defined by a party to quantify the fiscal position of the business. It can be divided into accounting periods. |
| ACCOUNTED_PERIOD_TYPE | VARCHAR2 | 15 | | Yes | Period type assigned to the ledger. |
| FIRST_LEDGER_PERIOD_NAME | VARCHAR2 | 15 | | Yes | First ledger accounting period name. |
| LATEST_OPENED_PERIOD_NAME | VARCHAR2 | 15 | | | Latest opened accounting period name. |
| LATEST_ENCUMBRANCE_YEAR | NUMBER | | 18 | | Latest open year for encumbrances. |
| RET_EARN_CODE_COMBINATION_ID | NUMBER | | 18 | Yes | Retained earnings key flexfield identifier. |
| CUM_TRANS_CODE_COMBINATION_ID | NUMBER | | 18 | | Cumulative translation adjustment key flexfield identifier. |
| RES_ENCUMB_CODE_COMBINATION_ID | NUMBER | | 18 | | Reserve for encumbrance key flexfield identifier. |
| NET_INCOME_CODE_COMBINATION_ID | NUMBER | | 18 | | Net income key flexfield identifier. |
| ROUNDING_CODE_COMBINATION_ID | NUMBER | | 18 | | Track rounding imbalances key flexfield identifier. |
| CROSS_LGR_CLR_ACC_CCID | NUMBER | | 18 | | Cross ledger clearing account combination identifier. |
| INTERCO_GAIN_LOSS_CCID | NUMBER | | 18 | | Intercompany gain loss code combination identifier. |
| SUSPENSE_ALLOWED_FLAG | VARCHAR2 | 1 | | Yes | Indicates whether suspense posting is allowed. |
| ALLOW_INTERCOMPANY_POST_FLAG | VARCHAR2 | 1 | | Yes | Allow intercompany posting flag. |
| TRACK_ROUNDING_IMBALANCE_FLAG | VARCHAR2 | 1 | | Yes | Indicates whether rounding imbalances are tracked. |
| ENABLE_AVERAGE_BALANCES_FLAG | VARCHAR2 | 1 | | Yes | Indicates whether average balances are maintained for the ledger. |
| ENABLE_BUDGETARY_CONTROL_FLAG | VARCHAR2 | 1 | | Yes | Indicates whether budgetary control is enabled. |
| REQUIRE_BUDGET_JOURNALS_FLAG | VARCHAR2 | 1 | | Yes | Journal required for budget flag. |
| ENABLE_JE_APPROVAL_FLAG | VARCHAR2 | 1 | | Yes | Enable journal entry approval flag. |
| ENABLE_AUTOMATIC_TAX_FLAG | VARCHAR2 | 1 | | Yes | Indicates whether automatic tax is enabled. |
| CONSOLIDATION_LEDGER_FLAG | VARCHAR2 | 1 | | Yes | Indicates whether the ledger is a consolidation ledger. |
| ENABLE_RECONCILIATION_FLAG | VARCHAR2 | 1 | | Yes | Enable journal reconciliation flag. |
| JRNLS_GROUP_BY_DATE_FLAG | VARCHAR2 | 1 | | | Indicates how journal import will group journal lines by accounting date. |
| AUTOREV_AFTER_OPEN_PRD_FLAG | VARCHAR2 | 1 | | | General Ledger automatically submits the AutoReverse program when a new period is first opened when this flag is enabled. |
| PRIOR_PRD_NOTIFICATION_FLAG | VARCHAR2 | 1 | | | When this flag is enabled, Oracle Fusion General Ledger notifies a user when a journal is entered for a prior period. |
| TRANSLATE_EOD_FLAG | VARCHAR2 | 1 | | Yes | Indicates whether the end of day average balances are translated. |
| TRANSACTION_CALENDAR_ID | NUMBER | | 18 | | Transaction calendar identifier. Foreign key to GL_TRANSACTION_CALENDAR. |
| BAL_SEG_VALUE_OPTION_CODE | VARCHAR2 | 1 | | Yes | Indicates whether all segment values or specific segment values are assiged to ledger. |
| BAL_SEG_COLUMN_NAME | VARCHAR2 | 25 | | Yes | Ledger chart of accounts balancing segment name. |
| BAL_SEG_VALUE_SET_ID | NUMBER | | 18 | Yes | Ledger chart of accounts balancing segment value set identifier. |
| MGT_SEG_VALUE_OPTION_CODE | VARCHAR2 | 1 | | Yes | Management segment value option. |
| MGT_SEG_COLUMN_NAME | VARCHAR2 | 25 | | | Ledger chart of accounts management segment name. |
| MGT_SEG_VALUE_SET_ID | NUMBER | | 18 | | Management segment value set identifier. |
| AUTOMATICALLY_CREATED_FLAG | VARCHAR2 | 1 | | Yes | Automatically created flag used for ledger sets. |
| IMPLICIT_LEDGER_SET_ID | NUMBER | | 18 | | Implicit ledger set created during ledger creation. |
| IMPLICIT_ACCESS_SET_ID | NUMBER | | 18 | | Implicit access set identifier. Foreign key to GL_ACCESS_SETS. |
| SLA_ACCOUNTING_METHOD_CODE | VARCHAR2 | 30 | | | Subledger accounting method code. |
| SLA_LEDGER_CASH_BASIS_FLAG | VARCHAR2 | 1 | | | Subledger cash basis accounting flag. |
| FUTURE_ENTERABLE_PERIODS_LIMIT | NUMBER | | 18 | Yes | Number of future enterable periods. |
| STRICT_PERIOD_CLOSE_FLAG | VARCHAR2 | 1 | | | Used to determine for a given period whether the period close process should error out if a period in a certain set of subledgers is not yet closed, or if there are unprocessed/partly processed transactions lying in both subledgers and general ledger. |
| COMPLETE_FLAG | VARCHAR2 | 1 | | | Ledger configuration completion status flag. |
| PARTITION_GROUP_CODE | VARCHAR2 | 15 | | | Partition grouping information for this ledger which, combined with the journal or balance period, determines the database partition in which journals or balances for this ledger are stored. |
| THRESHOLD_AMOUNT | NUMBER | | | | Threshold amount allows creation of an additional balancing journal line if the accounted debit and accounted credit offset is more than a certain amount. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. The number is compared at the start and end of a transaction to detect whether another session has updated the row since it was queried. |

Note: this table has approximately 128 columns in Oracle's actual doc (25D). The 60 columns above (identifiers, chart of accounts/currency/calendar assignment, default GL accounts, ledger-level posting/translation/budgetary-control flags, and audit "who" columns) were retained for brevity. Roughly 68 columns were omitted, covering: the full descriptive flexfield segment set (`ATTRIBUTE1`-`15`, `ATTRIBUTE_NUMBER1`-`5`, `ATTRIBUTE_DATE1`-`5`, `ATTRIBUTE_CATEGORY`); additional Subledger Accounting configuration columns (`SLA_ACCOUNTING_METHOD_TYPE`, `SLA_DESCRIPTION_LANGUAGE`, `SLA_ENTERED_CUR_BAL_SUS_CCID`, `SLA_SEQUENCING_FLAG`, `SLA_BAL_BY_LEDGER_CURR_FLAG`, `SLA_LEDGER_CUR_BAL_SUS_CCID`, `ENABLE_SECONDARY_TRACK_FLAG`, `ENABLE_REVAL_SS_TRACK_FLAG`); average-balance translation rate-type columns (`DAILY_TRANSLATION_RATE_TYPE`, `PERIOD_AVERAGE_RATE_TYPE`, `PERIOD_END_RATE_TYPE`, `BUDGET_PERIOD_AVG_RATE_TYPE`, `BUDGET_PERIOD_END_RATE_TYPE`, `TRANSLATE_QATD_FLAG`, `TRANSLATE_YATD_FLAG`); document-sequencing columns (`SEQUENCING_MODE_CODE`, `DOC_SEQUENCING_OPTION_CODE`, `ENF_SEQ_DATE_CORRELATION_CODE`, `AR_DOC_SEQUENCING_OPTION_FLAG`, `AP_DOC_SEQUENCING_OPTION_FLAG`); ledger-set-specific columns (`LEDGER_SET_CLASSIFICATION_CODE`, `LEDGER_SET_CURRENCY_CODE`); posting-cutoff columns (`POSTING_CUTOFF_FLAG`, `POSTING_CUTOFF_DATE`, `POSTING_CUTOFF_TIMEZONE_CODE`); and miscellaneous internal/administrative columns (`CRITERIA_SET_ID`, `LEDGER_ATTRIBUTES`, `USSGL_OPTION_CODE`, `VALIDATE_JOURNAL_REF_DATE`, `REVAL_FROM_PRI_LGR_CURR`, `POP_UP_STAT_ACCOUNT_FLAG`, `NUMBER_OF_PROCESSORS`, `PROCESSING_UNIT_SIZE`, `RELEASE_UPGRADE_FROM`, `NET_CLOSING_BAL_FLAG`, `AUTOMATE_SEC_JRNL_REV_FLAG`, `MINIMUM_THRESHOLD_AMOUNT`, `INCOME_STMT_ADB_STATUS_CODE`, `BALANCE_MJE_BY_CURRENCY_FLAG`, `SINGLE_CURRENCY_JOURNAL_FLAG`, `CREATE_JE_FLAG`). See the source URL for the complete list.
