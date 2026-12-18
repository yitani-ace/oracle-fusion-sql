# PER_PERSON_NAMES_F

**Module:** Human Capital Management (Person Information) — included here because Financials/Procurement/SCM BIP reports commonly join to it to resolve a buyer/requester/employee id to a display name
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** PER
**Source:** Oracle Fusion Cloud Human Resources 25A — https://docs.oracle.com/en/cloud/saas/human-resources/25a/oedmh/perpersonnamesf-29016.html

## Description
`PER_PERSON_NAMES_F` holds core (common) and legislative-specific name components for a person, including names represented in different character sets. The table is date-effective to record name changes over time — a single `PERSON_ID` can have multiple date-ranged rows as their name changes (e.g. a legal name change or marriage), and `NAME_TYPE` distinguishes a `GLOBAL` (common, cross-legislation) name row from a `LOCAL` (legislation-specific) name row for the same person and period.

This is the table BI Publisher reports join to whenever a `PERSON_ID` captured on a transactional table (a buyer, requester, approver, or employee id) needs to be resolved into a display name. Oracle pre-builds and maintains four formatted name variants — `DISPLAY_NAME` (on-screen display), `FULL_NAME` (formal display), `LIST_NAME` (alphabetically-ordered list display), and `ORDER_NAME` (system sort key) — each formatted according to the person's `LEGISLATION_CODE`; reports should select one of these rather than concatenating `FIRST_NAME`/`LAST_NAME` manually, since the correct component order (first-name-first vs. last-name-first) varies by legislation.

**Effective-date gotcha:** because this table is date-effective, every join to it must include a date filter — typically `TRUNC(SYSDATE) BETWEEN EFFECTIVE_START_DATE AND EFFECTIVE_END_DATE`, or the report's as-of/parameter date — or a lookup by `PERSON_ID` alone will return multiple rows (one per historical name change) instead of a single current name. This is the single most common cause of duplicated rows when this table is added to a report's join.

## Primary Key
| Name | Columns |
| --- | --- |
| PER_PERSON_NAMES_F_PK | LAST_UPDATE_DATE, LAST_UPDATED_BY, PERSON_NAME_ID, EFFECTIVE_START_DATE, EFFECTIVE_END_DATE |

