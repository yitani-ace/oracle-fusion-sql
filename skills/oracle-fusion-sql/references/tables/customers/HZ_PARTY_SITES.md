# HZ_PARTY_SITES

**Module:** Sales, Fusion Service, and Field Service (Trading Community Architecture)
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** HZ
**Source:** Oracle Fusion Cloud Sales, Fusion Service, and Field Service (Release: FA Latest — this guide's URLs are evergreen/not release-versioned) — https://docs.oracle.com/en/cloud/saas/sales/oedms/hzpartysites-24640.html

## Description
Stores all the addresses associated with a party. If the address does not already exist as a location, a new location is created and the association between the location and party — along with location-specific party information such as `MAILSTOP` and `ADDRESSEE` — is stored here. One party can have one or more party sites, and an address can be associated with multiple parties or accounts (e.g. "500 Oracle Parkway, Redwood City, CA" can be a party site for Oracle Corporation, and that same party site can be reused for multiple accounts created for Oracle Corporation). `HZ_CUST_ACCT_SITES_ALL.PARTY_SITE_ID` foreign-keys to this table to attach a party site to a specific customer account.

## Primary Key
| Name | Columns |
| --- | --- |
| HZ_PARTY_SITES_PK | PARTY_SITE_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| PARTY_SITE_ID | NUMBER | | 18 | Yes | Party site identifier. |
| PARTY_ID | NUMBER | | 18 | Yes | Identifier for the party. Foreign key to HZ_PARTIES. |
| LOCATION_ID | NUMBER | | 18 | Yes | Identifier for the location. Foreign key to HZ_LOCATIONS. |
| PARTY_SITE_NUMBER | VARCHAR2 | 30 | | Yes | Party site number. |
| IDENTIFYING_ADDRESS_FLAG | VARCHAR2 | 1 | | Yes | Indicates if this is the identifying address for the party. Y/N. |
| STATUS | VARCHAR2 | 1 | | Yes | Party site status flag. |
| PARTY_SITE_NAME | VARCHAR2 | 240 | | | User-defined name for the site. |
| ADDRESSEE | VARCHAR2 | 360 | | | Addressee information. |
| MAILSTOP | VARCHAR2 | 60 | | | A user-defined code to indicate a mail drop point within the organization. |
| ORIG_SYSTEM_REFERENCE | VARCHAR2 | 240 | | | Party site identifier from foreign system. |
| START_DATE_ACTIVE | DATE | | | | Date from which the party site is effective. |
| END_DATE_ACTIVE | DATE | | | | Date from which the party site is invalid. |
| GLOBAL_LOCATION_NUMBER | VARCHAR2 | 40 | | | Global location number uniquely identifying each location in a trading partner's enterprise. |
| DUNS_NUMBER_C | VARCHAR2 | 30 | | | DUNS number — a unique nine-digit identification number assigned by Dun & Bradstreet. |
| PARTY_NAME_LEGAL | VARCHAR2 | 360 | | | Legal party name for a party site (FSIO-related attribute). |
| PARTY_NAME_DBA | VARCHAR2 | 360 | | | Doing-business-as (DBA) party name for a party site. |
| RELATIONSHIP_ID | NUMBER | | 18 | | The relationship context of a party address. |
| PARTY_USAGE_CODE | VARCHAR2 | 30 | | | Usage context of a party address. |
| PARTY_SITE_TYPE | VARCHAR2 | 30 | | | Party site type, based on a lookup. Currently null or `One-Time`. |
| COMMENTS | VARCHAR2 | 2000 | | | Description for a party site. |
| OVERALL_PRIMARY_FLAG | VARCHAR2 | 1 | | | Indicates if this is the primary address of the contact irrespective of context. Y/N. |
| PARTY_SITE_LANGUAGE | VARCHAR2 | 4 | | | Operating language for the party site. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. |
| CREATED_BY_MODULE | VARCHAR2 | 30 | | | TCA who column. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |

Note: this table also carries 30 descriptive flexfield (`ATTRIBUTE1`-`30` plus `ATTRIBUTE_NUMBER1`-`12`/`ATTRIBUTE_DATE1`-`12`) columns and a very long block (~230 columns) of `EXTN_ATTRIBUTE_*` "Runtime Extensibility" placeholder columns (reserved for customer extension attributes, all documented identically as "Column reserved for custom extension attributes") — none reproduced above for brevity. See the source URL for the complete list.
