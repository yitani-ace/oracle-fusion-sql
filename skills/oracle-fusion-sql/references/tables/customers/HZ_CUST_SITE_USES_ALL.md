# HZ_CUST_SITE_USES_ALL

**Module:** Sales, Fusion Service, and Field Service (Trading Community Architecture)
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** HZ
**Source:** Oracle Fusion Cloud Sales, Fusion Service, and Field Service (Release: FA Latest — this guide's URLs are evergreen/not release-versioned) — https://docs.oracle.com/en/cloud/saas/sales/oedms/hzcustsiteusesall-20776.html

## Description
Stores business purposes assigned to customer account sites — e.g. Bill-To, Ship-To, Statements. Each customer account site (`HZ_CUST_ACCT_SITES_ALL`) can have one or more purposes, and this table is a child of `HZ_CUST_ACCT_SITES_ALL` via `CUST_ACCT_SITE_ID`. `RA_CUSTOMER_TRX_ALL.BILL_TO_SITE_USE_ID` and similar columns reference `SITE_USE_ID` on this table — this is the table that actually gets referenced from AR transaction headers when identifying "which address, used for what purpose."

## Primary Key
| Name | Columns |
| --- | --- |
| HZ_CUST_SITE_USES_PK | SITE_USE_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| SITE_USE_ID | NUMBER | | 18 | Yes | Site use identifier. |
| CUST_ACCT_SITE_ID | NUMBER | | 18 | Yes | Foreign key to HZ_CUST_ACCT_SITES_ALL. |
| SITE_USE_CODE | VARCHAR2 | 30 | | Yes | Business purpose assigned to the customer site account (Bill-To, Market, Statements). |
| PRIMARY_FLAG | VARCHAR2 | 1 | | Yes | Y for the primary site of this use, N for others. |
| STATUS | VARCHAR2 | 1 | | Yes | Site use status flag. Lookup code for CODE_STATUS. |
| LOCATION | VARCHAR2 | 150 | | Yes | Site use identifier/label text. |
| BILL_TO_SITE_USE_ID | NUMBER | | 18 | | Bill-To site use identifier (for a Ship-To use, points back to the Bill-To use it's associated with). |
| SET_ID | NUMBER | | 18 | Yes | Reference Data Set identifier. |
| ORIG_SYSTEM_REFERENCE | VARCHAR2 | 240 | | | Site use identifier from a foreign/legacy system. |
| PAYMENT_TERM_ID | NUMBER | | 18 | | Payment term identifier. |
| TERRITORY_ID | NUMBER | | 18 | | Territory identifier. |
| SIC_CODE | VARCHAR2 | 30 | | | Standard Industry Classification code. |
| GSA_INDICATOR | VARCHAR2 | 1 | | | Y for GSA-served organizations, N otherwise. |
| TAX_REFERENCE | VARCHAR2 | 50 | | | Taxpayer identification number. |
| TAX_CODE | VARCHAR2 | 50 | | | Tax code for this site. |
| TAX_CLASSIFICATION | VARCHAR2 | 30 | | | Bill-To tax group classification. |
| TAX_ROUNDING_RULE | VARCHAR2 | 30 | | | Tax rounding rule. |
| TAX_HEADER_LEVEL_FLAG | VARCHAR2 | 1 | | | Used by Oracle Sales Compensation. |
| SORT_PRIORITY | NUMBER | 5 | | | Sort priority. |
| FINCHRG_RECEIVABLES_TRX_ID | NUMBER | 18 | | | Identifies the receivables activity used for finance charges. |
| LAST_ACCRUE_CHARGE_DATE | DATE | | | | Last date accrued finance charges were computed. |
| LAST_UNACCRUE_CHARGE_DATE | DATE | | | | Last date unaccrued charges were computed. |
| START_DATE | DATE | | | | Start date for site use validity. |
| END_DATE | DATE | | | | End date for site use validity. |
| OBJECT_VERSION_NUMBER | NUMBER | 9 | | Yes | Used to implement optimistic locking. |
| CREATED_BY_MODULE | VARCHAR2 | 30 | | | TCA who column. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |

Note: this table also carries a request/job "who" column group (`REQUEST_ID`, `JOB_DEFINITION_NAME`, `JOB_DEFINITION_PACKAGE`), full `ATTRIBUTE1`-`30` (descriptive, plus number/date variants) flexfield columns, and Cross Pillar Data Replication Framework columns (`CPDRF_VER_SOR`, `CPDRF_VER_PILLAR`, `CPDRF_LAST_UPD`), not reproduced above for brevity. See the source URL for the complete list.
