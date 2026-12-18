# RA_CUSTOMER_TRX_LINES_ALL

**Module:** Receivables
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** AR
**Source:** Oracle Fusion Cloud Financials 26A — https://docs.oracle.com/en/cloud/saas/financials/26a/oedmf/racustomertrxlinesall-27970.html

## Description
Stores line information about invoices, debit memos, credit memos, and bills receivable. For example, an invoice can have one line for Product A and another line for Product B — each line requires one row in this table. Invoices, debit memos, credit memos, and bills receivable are distinguished by the transaction type of the corresponding row in `RA_CUSTOMER_TRX_ALL`. Credit memos also carry a value in `PREVIOUS_CUSTOMER_TRX_LINE_ID` (on-account credits, not related to a specific invoice/line at creation time, do not).

`LINE_TYPE` distinguishes the different kinds of lines: `LINE` is a regular invoice line (normally referring to an item), `TAX` is a tax line (`LINK_TO_CUST_TRX_LINE_ID` references the invoice line the tax line applies to), `FREIGHT` is similar to `TAX` but at most one freight line exists per invoice line (a freight line with a null `LINK_TO_CUST_TRX_LINE_ID` is header-level freight), and `CB` represents a chargeback line. For every row belonging to a completed transaction (`RA_CUSTOMER_TRX_ALL.COMPLETE_FLAG = 'Y'`), there must be at least one corresponding row in `RA_CUST_TRX_LINE_GL_DIST_ALL` with accounting information — this holds true even for nonpostable transactions.

`QUANTITY_ORDERED` vs `QUANTITY_INVOICED` differ for AutoInvoice-imported transactions but must match for manually entered invoices; `UNIT_STANDARD_PRICE` (list price) vs `UNIT_SELLING_PRICE` (actual selling price) work the same way.

