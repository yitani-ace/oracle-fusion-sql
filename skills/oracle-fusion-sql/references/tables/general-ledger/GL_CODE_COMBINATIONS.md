# GL_CODE_COMBINATIONS

**Module:** General Ledger
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** GL
**Source:** Oracle Fusion Cloud Financials 25D — https://docs.oracle.com/en/cloud/saas/financials/25d/oedmf/glcodecombinations-22130.html

## Description
GL_CODE_COMBINATIONS contains valid account combinations for each accounting flexfield structure within Oracle Fusion General Ledger. Each row represents one complete chart-of-accounts combination (a "code combination" or CCID) — the set of segment values (company, cost center, account, etc.) that together identify a specific GL account. `CONCATENATED_SEGMENTS` gives the human-readable dash-delimited account string; `SEGMENT1`-`SEGMENT30` hold the individual flexfield segment values (most charts of accounts use far fewer than 30 — check `SEGMENT_ATTRIBUTE*` or the chart structure definition for which are actually active).

## Primary Key
| Name | Columns |
| --- | --- |
| GL_CODE_COMBINATIONS_PK | CODE_COMBINATION_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| CODE_COMBINATION_ID | NUMBER | | 18 | Yes | Key flexfield combination defining column. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| CHART_OF_ACCOUNTS_ID | NUMBER | | 18 | Yes | Key flexfield structure instance defining column. |
| DETAIL_POSTING_ALLOWED_FLAG | VARCHAR2 | 1 | | Yes | Indicates if posting is allowed for this account combination. |
| DETAIL_BUDGETING_ALLOWED_FLAG | VARCHAR2 | 1 | | Yes | Indicates if budgeting is allowed for this account combination. |
| ACCOUNT_TYPE | VARCHAR2 | 1 | | Yes | Key flexfield combination type (Asset, Liability, etc). |
| ENABLED_FLAG | VARCHAR2 | 1 | | Yes | Indicates if this account combination is enabled. |
| SUMMARY_FLAG | VARCHAR2 | 1 | | Yes | Indicates if summary is allowed for this account combination. |
| SEGMENT1-SEGMENT30 | VARCHAR2 | 25 | | | Key Flexfield: segment of the key flexfield (30 segment columns total; most charts of accounts use only a subset). |
| DESCRIPTION | VARCHAR2 | 240 | | | Account combination description. |
| TEMPLATE_ID | NUMBER | | 18 | | Summary template identifier. |
| ALLOCATION_CREATE_FLAG | VARCHAR2 | 1 | | | Not currently used. |
| START_DATE_ACTIVE | DATE | | | | Date before which key flexfield combination is invalid. |
| END_DATE_ACTIVE | DATE | | | | Date after which key flexfield combination is invalid. |
| ATTRIBUTE1-ATTRIBUTE10 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE1-ATTRIBUTE_DATE5 | DATE | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER1-ATTRIBUTE_NUMBER5 | NUMBER | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 150 | | | Descriptive Flexfield: structure definition of the user descriptive flexfield. |
| SEGMENT_ATTRIBUTE1-SEGMENT_ATTRIBUTE42 | VARCHAR2 | 60 | | | Reporting attribute key flexfield segment (42 columns total — used for cross-validation/reporting attributes such as natural account type, control account flag, etc; check the chart of accounts structure for which are populated). |
| JGZZ_RECON_FLAG | VARCHAR2 | 1 | | | Global reconciliation descriptive flexfield segment. |
| JGZZ_RECON_CONTEXT | VARCHAR2 | 30 | | | Global reconciliation descriptive flexfield context column. |
| REFERENCE1-REFERENCE5 | VARCHAR2 | 1-25 | | | Reserved for localization purpose. |
| PRESERVE_FLAG | VARCHAR2 | 1 | | | Preserve segment value attributes flag. |
| REFRESH_FLAG | VARCHAR2 | 1 | | | Refresh segment value attributes flag. |
| IGI_BALANCED_BUDGET_FLAG | VARCHAR2 | 1 | | | Balance budget enforcement flag. |
| COMPANY_COST_CENTER_ORG_ID | NUMBER | | 18 | | Organization defining column for the organization associated with the account's company or cost center combination. |
| REVALUATION_ID | NUMBER | | 18 | | Revaluation identifier used in high volume revaluation. |
| LEDGER_SEGMENT | VARCHAR2 | 20 | | | Dummy column for ledger defining segment. |
| LEDGER_TYPE_CODE | VARCHAR2 | 1 | | | Dummy column for ledger type code. |
| ALTERNATE_CODE_COMBINATION_ID | NUMBER | | 18 | | Alternate key flexfield combination defining column. |
| FINANCIAL_CATEGORY | VARCHAR2 | 30 | | | Financial category this account combination belongs to. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |
| DISABLED_BY_FEATURE_CODE | VARCHAR2 | 30 | | | Feature that disabled the account combination. Valid values are `CVC` for cross-validation combination, `CVR` for cross-validation rule, and `SVI` for segment value inheritance. |
| CVC_END_DATE | DATE | | | | Date when the combination is no longer active as per the defined cross-validation combination. |
| CONCATENATED_SEGMENTS | VARCHAR2 | 4000 | | | Concatenated segment values representing an account combination with a segment order aligned with the chart of accounts definition sequence. |

Note: this table also carries a full set of `GLOBAL_ATTRIBUTE1`-`GLOBAL_ATTRIBUTE20` (VARCHAR2), `GLOBAL_ATTRIBUTE_NUMBER1`-`5`, `GLOBAL_ATTRIBUTE_DATE1`-`5`, and `GLOBAL_ATTRIBUTE_CATEGORY` global descriptive flexfield columns, condensed here for brevity — same pattern as the `ATTRIBUTE*` descriptive flexfield columns above. See the source URL for the complete list.
