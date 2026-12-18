# HZ_CUST_ACCT_SITES_ALL

**Module:** Sales, Fusion Service, and Field Service (Trading Community Architecture)
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** HZ
**Source:** Oracle Fusion Cloud Sales, Fusion Service, and Field Service (Release: FA Latest — this guide's URLs are evergreen/not release-versioned) — https://docs.oracle.com/en/cloud/saas/sales/oedms/hzcustacctsitesall-5591.html

## Description
Stores all customer account sites across all operating units. Customer account sites are customer account addresses with which the deploying company does business. One customer account can have multiple customer account sites, and customer account sites for one customer account can belong to multiple operating units. Sits between `HZ_CUST_ACCOUNTS` (via `CUST_ACCOUNT_ID`) and `HZ_PARTY_SITES` (via `PARTY_SITE_ID`) — it's the join table that attaches a party's physical address to a specific customer account. `HZ_CUST_SITE_USES_ALL.CUST_ACCT_SITE_ID` foreign-keys to this table to assign business purposes (Bill-To, Ship-To, etc.) to the site.

## Primary Key
| Name | Columns |
| --- | --- |
| HZ_CUST_ACCT_SITES_PK | CUST_ACCT_SITE_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| CUST_ACCT_SITE_ID | NUMBER | | 18 | Yes | Customer site identifier. |
| CUST_ACCOUNT_ID | NUMBER | | 18 | | Foreign key to HZ_CUST_ACCOUNTS. |
| PARTY_SITE_ID | NUMBER | | 18 | | Foreign key to HZ_PARTY_SITES. |
| STATUS | VARCHAR2 | 1 | | | Customer status flag. Lookup code for CODE_STATUS. |
| BILL_TO_FLAG | VARCHAR2 | 1 | | | Y for a Bill-To site, P for the primary Bill-To site, N otherwise. |
| SHIP_TO_FLAG | VARCHAR2 | 1 | | | Y for a Ship-To site, P for the primary Ship-To site, N otherwise. |
| MARKET_FLAG | VARCHAR2 | 1 | | | Y for a Marketing site, P for the primary Marketing site, N otherwise. |
| CUSTOMER_CATEGORY_CODE | VARCHAR2 | 30 | | | User-definable category. Lookup type ADDRESS_CATEGORY. |
| KEY_ACCOUNT_FLAG | VARCHAR2 | 1 | | | Key account for sales representatives. |
| ORIG_SYSTEM_REFERENCE | VARCHAR2 | 240 | | | Address identifier from a foreign system. |
| ECE_TP_LOCATION_CODE | VARCHAR2 | 40 | | | EDI location code; should be unique per customer. Free-form text. |
| TP_HEADER_ID | NUMBER | | | | Trading partner header identifier. |
| TRANSLATED_CUSTOMER_NAME | VARCHAR2 | 360 | | | Customer name in the language used at the account site. |
| SET_ID | NUMBER | | 18 | | Identifies a set of reference data shared across business units and other entities. |
| START_DATE | DATE | | | | Start date from which this site is valid for use. |
| END_DATE | DATE | | | | Date from which this site is no longer valid. |
| ACCT_SITE_LANGUAGE | VARCHAR2 | 4 | | | Operating language for the account site. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | | Used to implement optimistic locking. |
| CREATED_BY_MODULE | VARCHAR2 | 30 | | | TCA who column. |
| CREATION_DATE | TIMESTAMP | | | | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |

Note: this table also carries a request/job "who" column group (`REQUEST_ID`, `JOB_DEFINITION_NAME`, `JOB_DEFINITION_PACKAGE`), full `ATTRIBUTE1`-`30` (descriptive, plus number/date variants) and `GLOBAL_ATTRIBUTE1`-`30` (global descriptive, plus number/date variants) flexfield columns, and Cross Pillar Data Replication Framework columns (`CPDRF_VER_SOR`, `CPDRF_VER_PILLAR`, `CPDRF_LAST_UPD`), not reproduced above for brevity. See the source URL for the complete list.