## Primary Key
| Name | Columns |
| --- | --- |
| RA_CUSTOMER_TRX_LINES_PK | CUSTOMER_TRX_LINE_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| CUSTOMER_TRX_LINE_ID | NUMBER | | 18 | Yes | Transaction line identifier. |
| CUSTOMER_TRX_ID | NUMBER | | 18 | Yes | Transaction identifier. Foreign key to RA_CUSTOMER_TRX_ALL. |
| LINE_NUMBER | NUMBER | | | Yes | Transaction line number. |
| SET_OF_BOOKS_ID | NUMBER | | 18 | Yes | Identifies the ledger associated with the transaction line. |
| LINE_TYPE | VARCHAR2 | 20 | | Yes | Receivables lookup code for STD_LINE_TYPE (`LINE`, `TAX`, `FREIGHT`, `CB`). |
| EXTENDED_AMOUNT | NUMBER | | | Yes | Transaction line amount. |
| ORG_ID | NUMBER | | 18 | Yes | Indicates the identifier of the business unit associated to the row. |
| INVENTORY_ITEM_ID | NUMBER | | 18 | | Inventory item identifier. Mutually exclusive with the column MEMO_LINE_ID. |
| DESCRIPTION | VARCHAR2 | 240 | | | Line description. |
| PREVIOUS_CUSTOMER_TRX_ID | NUMBER | | 18 | | Credit memo's invoice identifier. |
| PREVIOUS_CUSTOMER_TRX_LINE_ID | NUMBER | | 18 | | Credit memo line's invoice line identifier. |
| QUANTITY_ORDERED | NUMBER | | | | Quantity of an order. |
| QUANTITY_CREDITED | NUMBER | | | | Quantity credited. |
| QUANTITY_INVOICED | NUMBER | | | | Quantity of invoice line. |
| UNIT_STANDARD_PRICE | NUMBER | | | | List price per unit. Price is gross of inclusive taxes. |
| UNIT_SELLING_PRICE | NUMBER | | | | Selling price per unit for a transaction line. |
| SALES_ORDER | VARCHAR2 | 50 | | | Sales order. |
| SALES_ORDER_LINE | VARCHAR2 | 30 | | | Sales order line. |
| SALES_ORDER_DATE | DATE | | | | Sales order date. |
| ACCOUNTING_RULE_ID | NUMBER | | 18 | | Accounting rule identifier. |
| ACCOUNTING_RULE_DURATION | NUMBER | | 18 | | The number of periods in which revenue is to be recognized. |
| RULE_START_DATE | DATE | | | | First GL date of the invoice. Only used for invoices with rules. |
| RULE_END_DATE | DATE | | | | Last GL date of the invoice. Only used for invoices with rules. |
| LINK_TO_CUST_TRX_LINE_ID | NUMBER | | 18 | | Link to transaction line identifier (used by TAX/FREIGHT lines to reference the item line). |
| TAX_LINE_ID | NUMBER | | 18 | | Identifies the detail tax line in the ZX_LINES table that corresponds to this tax line. |
| TAX_RATE | NUMBER | | | | Tax rate for a line. |
| TAX_PRECEDENCE | NUMBER | | | | Tax precedence for a tax line. |
| TAX_EXEMPTION_ID | NUMBER | | 18 | | Tax exemption identifier. |
| TAX_EXEMPT_FLAG | VARCHAR2 | 1 | | | Tax lines are controlled by this lookup (standard, exempt, required tax). |
| TAX_EXEMPT_NUMBER | VARCHAR2 | 80 | | | Exemption certificate number for item lines with TAX_EXEMPT_FLAG = 'E'. |
| TAX_CLASSIFICATION_CODE | VARCHAR2 | 30 | | | Tax determining attribute used at transaction line level. |
| AUTOTAX | VARCHAR2 | 1 | | | Indicates if this tax line was generated automatically by the tax engine. |
| UOM_CODE | VARCHAR2 | 3 | | | Unit of measure code (defined in INV_UNITS_OF_MEASURE). |
| WAREHOUSE_ID | NUMBER | | 18 | | Foreign key to HR_ORGANIZATIONS. Identifies the ship-from location, used to control taxation. |
| GROSS_UNIT_SELLING_PRICE | NUMBER | | | | Unit selling price inclusive of tax amounts. |
| GROSS_EXTENDED_AMOUNT | NUMBER | | | | Amount gross of inclusive tax amounts. |
| AMOUNT_INCLUDES_TAX_FLAG | VARCHAR2 | 1 | | | Y=tax inclusive, N=tax exclusive, NULL=cannot override tax/tax group. |
| TAXABLE_AMOUNT | NUMBER | | | | The taxable amount for tax-inclusive lines of the tax type. |
| SHIP_TO_CUSTOMER_ID | NUMBER | | 18 | | Identifies ship-to customer. |
| SHIP_TO_ADDRESS_ID | NUMBER | | 18 | | Identifies ship-to address. |
| SHIP_TO_SITE_USE_ID | NUMBER | | 18 | | Identifies ship-to site. |
| SHIP_TO_CONTACT_ID | NUMBER | | 18 | | Identifies ship-to contact or recipient. |
| MOVEMENT_ID | NUMBER | | 18 | | Intrastat movement identification number. |
| REVENUE_AMOUNT | NUMBER | | | | Transaction line revenue amount. |
| AUTORULE_COMPLETE_FLAG | VARCHAR2 | 1 | | | Indicates if all account assignments have been created. |
| LAST_PERIOD_TO_CREDIT | NUMBER | | | | Last period to credit for unit credit memos against invoices with rules. |
| VAT_TAX_ID | NUMBER | | 18 | | Unique identifier for AR_VAT_TAX. |
| MEMO_LINE_SEQ_ID | NUMBER | | 18 | | Memo line sequence identifier. |
| TRX_BUSINESS_CATEGORY | VARCHAR2 | 240 | | | Transaction business category tax determinant. |
| PRODUCT_FISC_CLASSIFICATION | VARCHAR2 | 240 | | | Product fiscal classification tax determinant. |
| PRODUCT_TYPE | VARCHAR2 | 240 | | | Product type tax determinant. |
| PRODUCT_CATEGORY | VARCHAR2 | 240 | | | Product category tax determinant. |
| ASSESSABLE_VALUE | NUMBER | | | | Assessable value tax determinant. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. |

Note: this table carries roughly 230 additional columns not reproduced above for brevity — 15 descriptive flexfield (`ATTRIBUTE1`-`15` plus date/number variants) and 20 global descriptive flexfield (`GLOBAL_ATTRIBUTE1`-`20` plus date/number variants) columns, `INTERFACE_LINE_ATTRIBUTE1`-`15` staging columns, bill-receivable/prepayment tracking columns, recurring-billing-plan columns, and `LINK_TO_PARENTLINE_ATTRIBUTE1`-`15` contingency-tracking columns. See the source URL for the complete list.
