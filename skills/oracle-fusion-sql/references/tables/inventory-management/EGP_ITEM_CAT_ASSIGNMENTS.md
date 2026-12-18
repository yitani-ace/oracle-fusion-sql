# EGP_ITEM_CAT_ASSIGNMENTS

**Module:** Product Information Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** EGP
**Source:** Oracle Fusion Cloud SCM 26B — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/oedsc/egpitemcatassignments-7227.html

## Description
This table contains information of items assigned to a Catalog and its category.

EGP_ITEM_CAT_ASSIGNMENTS is the many-to-many bridge between an item (`EGP_SYSTEM_ITEMS_B.INVENTORY_ITEM_ID`, `ORGANIZATION_ID`), a catalog (`EGP_CATEGORY_SETS_B.CATEGORY_SET_ID`), and the specific category within that catalog the item is assigned to (`EGP_CATEGORIES_B.CATEGORY_ID`). Each row is one item-to-category assignment inside one catalog. Whether an item can be assigned to more than one category within the same catalog is governed by that catalog's `EGP_CATEGORY_SETS_B.MULT_ITEM_CAT_ASSIGN_FLAG`; when multiple category assignments exist for an item in a catalog, `SEQUENCE_NUMBER` controls their display order. This is the table BI Publisher reports typically join to resolve an item's product category / commodity classification for a given catalog (for example, the Purchasing category set or a supplier-facing catalog).

## Primary Key
| Name | Columns |
| --- | --- |
| EGP_ITEM_CAT_ASSIGNMENTS_PK | INVENTORY_ITEM_ID, ORGANIZATION_ID, CATEGORY_SET_ID, CATEGORY_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| INVENTORY_ITEM_ID | NUMBER | | 18 | Yes | Unique identifier for an item. This represents the ItemId for which this assignment is created. |
| ITEM_CATEGORY_ASSIGNMENT_ID | NUMBER | | 18 | Yes | This is the primary key for the table EGP_ITEM_CAT_ASSIGNMENTS. |
| ORGANIZATION_ID | NUMBER | | 18 | Yes | An organizing unit in the internal or external structure of your enterprise. Organization structures provide the framework for performing legal reporting, financial control, and management reporting. |
| CATEGORY_SET_ID | NUMBER | | 18 | Yes | Collection of items grouped into categories. |
| CATEGORY_ID | NUMBER | | 18 | Yes | Category belonging to the Item Catalog. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | No | Who column: indicates the session login associated to the user who last updated the row. |
| REQUEST_ID | NUMBER | | 18 | No | Enterprise Service Scheduler: indicates the request ID of the job that created or last updated the row. |
| SEQUENCE_NUMBER | NUMBER | | 9 | No | Attribute value that controls the order the categories that are associated to the catalog are displayed in. |
| PROGRAM_NAME | VARCHAR2 | 30 | | No | Identifies the concurrent program. |
| PROGRAM_APP_NAME | VARCHAR2 | 50 | | No | Identifies the Application name spawning the Concurrent Request. |
| JOB_DEFINITION_NAME | VARCHAR2 | 100 | | No | Enterprise Service Scheduler: indicates the name of the job that created or last updated the row. |
| JOB_DEFINITION_PACKAGE | VARCHAR2 | 900 | | No | Enterprise Service Scheduler: indicates the package name of the job that created or last updated the row. |
| ALT_ITEM_CAT_CODE | VARCHAR2 | 40 | | No | Deprecated column. Not in use by application. |
| START_DATE | DATE | | | No | The start date for the data grant for a category. |
| END_DATE | DATE | | | No | The end date for the data grant for a category. |
