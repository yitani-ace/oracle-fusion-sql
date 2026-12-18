# RA_BATCH_SOURCES_ALL

**Module:** Receivables
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** AR
**Source:** Oracle Fusion Cloud Financials 25D — https://docs.oracle.com/en/cloud/saas/financials/25d/oedmf/rabatchsourcesall-11633.html

## Description
Stores information about the sources of invoices, credit memos, and commitments. Each row is one batch source that you define — used to default the transaction type during invoice entry, and to determine invoice/batch/credit-memo numbering (`BATCH_SOURCE_TYPE` is `IMPORTED` for AutoInvoice-sourced batches or `MANUAL` for manually-entered ones). Also carries the full set of AutoInvoice "Rule" columns (`*_RULE`) that control how AutoInvoice derives values like accounting flexfield, bill-to customer, sales credit, and tax rate for imported transactions from this source.

Note: `BATCH_SOURCE_ID` is the column most other tables join to (it's the stable business identifier referenced elsewhere, e.g. from batch/transaction records), but per Oracle's own documentation the table's actual primary key constraint is on `BATCH_SOURCE_SEQ_ID`, not `BATCH_SOURCE_ID` — both are present and not-null on every row; don't assume `BATCH_SOURCE_ID` alone is unique-constrained without checking your environment.

## Primary Key
| Name | Columns |
| --- | --- |
| RA_BATCH_SOURCES_PK | BATCH_SOURCE_SEQ_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| BATCH_SOURCE_ID | NUMBER | | 18 | Yes | Batch source identifier (business key referenced by other tables). |
| BATCH_SOURCE_SEQ_ID | NUMBER | | 18 | Yes | Batch source sequence identifier (actual primary key column). |
| NAME | VARCHAR2 | 50 | | Yes | Batch source name. |
| SET_ID | NUMBER | | 18 | Yes | Reference Data Set identifier. |
| DESCRIPTION | VARCHAR2 | 240 | | | Batch source description. |
| STATUS | VARCHAR2 | 1 | | | Batch source status flag (lookup: CODE_STATUS). |
| BATCH_SOURCE_TYPE | VARCHAR2 | 30 | | Yes | IMPORTED (AutoInvoice) or MANUAL. |
| LAST_BATCH_NUM | NUMBER | | 18 | | Last automatically generated batch number. |
| DEFAULT_INV_TRX_TYPE | NUMBER | | 18 | | Default transaction type identifier. |
| DEFAULT_INV_TRX_TYPE_SEQ_ID | NUMBER | | 18 | | Default invoice transaction type sequence identifier. |
| AUTO_BATCH_NUMBERING_FLAG | VARCHAR2 | 1 | | | Y=automatic, N=manual batch numbering. |
| AUTO_TRX_NUMBERING_FLAG | VARCHAR2 | 1 | | | Y=automatic, N=manual transaction numbering. |
| START_DATE | DATE | | | | First active date for this batch source. |
| END_DATE | DATE | | | | End date active for this batch source. |
| CREDIT_MEMO_BATCH_SOURCE_ID | NUMBER | | 18 | | Default credit memo batch source. |
| CM_BATCH_SOURCE_SEQ_ID | NUMBER | | 18 | | Credit memo batch source sequence identifier. |
| LEGAL_ENTITY_ID | NUMBER | | 18 | | Default legal entity for transactions. |
| GROUPING_RULE_ID | NUMBER | | 18 | | Grouping rule for AutoInvoice line grouping. |
| DOCUMENT_TYPE_ID | NUMBER | | | | Source document type identifier. |
| USAGE_CATEGORY_CODE | VARCHAR2 | 30 | | | Usage category (lookup: ORA_AR_USAGE_CATEGORY). |
| RECEIPT_HANDLING_OPTION | VARCHAR2 | 30 | | | Receipt handling method for credits. |
| CREATE_CLEARING_FLAG | VARCHAR2 | 1 | | | Y=AutoInvoice clearing entries allowed. |
| ALLOW_SALES_CREDIT_FLAG | VARCHAR2 | 1 | | | Y=AutoInvoice passes sales credit. |
| COPY_DOC_NUMBER_FLAG | VARCHAR2 | 1 | | | Document number = transaction number. |
| ALLOW_DUPLICATE_TRX_NUM_FLAG | VARCHAR2 | 1 | | | Duplicate transaction numbers permitted. |
| CONTROL_TRX_COMPLETION_FLAG | VARCHAR2 | 1 | | | Transaction completion control enabled. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | No | Session login of user who last updated the row. |

Note: this table also carries the full 30-column AutoInvoice "Rule" set (`ACCOUNTING_FLEXFIELD_RULE`, `BILL_ADDRESS_RULE`, `BILL_CUSTOMER_RULE`, `SALES_CREDIT_RULE`, `TAX_CODE` derivation rules, etc — all `VARCHAR2(30)`), plus `ATTRIBUTE1`-`15` (descriptive) and `GLOBAL_ATTRIBUTE1`-`20`/`GLOBAL_ATTRIBUTE_NUMBER1`-`5`/`GLOBAL_ATTRIBUTE_DATE1`-`5` (global descriptive) flexfield columns, not reproduced above for brevity. See the source URL for the complete list.
