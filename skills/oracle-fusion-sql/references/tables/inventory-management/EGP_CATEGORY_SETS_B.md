# EGP_CATEGORY_SETS_B

**Module:** Product Information Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** EGP
**Source:** Oracle Fusion Cloud SCM 25C — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25c/oedsc/egpcategorysetsb-8123.html

## Description
EGP_CATEGORY_SETS_B is the base (untranslated) table of catalogs — in Oracle Fusion terminology, a "category set" is a catalog, i.e. a named collection of categories that items can be classified against. Each row is one catalog; `CATEGORY_SET_ID` is the surrogate key referenced by `EGP_ITEM_CAT_ASSIGNMENTS.CATEGORY_SET_ID`, and `CATALOG_CODE` is the catalog's unique, user-readable code. `CONTROL_LEVEL` determines whether an item's category assignment in this catalog is automatically propagated to child inventory organizations (`1`) or kept local to the current organization (`2`). `MULT_ITEM_CAT_ASSIGN_FLAG` controls whether an item can be assigned to more than one category within the catalog, `HIERARCHY_ENABLED` controls whether the catalog supports a category hierarchy (parent/child categories), and `DEFAULT_CATEGORY_ID` points to the category new items are assigned to automatically (`EGP_CATEGORIES_B.CATEGORY_ID`). The translated catalog name and description live in the companion translated table `EGP_CATEGORY_SETS_TL`, joined on `CATEGORY_SET_ID` — the same `_B`/`_TL` split used throughout this reference — and the two together form the `EGP_CATEGORY_SETS_VL` view.

## Primary Key
| Name | Columns |
| --- | --- |
| EGP_CATEGORY_SETS_B_PK | CATEGORY_SET_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| CATEGORY_SET_ID | NUMBER | | 18 | Yes | Unique identifier for an item catalog. |
| STRUCTURE_ID | NUMBER | | 18 | | Key Flexfield structure value that identifies the categories that can be added to the catalog. Deprecated. Not in use since release 12. |
| VALIDATE_FLAG | VARCHAR2 | 1 | | Yes | Deprecated column. Not in use by the application. |
| CONTROL_LEVEL | NUMBER | | 9 | Yes | Contains the following values: 1 or 2. 1 enables automatic assignment of the items assigned to a category to be assigned to all child organizations. 2 assigns the item only to the organization in the current context. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |
| REQUEST_ID | NUMBER | | 18 | | Enterprise Service Scheduler: indicates the request ID of the job that created or last updated the row. |
| PROGRAM_NAME | VARCHAR2 | 30 | | | Identifies the concurrent program. |
| PROGRAM_APP_NAME | VARCHAR2 | 50 | | | Identifies the Application name spawning the Concurrent Request. |
| DEFAULT_CATEGORY_ID | NUMBER | | 18 | | Category an item is assigned to when during new item creation. |
| MULT_ITEM_CAT_ASSIGN_FLAG | VARCHAR2 | 1 | | Yes | This is a check box. Attribute that controls if an item can be assigned to multiple categories in a catalog. |
| CONTROL_LEVEL_UPDATEABLE_FLAG | VARCHAR2 | 1 | | | Deprecated column. Not in use by the application. |
| MULT_ITEM_CAT_UPDATEABLE_FLAG | VARCHAR2 | 1 | | | Deprecated column. Not in use by the application. |
| HIERARCHY_ENABLED | VARCHAR2 | 1 | | | Attribute that controls if a catalog configuration will support a category hierarchy. Used for check box. |
| VALIDATE_FLAG_UPDATEABLE_FLAG | VARCHAR2 | 1 | | | Deprecated column. Not in use by the application. |
| RAISE_ITEM_CAT_ASSIGN_EVENT | VARCHAR2 | 1 | | | This is a check box. Attribute that controls the change event for item assignments. |
| RAISE_ALT_CAT_HIER_CHG_EVENT | VARCHAR2 | 1 | | | This is a check box. Attribute that controls the change event for changes in the category hierarchy. |
| RAISE_CATALOG_CAT_CHG_EVENT | VARCHAR2 | 1 | | | This is a check box. Attribute that controls the change event for changes in a category. |
| START_DATE | DATE | | | | Date the catalog will become active. |
| END_DATE | DATE | | | | Date the catalog will become inactive. |
| STATUS_FLAG | VARCHAR2 | 1 | | | Deprecated column. Not in use by the application. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. The number is compared at the start and end of a transaction to detect whether another session has updated the row since it was queried. |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 30 | | | Descriptive Flexfield: structure definition of the user descriptive flexfield. |
| ATTRIBUTE1-ATTRIBUTE15 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield (15 columns total). |
| SEQUENCE_NUMBER | NUMBER | | 9 | | Attribute value that controls the order the catalogs will be displayed in. |
| SOURCE_CATEGORY_SET_ID | NUMBER | | 18 | | Deprecated column. Not in use by the application. |
| CATALOG_CONTENT_CODE | VARCHAR2 | 30 | | | Identifies if items can be assigned to this catalog only at the leaf categories. |
| SHARING_CONTROL_CODE | VARCHAR2 | 30 | | | Deprecated column. Not in use by the application. |
| CATALOG_CODE | VARCHAR2 | 30 | | Yes | A unique, user readable code for the catalog. |
| JOB_DEFINITION_NAME | VARCHAR2 | 100 | | | Enterprise Service Scheduler: indicates the name of the job that created or last updated the row. |
| JOB_DEFINITION_PACKAGE | VARCHAR2 | 900 | | | Enterprise Service Scheduler: indicates the package name of the job that created or last updated the row. |
| SHARING_CONTENT_CODE | VARCHAR2 | 30 | | | Deprecated column. Not in use by the application. |
| STRUCTURE_INSTANCE_NUMBER | NUMBER | | 18 | Yes | Deprecated column. Not in use by the application since release 12. |
| ATTRIBUTE_NUMBER1-ATTRIBUTE_NUMBER10 | NUMBER | | | | Descriptive Flexfield: segment of the user descriptive flexfield (10 columns total). |
| ATTRIBUTE_DATE1-ATTRIBUTE_DATE5 | DATE | | | | Descriptive Flexfield: segment of the user descriptive flexfield (5 columns total). |
| ATTRIBUTE_TIMESTAMP1-ATTRIBUTE_TIMESTAMP5 | TIMESTAMP | | | | Descriptive Flexfield: segment of the user descriptive flexfield (5 columns total). |
| PUBLIC_CATALOG | VARCHAR2 | 1 | | | Flag to identify if the catalog access is public. |
| FUNCTIONAL_AREA_CATALOG | VARCHAR2 | 1 | | | Flag to identify if the catalog is associated with a functional area. |
