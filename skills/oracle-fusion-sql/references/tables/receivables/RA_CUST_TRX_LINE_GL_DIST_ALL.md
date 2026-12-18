# RA_CUST_TRX_LINE_GL_DIST_ALL

**Module:** Receivables
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** AR
**Source:** Oracle Fusion Cloud Financials 26A — https://docs.oracle.com/en/cloud/saas/financials/26a/oedmf/racusttrxlinegldistall-10934.html

## Description
Stores the accounting records for revenue, unearned revenue, and unbilled receivables for each invoice or credit memo line. Oracle Receivables creates one row for each accounting distribution, and at least one accounting distribution must exist for each invoice or credit memo line. Each row includes the general ledger account (`CODE_COMBINATION_ID`) and the amount of the accounting entry. Receivables uses this information to post amounts to Oracle Fusion Subledger Accounting.

`ACCOUNT_CLASS` defines the distribution row's type: `REC` represents the receivable account and contains the total invoice amount (at most two `REC` rows may exist — one with `ACCOUNT_SET_FLAG = 'Y'`, one with `'N'`; `LATEST_REC_FLAG` marks the `N` row that is current). `ACCOUNT_SET_FLAG = 'Y'` marks a row that is part of an "account set" — a model distribution used for invoices with rules, where Receivables doesn't create the actual distribution rows until the Revenue Recognition program runs; the account set rows indicate how to create those actual rows and what percentage of the distribution to allocate to each account.

If a transaction type has "Post to GL" set to No, `GL_DATE` is null. If AutoAccounting can't complete the GL default accounts, the incomplete account is stored in `CONCATENATED_SEGMENTS`. If an AutoInvoice-imported transaction's accounting date falls in a closed period, AutoInvoice uses the first open period's date and stores the original date in `ORIGINAL_GL_DATE`.

## Primary Key
| Name | Columns |
| --- | --- |
| RA_CUST_TRX_LINE_GL_DIST_PK | CUST_TRX_LINE_GL_DIST_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| CUST_TRX_LINE_GL_DIST_ID | NUMBER | | 18 | Yes | Revenue distribution identifier. |
| CUSTOMER_TRX_ID | NUMBER | | 18 | Yes | Transaction identifier. |
| CUSTOMER_TRX_LINE_ID | NUMBER | | 18 | | Transaction line identifier. Foreign key to RA_CUSTOMER_TRX_LINES_ALL. |
| CODE_COMBINATION_ID | NUMBER | | 18 | | General Ledger account identifier. Foreign key to GL_CODE_COMBINATIONS. |
| SET_OF_BOOKS_ID | NUMBER | | 18 | Yes | Identifies the ledger associated with the distribution line. |
| ACCOUNT_CLASS | VARCHAR2 | 20 | | Yes | Freight, Receivable, Revenue, AutoInvoice Clearing, Tax, Unbilled Receivable, Unearned Revenue, or Charges account type. |
| ACCOUNT_SET_FLAG | VARCHAR2 | 1 | | Yes | Indicates if this is an account set record (model distribution for rule-based invoices). Y/N. |
| LATEST_REC_FLAG | VARCHAR2 | 1 | | | Identifies the latest record with ACCOUNT_CLASS = REC. Y=latest, N=not latest, null=not a REC record. |
| POSTING_CONTROL_ID | NUMBER | | 18 | Yes | Receivables posting batch identifier; -1/-2/-4 for posted in previous releases, -3 for not posted. |
| PERCENT | NUMBER | | | | Percent of the line amount represented by this record. |
| AMOUNT | NUMBER | | | | Amount of this record in the foreign/transaction currency. |
| ACCTD_AMOUNT | NUMBER | | | | Amount of this record in the functional currency. |
| GL_DATE | DATE | | | | Accounting date. |
| GL_POSTED_DATE | DATE | | | | Date posted. |
| ORIGINAL_GL_DATE | DATE | | | | Original accounting date derived by Revenue Recognition when the true accounting date fell in a closed period. |
| CUST_TRX_LINE_SALESREP_ID | NUMBER | | 18 | | Sales representative credit identifier. |
| COMMENTS | VARCHAR2 | 240 | | | Comment about the revenue distribution. |
| CONCATENATED_SEGMENTS | VARCHAR2 | 240 | | | Revenue account (populated when AutoAccounting could not complete the GL account). |
| ORG_ID | NUMBER | | 18 | Yes | Indicates the identifier of the business unit associated to the row. |
| COLLECTED_TAX_CCID | NUMBER | | 18 | | Code combination ID for collected tax account (used if the tax is deferred). |
| COLLECTED_TAX_CONCAT_SEG | VARCHAR2 | 240 | | | Concatenated segments for the collected tax account. |
| REVENUE_ADJUSTMENT_ID | NUMBER | | 18 | | Revenue adjustment identifier. |
| REC_OFFSET_FLAG | VARCHAR2 | 1 | | | Y indicates an UNBILL/UNEARN line paired with the transaction's REC row. |
| EVENT_ID | NUMBER | | 18 | | Subledger accounting event identifier. |
| ROUNDING_CORRECTION_FLAG | VARCHAR2 | 1 | | | Indicates a rounding correction. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. |

Note: this table also carries `TRANSFER_TO_COSTING`, `RA_POST_LOOP_NUMBER` (not currently used), a request/program "who" column group (`REQUEST_ID`, `PROGRAM_APPLICATION_ID`, `PROGRAM_ID`, `PROGRAM_UPDATE_DATE`), `USER_GENERATED_FLAG`, `REV_ADJ_CLASS_TEMP`, and full sets of `ATTRIBUTE1`-`15` (descriptive) and `GLOBAL_ATTRIBUTE1`-`30` plus date/number variants (global descriptive) flexfield columns, not reproduced above for brevity. See the source URL for the complete list.
