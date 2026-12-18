# ZX_LINES

**Module:** Receivables (Tax)
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** ZX
**Source:** Oracle Fusion Cloud Financials 25C — https://docs.oracle.com/en/cloud/saas/financials/25c/oedmf/zxlines-13072.html

## Description
Stores detail tax lines for transactions across multiple event classes (AR invoices/credit memos, AP invoices, etc.) — this is Oracle Fusion Tax's (E-Business Tax / "ZX") central tax-line table. Each row represents one tax's calculated result against one transaction line: the taxable amount, calculated tax amount, tax rate, jurisdiction, and rounding/recovery details. `RA_CUSTOMER_TRX_LINES_ALL.TAX_LINE_ID` references this table's `TAX_LINE_ID` for `LINE_TYPE = 'TAX'` rows on the AR side.

`ENTITY_CODE`/`EVENT_CLASS_CODE`/`TRX_ID`/`TRX_LINE_ID` identify which source document and line the tax line belongs to (these are generic across all Fusion modules that use the tax engine, not AR-specific columns). `TAX_AMT`/`TAXABLE_AMT` (and their `_TAX_CURR`/`_FUNCL_CURR` variants) hold the calculated tax and taxable amounts in transaction, tax, and functional currency respectively. A large family of `ORIG_*` columns preserve pre-override values whenever a user manually overrides a system-calculated tax status, rate, or amount.

