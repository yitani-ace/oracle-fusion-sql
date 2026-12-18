# EGP_CATEGORIES_B

**Module:** Product Information Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** EGP
**Source:** Oracle Fusion Cloud SCM 25C — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25c/oedsc/egpcategoriesb-19828.html

## Description
EGP_CATEGORIES_B is the base (untranslated) table of category definitions that make up Oracle Fusion's Item Catalog. Each row is one category — `CATEGORY_ID` is the surrogate key referenced everywhere else a category is assigned (`EGP_ITEM_CAT_ASSIGNMENTS.CATEGORY_ID`, `EGP_CATEGORY_SETS_B.DEFAULT_CATEGORY_ID`), and `CATEGORY_CODE` holds the unique, user-readable code for the category (historically associated with UNSPSC-style classification codes). `CATEGORY_CONTENT_CODE` indicates whether child categories, items, or both can be attached under a given category, and `WEB_STATUS`/`SUPPLIER_ENABLED_FLAG` control whether the category is published and visible in supplier-facing catalogs such as Supplier Portal. The translated category name and description live in the companion translated table `EGP_CATEGORIES_TL`, joined on `CATEGORY_ID` (the two together form the `EGP_CATEGORIES_VL` view) — this is the same `_B`/`_TL` split used throughout this reference. Many of the key-flexfield (`SEGMENT*`) and descriptive-flexfield (`ATTRIBUTE*`) columns on this table are marked deprecated in Oracle's own documentation, not in current use since Release 12.

Note: Oracle's documentation page lists the primary key constraint as spanning `LAST_UPDATE_DATE`, `LAST_UPDATED_BY`, and `CATEGORY_ID` together (with a separate non-unique index on `CATEGORY_ID`, `LAST_UPDATE_DATE`) — this is unusual for what is otherwise a simple lookup table, but it is reproduced here exactly as documented rather than simplified to `CATEGORY_ID` alone.

## Primary Key
| Name | Columns |
| --- | --- |
| EGP_CATEGORIES_B_PK | LAST_UPDATE_DATE, LAST_UPDATED_BY, CATEGORY_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| CATEGORY_ID | NUMBER | | 18 | Yes | Category an item is assigned to when during new item creation. |
| STRUCTURE_ID | NUMBER | | 18 | | Key flexfield structure used to identify category. Deprecated. Not in use since release 12. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | | Used to implement optimistic locking. Incremented on every row update. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| CREATION_DATE | TIMESTAMP | | | | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | | Who column: indicates the user who created the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |
| DESCRIPTION | VARCHAR2 | 240 | | | Descriptive representation of the category. |
| DISABLE_DATE | DATE | | | | Deprecated column. Not used by the application. |
| SEGMENT1-SEGMENT20 | VARCHAR2 | 40 | | | Key Flexfield segments (20 columns total). Deprecated; not in use since release 12. |
| SEGMENT_NUMBER1-SEGMENT_NUMBER20 | NUMBER | | | | Key Flexfield numeric segments (20 columns total). Deprecated since release 12. |
| SUMMARY_FLAG | VARCHAR2 | 1 | | | Deprecated column. Not used by the application. |
| ENABLED_FLAG | VARCHAR2 | 1 | | | Deprecated column. Not used by the application. |
| START_DATE_ACTIVE | DATE | | | | Date the category will become active. |
| END_DATE_ACTIVE | DATE | | | | Date the category will become inactive. |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 30 | | | Descriptive Flexfield: structure definition. |
| ATTRIBUTE1-ATTRIBUTE15 | VARCHAR2 | 150 | | | Descriptive Flexfield segments (15 columns total). |
| ATTRIBUTE_NUMBER1-ATTRIBUTE_NUMBER10 | NUMBER | | | | Descriptive Flexfield numeric segments (10 columns total). |
| ATTRIBUTE_DATE1-ATTRIBUTE_DATE5 | DATE | | | | Descriptive Flexfield date segments (5 columns total). |
| ATTRIBUTE_TIMESTAMP1-ATTRIBUTE_TIMESTAMP5 | TIMESTAMP | | | | Descriptive Flexfield timestamp segments (5 columns total). |
| REQUEST_ID | NUMBER | | 18 | | Enterprise Service Scheduler: indicates the request ID of the job that created or last updated the row. |
| PROGRAM_NAME | VARCHAR2 | 30 | | | Identifies the concurrent program. |
| PROGRAM_APP_NAME | VARCHAR2 | 50 | | | Identifies the Application name spawning the Concurrent Request. |
| WH_UPDATE_DATE | DATE | | | | Deprecated column. Not used by the application. |
| TOTAL_PROD_ID | NUMBER | | 18 | | Deprecated column. Not used by the application. |
| WEB_STATUS | VARCHAR2 | 30 | | | Web status indicator (Enabled, Published, Unpublished). |
| SUPPLIER_ENABLED_FLAG | VARCHAR2 | 1 | | | Controls if category displays in Supplier Profile. |
| CATEGORY_CONTENT_CODE | VARCHAR2 | 30 | | | Describes category content (child categories, items, or both). |
| CATEGORY_CODE | VARCHAR2 | 820 | | | Unique identification associated with UNSPSC category. |
| JOB_DEFINITION_NAME | VARCHAR2 | 100 | | | Enterprise Service Scheduler: indicates the name of the job that created or last updated the row. |
| JOB_DEFINITION_PACKAGE | VARCHAR2 | 900 | | | Enterprise Service Scheduler: indicates the package name of the job that created or last updated the row. |
| STRUCTURE_INSTANCE_NUMBER | NUMBER | | 18 | | Key Flexfield structure instance. Deprecated since release 12. |
| AUDIT_ACTION_TYPE | VARCHAR2 | 10 | | | Audit framework: action type recorded for the row (Insert, Update, Delete). |
| AUDIT_CHANGE_BIT_MAP | VARCHAR2 | 1000 | | | Audit framework: bit map recording which columns changed on the row. |
| AUDIT_IMPERSONATOR | VARCHAR2 | 64 | | | Audit framework: original impersonator user, when the row was updated during an impersonated session. |

Note: `SEGMENT1`-`SEGMENT20`, `SEGMENT_NUMBER1`-`SEGMENT_NUMBER20`, `ATTRIBUTE1`-`ATTRIBUTE15`, `ATTRIBUTE_NUMBER1`-`ATTRIBUTE_NUMBER10`, `ATTRIBUTE_DATE1`-`ATTRIBUTE_DATE5`, and `ATTRIBUTE_TIMESTAMP1`-`ATTRIBUTE_TIMESTAMP5` are each collapsed into a single row above (75 individual flexfield columns total) rather than listed one row per column, matching the convention used for `GL_CODE_COMBINATIONS` elsewhere in this reference. Every column Oracle documents for this table is represented; none were dropped.
