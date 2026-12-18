# EGO_ITEM_EFF_B

**Module:** Product Information Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** EGO
**Source:** Oracle Fusion Cloud SCM 25D — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/oedsc/egoitemeffb-23612.html

## Description
Oracle's own one-line summary for this table is "Eff Table for EGP_SYSTEM_ITEMS_B." EGO_ITEM_EFF_B stores the extensible flexfield (EFF) attribute values captured against an item — the item-level custom attributes users configure per item class in Product Information Management (for example, spec attributes defined for a specific category of items). Each row is one EFF attribute-context line for one item in one organization: `CONTEXT_CODE` identifies which EFF attribute context (attribute group) the row's values belong to, and `CATEGORY_CODE` identifies the item class the context is defined against. The actual attribute values are stored in the generic `ATTRIBUTE_CHAR`/`ATTRIBUTE_NUMBER`/`ATTRIBUTE_DATE`/`ATTRIBUTE_TIMESTAMP` flexfield segment columns, with `ATTRIBUTE_NUMBER*_UOM` holding the unit of measure for the corresponding numeric attribute. `VERSION_ID`/`VERSION_START_DATE`/`VERSION_END_DATE` tie the EFF values to a specific item version/revision window, and `CHANGE_LINE_ID`/`ACD_TYPE`/`CHANGE_BIT_MAP` relate the row to the Product Development change-order that added, updated, or deleted it (`ACD_TYPE` — Add/Change/Delete). This table foreign-keys to the item master (`EGP_SYSTEM_ITEMS_B.INVENTORY_ITEM_ID`, `ORGANIZATION_ID`) and to `EGO_VERSIONS_B.VERSION_ID`.

## Primary Key
| Name | Columns |
| --- | --- |
| EGO_ITEM_EFF_B_PK | EFF_LINE_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| EFF_LINE_ID | NUMBER | | 18 | Yes | Stores the unique identifier for the row. |
| CATEGORY_CODE | VARCHAR2 | 800 | | Yes | Stores the item class associated with the item. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. |
| ORGANIZATION_ID | NUMBER | | 18 | Yes | An organizing unit in the internal or external structure of your enterprise. |
| INVENTORY_ITEM_ID | NUMBER | | 18 | Yes | Stores the unique identifier for an item. |
| CONTEXT_CODE | VARCHAR2 | 80 | | Yes | Internal name of the extensible flexfield attribute context. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | No | Who column: indicates the session login associated to the user who last updated the row. |
| CHANGE_LINE_ID | NUMBER | | 18 | Yes | Stores the unique identifier for a change line. |
| VERSION_ID | NUMBER | | 18 | Yes | Version number to identify a version uniquely within a revision. |
| VERSION_START_DATE | DATE | | | Yes | Date when the new version is set to be effective. |
| VERSION_END_DATE | DATE | | | No | Date after which the version will no longer remain effective. |
| IMPLEMENTATION_DATE | DATE | | | No | The date when an event will take place. |
| CHANGE_BIT_MAP | VARCHAR2 | 200 | | Yes | Stores the bitmap representation for attributes which are changed through the row. |
| ACD_TYPE | VARCHAR2 | 30 | | Yes | Refers to the type of modification made to an object (Add, Change, or Delete). |
| ATTRIBUTE_CHAR1-ATTRIBUTE_CHAR40 | VARCHAR2 | 4000 | | No | Extensible Flexfield: character segment of the extensible flexfield (40 columns total). |
| ATTRIBUTE_NUMBER1-ATTRIBUTE_NUMBER20 | NUMBER | | | No | Extensible Flexfield: numeric segment of the extensible flexfield (20 columns total). |
| ATTRIBUTE_TIMESTAMP1-ATTRIBUTE_TIMESTAMP10 | TIMESTAMP | | | No | Extensible Flexfield: timestamp segment of the extensible flexfield (10 columns total). |
| ATTRIBUTE_DATE1-ATTRIBUTE_DATE10 | DATE | | | No | Extensible Flexfield: date segment of the extensible flexfield (10 columns total). |
| ATTRIBUTE_NUMBER1_UOM-ATTRIBUTE_NUMBER20_UOM | VARCHAR2 | 9 | | No | Unit of measure attribute for the corresponding ATTRIBUTE_NUMBER column (20 columns total). |
| PROGRAM_NAME | VARCHAR2 | 30 | | No | Identifies the concurrent program. |
| PROGRAM_APP_NAME | VARCHAR2 | 50 | | No | Identifies the Application name spawning the Concurrent Request. |
| REQUEST_ID | NUMBER | | 18 | No | Enterprise Service Scheduler: indicates the request ID of the job that created or last updated the row. |

Note: `ATTRIBUTE_CHAR1`-`ATTRIBUTE_CHAR40`, `ATTRIBUTE_NUMBER1`-`ATTRIBUTE_NUMBER20`, `ATTRIBUTE_TIMESTAMP1`-`ATTRIBUTE_TIMESTAMP10`, `ATTRIBUTE_DATE1`-`ATTRIBUTE_DATE10`, and `ATTRIBUTE_NUMBER1_UOM`-`ATTRIBUTE_NUMBER20_UOM` are each collapsed into a single row above (100 individual flexfield segment columns total) rather than listed one row per column. Every column Oracle documents for this table is represented; none were dropped.
