# RA_CUSTOMER_TRX_ALL

**Module:** Receivables
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** AR
**Source:** Oracle Fusion Cloud Financials 26A — https://docs.oracle.com/en/cloud/saas/financials/26a/oedmf/racustomertrxall-5321.html

## Description
This table contains invoice, debit memo, bills receivable, and credit memo header information. Each row includes general invoice information such as customer, transaction type, and printing instructions. One row exists for each invoice, debit memo, bill receivable, and credit memo — the specific document type is determined by the associated transaction type stored in this table (`CUST_TRX_TYPE_ID`, on the wider source table; not reproduced below).

## Primary Key
| Name | Columns |
| --- | --- |
| RA_CUSTOMER_TRX_PK | CUSTOMER_TRX_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| CUSTOMER_TRX_ID | NUMBER | | 18 | Yes | Transaction identifier. |
| TRX_NUMBER | VARCHAR2 | 20 | | Yes | Transaction number. |
| TRX_DATE | DATE | | | Yes | Transaction date. |
| SET_OF_BOOKS_ID | NUMBER | | 18 | Yes | Identifies ledger associated with the interface line. |
| ORG_ID | NUMBER | | 18 | Yes | Indicates the identifier of the business unit associated to the row. |
| COMPLETE_FLAG | VARCHAR2 | 1 | | Yes | Indicates if transaction is complete. |
| CREATED_FROM | VARCHAR2 | 30 | | Yes | Indicates from which application the transaction is created. |
| BILL_TO_CONTACT_ID | NUMBER | | 18 | | Bill to customer contact identifier. |
| BATCH_ID | NUMBER | | 18 | | Transaction batch identifier. |
| SOLD_TO_CUSTOMER_ID | NUMBER | | 18 | | Sold to customer identifier. |
| SOLD_TO_CONTACT_ID | NUMBER | | 18 | | Sold to customer contact identifier. |
| SOLD_TO_SITE_USE_ID | NUMBER | | 18 | | Sold to customer site use identifier. |
| BILL_TO_CUSTOMER_ID | NUMBER | | 18 | | Bill to customer identifier. Foreign key to HZ_CUST_ACCOUNTS. |
| BILL_TO_SITE_USE_ID | NUMBER | | 18 | | Bill to customer site use identifier. Foreign key to HZ_CUST_SITE_USES_ALL. |
| BILL_TO_ADDRESS_ID | NUMBER | | 18 | | Bill to customer address identifier. |
| SHIP_TO_CUSTOMER_ID | NUMBER | | 18 | | Ship to customer identifier. |
| SHIP_TO_CONTACT_ID | NUMBER | | 18 | | Ship to customer contact identifier. |
| SHIP_TO_SITE_USE_ID | NUMBER | | 18 | | Ship to customer site use identifier. |
| SHIP_TO_ADDRESS_ID | NUMBER | | 18 | | Ship to customer address identifier. |
| SHIPMENT_ID | NUMBER | | 18 | | Shipment identifier. |
| REMIT_TO_ADDRESS_ID | NUMBER | | 18 | | Remit to address identifier. |
| TERM_ID | NUMBER | | 18 | | Payment term identifier. |
| TERM_DUE_DATE | DATE | | | | Payment term due date identifier. |
| PREVIOUS_CUSTOMER_TRX_ID | NUMBER | | 18 | | Previous transaction identifier. |
| PURCHASE_ORDER | VARCHAR2 | 50 | | | Purchase order number. |
| PURCHASE_ORDER_REVISION | VARCHAR2 | 50 | | | Purchase order revision. |
| PURCHASE_ORDER_DATE | DATE | | | | Purchase order date. |
| CUSTOMER_REFERENCE | VARCHAR2 | 30 | | | Customer transaction reference. |
| CUSTOMER_REFERENCE_DATE | DATE | | | | Customer transaction reference date. |
| EXCHANGE_RATE_TYPE | VARCHAR2 | 30 | | | Currency conversion rate type. |
| EXCHANGE_DATE | DATE | | | | Currency conversion date. |
| EXCHANGE_RATE | NUMBER | | | | Currency conversion rate. |
| TERRITORY_ID | NUMBER | | 18 | | Territory identifier. |
| INVOICE_CURRENCY_CODE | VARCHAR2 | 15 | | | Invoice currency code. |
| INITIAL_CUSTOMER_TRX_ID | NUMBER | | 18 | | Initial transaction identifier. |
| AGREEMENT_ID | NUMBER | | 18 | | Customer agreement identifier. |
| RECEIPT_METHOD_ID | NUMBER | | 18 | | Receipt method identifier. |
| RELATED_CUSTOMER_TRX_ID | NUMBER | | 18 | | Related customer identifier. |
| INVOICING_RULE_ID | NUMBER | | 18 | | Invoicing rule identifier. |
| SHIP_VIA | VARCHAR2 | 30 | | | Shipping vendor. |
| SHIP_DATE_ACTUAL | DATE | | | | Actual shipment date. |
| WAYBILL_NUMBER | VARCHAR2 | 50 | | | Waybill number. |
| FOB_POINT | VARCHAR2 | 30 | | | Freight on board point. |
| CUSTOMER_BANK_ACCOUNT_ID | NUMBER | | 18 | | Customer bank account identifier. |
| STATUS_TRX | VARCHAR2 | 30 | | | Status of the transaction. |
| DOC_SEQUENCE_ID | NUMBER | | 18 | | Document sequence identifier. |
| DOC_SEQUENCE_VALUE | NUMBER | | 18 | | Document sequence value. |
| PAYING_CUSTOMER_ID | NUMBER | | 18 | | Paying customer identifier. |
| PAYING_SITE_USE_ID | NUMBER | | 18 | | Paying customer site use identifier. |
| DEFAULT_TAX_EXEMPT_FLAG | VARCHAR2 | 1 | | | Indicates default for tax exemption. |
| PRINTING_ORIGINAL_DATE | DATE | | | | Original print date. |
| PRINTING_LAST_PRINTED | DATE | | | | Last printed date. |
| PRINTING_OPTION | VARCHAR2 | 20 | | | Indicates if transaction should print. |
| PRINTING_COUNT | NUMBER | | 18 | | Printing count. |
| PRINTING_PENDING | VARCHAR2 | 1 | | | Pending print. |
| BR_AMOUNT | NUMBER | | | | Total amount of a bill receivable. |
| BR_UNPAID_FLAG | VARCHAR2 | 1 | | | Indicates that the drawee failed to pay the bill receivable on the maturity date. |
| BR_ON_HOLD_FLAG | VARCHAR2 | 1 | | | Indicates that the bill receivable is on hold and cannot be remitted. |
| DRAWEE_ID | NUMBER | | 18 | | Bill receivable drawee identifier. |
| REMITTANCE_BANK_ACCOUNT_ID | NUMBER | | 18 | | Bill receivable drawee bank account identifier. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |

Note: this table carries roughly 90 additional columns not reproduced above for brevity — legacy EDI/interface header attributes (`INTERFACE_HEADER_ATTRIBUTE1`-`15`), 10 descriptive flexfield (`ATTRIBUTE1`-`15`) and 30 global descriptive flexfield (`GLOBAL_ATTRIBUTE1`-`30` plus `GLOBAL_ATTRIBUTE_NUMBER1`-`12`/`GLOBAL_ATTRIBUTE_DATE1`-`5`) columns, payment-server/approval-code columns, and several "not currently used" legacy columns (`MRC_EXCHANGE_RATE_TYPE`, `EDI_PROCESSED_FLAG`, etc). See the source URL for the complete list.