(As documented by Oracle. The inclusion of the audit columns `LAST_UPDATE_DATE`/`LAST_UPDATED_BY` in the primary key, alongside the surrogate `PERSON_NAME_ID` and the effective-date range, is unusual compared to most date-effective `_F` tables in Fusion, but is exactly what Oracle's own page states — a secondary non-unique index `PPNFN1` on `PERSON_NAME_ID, EFFECTIVE_START_DATE, EFFECTIVE_END_DATE, LAST_UPDATE_DATE` is the more typical lookup path for "give me this person's name rows.")

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| PERSON_NAME_ID | NUMBER | | 18 | Yes | System generated part of the primary key. Surrogate key. |
| EFFECTIVE_START_DATE | DATE | | | Yes | Date Effective Entity: indicates the date at the beginning of the date range within which the row is effective. |
| EFFECTIVE_END_DATE | DATE | | | Yes | Date Effective Entity: indicates the date at the end of the date range within which the row is effective. |
| PERSON_ID | NUMBER | | 18 | | Identifies the person to whom this name belongs. |
| BUSINESS_GROUP_ID | NUMBER | | 18 | | Identifier of Enterprise, used for multi-tenancy partitioning. Foreign key to HR_ORGANIZATION_UNITS. |
| LEGISLATION_CODE | VARCHAR2 | 4 | | | Country context for the Name data. |
| NAME_TYPE | VARCHAR2 | 30 | | | This column tells us whether the name is Global or Local. |
| LAST_NAME | VARCHAR2 | 150 | | | Person's Last Name. |
| FIRST_NAME | VARCHAR2 | 150 | | | Person's First name. |
| MIDDLE_NAMES | VARCHAR2 | 80 | | | Person's middle name. |
| TITLE | VARCHAR2 | 30 | | | Person's title, means of addressing person. |
| PRE_NAME_ADJUNCT | VARCHAR2 | 150 | | | Prefix to a person's last name, generally not considered when sorting. |
| SUFFIX | VARCHAR2 | 80 | | | Part of name appended to the last name. |
| KNOWN_AS | VARCHAR2 | 80 | | | Preferred first name for the user. |
| PREVIOUS_LAST_NAME | VARCHAR2 | 150 | | | Previous Last Name of the person if any. |
| HONORS | VARCHAR2 | 80 | | | Higher qualification forming part of a person's name. |
| MILITARY_RANK | VARCHAR2 | 80 | | | Rank in military service. |
| DISPLAY_NAME | VARCHAR2 | 240 | | | Derived denormalized name formatted for on-screen display. Formatting depends on the Legislation Code, expect First Name as first component in this format. |
| FULL_NAME | VARCHAR2 | 2000 | | | System constructed version of name, used in more formal display purposes. |
| LIST_NAME | VARCHAR2 | 240 | | | Constructed version of a person's name, intended for use in an alphabetically-ordered list. The value may naturally differ depending on the Legislation Code. Expect the Last Name as the first component in this format in most cases. |
| ORDER_NAME | VARCHAR2 | 240 | | | System-constructed version of name used for sorting. In Fusion we will always store a value here. |
| NAM_INFORMATION_CATEGORY | VARCHAR2 | 30 | | | Descriptive flexfield structure defining column. |
| NAM_INFORMATION1-NAM_INFORMATION30 | VARCHAR2 | 150 | | | Descriptive Flexfield: 30 generic segment columns of the user descriptive flexfield. |
| NAM_INFORMATION_NUMBER1-NAM_INFORMATION_NUMBER20 | NUMBER | | | | Descriptive Flexfield: 20 generic numeric segment columns of the descriptive flexfield. |
| NAM_INFORMATION_DATE1-NAM_INFORMATION_DATE15 | DATE | | | | Descriptive Flexfield: 15 generic date segment columns of the descriptive flexfield. |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 30 | | | Descriptive Flexfield: structure definition of the user descriptive flexfield. |
| ATTRIBUTE1-ATTRIBUTE30 | VARCHAR2 | 150 | | | Descriptive Flexfield: 30 generic segment columns of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER1-ATTRIBUTE_NUMBER20 | NUMBER | | | | Descriptive Flexfield: 20 generic numeric segment columns of the user descriptive flexfield. |
| ATTRIBUTE_DATE1-ATTRIBUTE_DATE15 | DATE | | | | Descriptive Flexfield: 15 generic date segment columns of the user descriptive flexfield. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | | Used to implement optimistic locking. This number is incremented every time that the row is updated. The number is compared at the start and end of a transaction to detect whether another session has updated the row since it was queried. |
| CREATED_BY | VARCHAR2 | 64 | | | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP | | | | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| CHAR_SET_CONTEXT | VARCHAR2 | 4 | | | Specifies the character set in which the details are stored. |
| AUDIT_ACTION_TYPE_ | VARCHAR2 | 10 | | | Action Type - have values like INSERT, UPDATE and DELETE. |
| AUDIT_CHANGE_BIT_MAP_ | VARCHAR2 | 1000 | | | Used to store a bit map of 1s and 0s for each column in the table. |
| AUDIT_IMPERSONATOR_ | VARCHAR2 | 64 | | | Original Impersonator User. |

Note: this table has approximately 163 columns in Oracle's actual documentation. The rows above reproduce every non-flexfield column individually and in full (with Oracle's own comment text, verified verbatim against the source page), and collapse six large, fully homogeneous descriptive-flexfield segment ranges — `NAM_INFORMATION1`-`NAM_INFORMATION30` (30 columns), `NAM_INFORMATION_NUMBER1`-`NAM_INFORMATION_NUMBER20` (20 columns), `NAM_INFORMATION_DATE1`-`NAM_INFORMATION_DATE15` (15 columns), `ATTRIBUTE1`-`ATTRIBUTE30` (30 columns), `ATTRIBUTE_NUMBER1`-`ATTRIBUTE_NUMBER20` (20 columns), and `ATTRIBUTE_DATE1`-`ATTRIBUTE_DATE15` (15 columns), 130 columns total — into six summary rows, each of which carries Oracle's own (identical, repeated) comment text for every column in that range. No information was omitted; only the repetition was condensed, following the same collapsing convention `FND_FLEX_VALUES_VL` uses in this reference for its own `ATTRIBUTE1`-`ATTRIBUTE50` range.

## Indexes
| Index Name | Type | Columns |
| --- | --- | --- |
| PER_PERSON_NAMES_F_PK | Unique | LAST_UPDATE_DATE, LAST_UPDATED_BY, PERSON_NAME_ID, EFFECTIVE_START_DATE, EFFECTIVE_END_DATE |
| PPNFN1 | Non-Unique | PERSON_NAME_ID, EFFECTIVE_START_DATE, EFFECTIVE_END_DATE, LAST_UPDATE_DATE |