## Primary Key
| Name | Columns |
| --- | --- |
| ZX_LINES_PK | TAX_LINE_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| TAX_LINE_ID | NUMBER | | 18 | Yes | Tax line identifier. |
| INTERNAL_ORGANIZATION_ID | NUMBER | | | Yes | Internal organization identifier of the transaction. |
| APPLICATION_ID | NUMBER | | | Yes | Application identifier of the transaction. |
| ENTITY_CODE | VARCHAR2 | 30 | | Yes | Entity code of the transaction. |
| EVENT_CLASS_CODE | VARCHAR2 | 30 | | Yes | Event class code of the transaction. |
| EVENT_TYPE_CODE | VARCHAR2 | 30 | | | Application event type code of the transaction. |
| TRX_ID | NUMBER | | | Yes | Transaction identifier (e.g. RA_CUSTOMER_TRX_ALL.CUSTOMER_TRX_ID for AR). |
| TRX_LINE_ID | NUMBER | | | Yes | Transaction line identifier (e.g. RA_CUSTOMER_TRX_LINES_ALL.CUSTOMER_TRX_LINE_ID for AR). |
| TRX_LEVEL_TYPE | VARCHAR2 | 30 | | Yes | Level at which the transaction line identifier is stored: LINE, SHIPMENT, or FREIGHT. |
| TRX_LINE_NUMBER | NUMBER | | | | Transaction line number. |
| TAX_LINE_NUMBER | NUMBER | | | Yes | Line number generated for this tax line. |
| TAX_REGIME_ID | NUMBER | | 18 | | Tax regime identifier. |
| TAX_REGIME_CODE | VARCHAR2 | 30 | | | Tax regime code. |
| TAX | VARCHAR2 | 30 | | | Tax. |
| TAX_STATUS_CODE | VARCHAR2 | 30 | | | Tax status code. |
| TAX_RATE_ID | NUMBER | | 18 | | Tax rate identifier. |
| TAX_RATE_CODE | VARCHAR2 | 150 | | | Tax rate code. |
| TAX_RATE | NUMBER | | | | Tax rate. |
| TAX_TYPE_CODE | VARCHAR2 | 30 | | | Lookup code for tax type. |
| TAX_CODE | VARCHAR2 | 30 | | | Tax classification code. |
| TAX_JURISDICTION_ID | NUMBER | | 18 | | Tax jurisdiction identifier. |
| TAX_JURISDICTION_CODE | VARCHAR2 | 30 | | | Tax jurisdiction code. |
| TAX_REGISTRATION_ID | NUMBER | | 18 | | Tax registration identifier. |
| TAX_REGISTRATION_NUMBER | VARCHAR2 | 50 | | | Tax registration number. |
| LEGAL_ENTITY_ID | NUMBER | | | | Legal entity identifier. |
| LEGAL_ENTITY_TAX_REG_NUMBER | NUMBER | | | | Legal entity tax registration number. |
| TRX_CURRENCY_CODE | VARCHAR2 | 15 | | | Transaction currency code. |
| TAX_CURRENCY_CODE | VARCHAR2 | 15 | | | Tax currency code. |
| TRX_NUMBER | VARCHAR2 | 150 | | | Transaction number. |
| TRX_DATE | DATE | | | | Transaction date. |
| TAX_DATE | DATE | | | | Date used to determine applicable tax rates/rules. |
| TAX_POINT_DATE | DATE | | | | Date the taxpayer becomes liable to pay the tax to the authority (delivery, invoice, or pickup date). |
| UNIT_PRICE | NUMBER | | | | Unit price of the transaction line item or product. |
| LINE_AMT | NUMBER | | | | Transaction line amount. |
| TRX_LINE_QUANTITY | NUMBER | | | | Transaction line quantity. |
| TAX_AMT | NUMBER | | | | Tax amount in transaction currency. |
| TAX_AMT_TAX_CURR | NUMBER | | | | Tax amount in tax currency. |
| TAX_AMT_FUNCL_CURR | NUMBER | | | | Tax amount in functional currency. |
| TAXABLE_AMT | NUMBER | | | | Taxable amount in transaction currency. |
| TAXABLE_AMT_TAX_CURR | NUMBER | | | | Taxable amount in tax currency. |
| TAXABLE_AMT_FUNCL_CURR | NUMBER | | | | Taxable amount in functional currency. |
| CAL_TAX_AMT | NUMBER | | | | System-calculated tax amount in transaction currency (same as TAX_AMT absent a user override). |
| REC_TAX_AMT | NUMBER | | | | Total recoverable tax amount in transaction currency. |
| NREC_TAX_AMT | NUMBER | | | | Total non-recoverable tax amount in transaction currency. |
| TAX_EXEMPTION_ID | NUMBER | | 18 | | Identifier of the tax exemption applied. |
| TAX_RATE_BEFORE_EXEMPTION | NUMBER | | | | Tax rate before applying the tax exemption. |
| EXEMPT_CERTIFICATE_NUMBER | VARCHAR2 | 80 | | | Tax exemption certificate number. |
| EXEMPT_REASON_CODE | VARCHAR2 | 30 | | | Exempt reason code. |
| TAX_EXCEPTION_ID | NUMBER | | 18 | | Identifier of the tax exception applied. |
| SELF_ASSESSED_FLAG | VARCHAR2 | 1 | | | Y/N indicates whether this is a self-assessed tax line. |
| OVERRIDDEN_FLAG | VARCHAR2 | 1 | | | Y/N indicates whether the user has overridden this tax line. |
| MANUALLY_ENTERED_FLAG | VARCHAR2 | 1 | | | Y/N indicates whether this tax line is manually entered. |
| CANCEL_FLAG | VARCHAR2 | 1 | | | Y/N indicates whether this tax line is cancelled. |
| REPORTABLE_FLAG | VARCHAR2 | 1 | | | Y/N indicates whether this tax line is reportable. |
| SUMMARY_TAX_LINE_ID | NUMBER | | 18 | | Summary tax line identifier for this tax line. |
| REF_DOC_TRX_ID | NUMBER | | | | Reference document transaction identifier. |
| APPLIED_TO_TRX_ID | NUMBER | | | | Applied-to document transaction identifier. |
| ADJUSTED_DOC_TRX_ID | NUMBER | | | | Adjusted document transaction identifier. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. |

Note: this table is exceptionally wide (~360 columns in Oracle's actual doc) and condensed here to the ~60 most broadly useful for reporting — omitted are extensive currency-conversion detail columns, the full `ORIG_*` pre-override snapshot family, `TRX_ID_LEVEL2`-`6`/`TRX_USER_KEY_LEVEL1`-`6` composite-key columns, `LEGAL_MESSAGE_*` diagnostic columns, `*_RESULT_ID` process-tracing columns, generic `NUMERIC1`-`10`/`CHAR1`-`10`/`DATE1`-`10` unused extension columns, and the descriptive/global descriptive flexfield column sets. See the source URL for the complete list.
