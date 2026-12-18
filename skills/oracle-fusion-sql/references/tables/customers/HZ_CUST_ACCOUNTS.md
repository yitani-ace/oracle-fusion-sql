# HZ_CUST_ACCOUNTS

**Module:** Sales, Fusion Service, and Field Service (Trading Community Architecture)
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** HZ
**Source:** Oracle Fusion Cloud Sales, Fusion Service, and Field Service (Release: FA Latest — this guide's URLs are evergreen/not release-versioned) — https://docs.oracle.com/en/cloud/saas/sales/oedms/hzcustaccounts-25116.html

## Description
Stores information about customer accounts — the business relationships the deploying company establishes with a party of type Organization or Person. This table focuses on the relationship and how transactions are conducted within it. Since a single party can have multiple customer accounts, this table can contain several rows for one party — for example, an individual person can have a personal account, a family account, and a professional account for a consulting practice, all under the same `PARTY_ID`. `RA_CUSTOMER_TRX_ALL.BILL_TO_CUSTOMER_ID` and similar columns reference `CUST_ACCOUNT_ID` on this table.

## Primary Key
| Name | Columns |
| --- | --- |
| HZ_CUST_ACCOUNTS_PK | CUST_ACCOUNT_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| CUST_ACCOUNT_ID | NUMBER | | 18 | Yes | Unique identifier for the account created for a party. |
| PARTY_ID | NUMBER | | 18 | Yes | Foreign key to HZ_PARTIES. |
| ACCOUNT_NUMBER | VARCHAR2 | 30 | | Yes | Account number. |
| ACCOUNT_NAME | VARCHAR2 | 240 | | | Description chosen by the external party (can also be entered internally on the customer's behalf). |
| STATUS | VARCHAR2 | 1 | | Yes | Customer status flag. Lookup code for CODE_STATUS. |
| CUSTOMER_TYPE | VARCHAR2 | 30 | | | Receivables lookup code: I for internal customers, R for revenue-generating external customers. |
| CUSTOMER_CLASS_CODE | VARCHAR2 | 30 | | | Customer class identifier (e.g. reseller, education). |
| ORIG_SYSTEM_REFERENCE | VARCHAR2 | 240 | | Yes | Unique customer identifier from a foreign or legacy system. |
| TAX_CODE | VARCHAR2 | 50 | | | Tax code for the customer. |
| TAX_HEADER_LEVEL_FLAG | VARCHAR2 | 1 | | | Y for records that are headers for tax purposes, N for lines. |
| TAX_ROUNDING_RULE | VARCHAR2 | 30 | | | Tax amount rounding rule. |
| ACCOUNT_ESTABLISHED_DATE | DATE | | | | Date the customer account was originally established (Oracle app or legacy system). |
| ACCOUNT_TERMINATION_DATE | DATE | | | | Date the customer account was terminated. |
| HOLD_BILL_FLAG | VARCHAR2 | 1 | | | Y=hold bills receivable, N=don't hold. |
| HELD_BILL_EXPIRATION_DATE | DATE | | | | Held bill expiration date. |
| DEPOSIT_REFUND_METHOD | VARCHAR2 | 20 | | | Refund method. |
| SOURCE_CODE | VARCHAR2 | 150 | | | Promotion used to make the party a customer. |
| COMMENTS | VARCHAR2 | 2000 | | | Free-format information about the customer. |
| DATE_TYPE_PREFERENCE | VARCHAR2 | 20 | | | Preference for ship or arrival dates. |
| AUTOPAY_FLAG | VARCHAR2 | 1 | | | Autopay flag. |
| SELLING_PARTY_ID | NUMBER | | 18 | | Identifier of the party entering a business relationship as a seller. |
| STATUS_UPDATE_DATE | DATE | | | | Last status update date. |
| LAST_BATCH_ID | NUMBER | | | | Last active batch. |
| ARRIVALSETS_INCLUDE_LINES_FLAG | VARCHAR2 | 1 | | | Y=lines included on arrival sets, N=not automatically included. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. |
| CREATED_BY_MODULE | VARCHAR2 | 30 | | | TCA who column. |
| CREATION_DATE | TIMESTAMP | | | | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |

Note: this table also carries a request/job "who" column group (`REQUEST_ID`, `JOB_DEFINITION_NAME`, `JOB_DEFINITION_PACKAGE`, `USER_LAST_UPDATE_DATE`) and full sets of `ATTRIBUTE1`-`30` (descriptive, plus `ATTRIBUTE_NUMBER1`-`12`/`ATTRIBUTE_DATE1`-`12`) and `GLOBAL_ATTRIBUTE1`-`30` (global descriptive, plus number/date variants) flexfield columns, not individually reproduced above for brevity. See the source URL for the complete list.
