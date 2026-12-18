# INV_LOT_NUMBERS

**Module:** Inventory Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** INV
**Source:** Oracle Fusion Cloud SCM 26A — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/oedsc/invlotnumbers-18501.html

## Description
INV_LOT_NUMBERS stores the definition and expiration date of all lot numbers in inventory. Since the primary key consists of LOT_NUMBER, ORGANIZATION_ID, and INVENTORY_ITEM_ID, a lot number could exist in more than one organization or for different items.

This is the **lot master** — one row per lot/item/organization combination, carrying the lot-level attributes that describe the lot itself: expiration date, disable/status flags, grade, origination and retest/maturity/best-by dates, hold date, supplier/vendor lot cross-reference, and (via a large set of WMS-added columns) physical/dimensional and genealogy attributes. It is distinct from a transaction row that merely references a lot number — tables such as `INV_MATERIAL_TXNS`, its staging counterpart `INV_MATERIAL_TXNS_TEMP`, and the lot-detail tables `INV_TRANSACTION_LOT_NUMBERS`/`INV_TRANSACTION_LOTS_TEMP` (all documented elsewhere in this reference) carry `LOT_NUMBER` only as a foreign-key value stamped on each transacted quantity — they do not own or repeat the lot's master attributes. To retrieve a lot's expiration date, grade, or status for a given transaction, join that transaction's `LOT_NUMBER`/`INVENTORY_ITEM_ID`/`ORGANIZATION_ID` back to this table.

## Primary Key
| Name | Columns |
| --- | --- |
| INV_LOT_NUMBER_PK | INVENTORY_ITEM_ID, ORGANIZATION_ID, LOT_NUMBER |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| INVENTORY_ITEM_ID | NUMBER |  | 18 | Yes | This identifies the inventory item. |
| ORGANIZATION_ID | NUMBER |  | 18 | Yes | This identifies the inventory organization. |
| LOT_NUMBER | VARCHAR2 | 80 |  | Yes | This number identifies an inventory lot. |
| UNIQUE_DEVICE_IDENTIFIER | VARCHAR2 | 150 |  |  | The unique device identifier (UDI) is a unique alphanumeric or numeric code identifying a medical device. |
| EXPIRATION_DATE | DATE |  |  |  | This is the date of the lot expiration. |
| DISABLE_FLAG | VARCHAR2 | 30 |  |  | Flag indicates whether the lot number is disabled. |
| LOT_ITEM_DISABLE_FLAG | VARCHAR2 | 1 |  |  | Flag indicates whether the lot number is disabled to be used for the item number. |
| DESCRIPTION | VARCHAR2 | 256 |  |  | Description for the lot number - used by WMS only. |
| GEN_OBJECT_ID | NUMBER |  | 18 | Yes | This identifies the genealogy object. |
| VENDOR_ID | NUMBER |  | 18 |  | Supplier identification (from po_vendors table) - used by WMS only. |
| VENDOR_NAME | VARCHAR2 | 240 |  |  | Name of the supplier in case the material is consigned. |
| SUPPLIER_LOT_NUMBER | VARCHAR2 | 150 |  |  | Lot number given by the supplier for PO receipts - used by WMS only. |
| TERRITORY_CODE | VARCHAR2 | 30 |  |  | Territory code for country of origin. |
| PLACE_OF_ORIGIN | VARCHAR2 | 150 |  |  | Country of origin - used by WMS only. |
| GRADE_CODE | VARCHAR2 | 150 |  |  | This indicates the lot grade. Used by WMS only. |
| STATUS_ID | NUMBER |  | 18 |  | Status identifier - used by WMS only. |
| ORIGINATION_DATE | DATE |  |  |  | Lot creation date (as in the BRD) - used by WMS only. |
| ORIGINATION_TYPE | VARCHAR2 | 30 |  |  | This is the type of origination. |
| DATE_CODE | VARCHAR2 | 150 |  |  | A code identifying the date of packaging or assembly. Used by WMS only. |
| CHANGE_DATE | DATE |  |  |  | Last modified date (as in the BRD) - used by WMS only. |
| AGE | NUMBER |  |  |  | The age of the lot or sublot in days after the creation date - used by WMS only. |
| RETEST_DATE | DATE |  |  |  | This is the retest date. Used by WMS only. |
| MATURITY_DATE | DATE |  |  |  | The date on which the item matures - used by WMS only. |
| BEST_BY_DATE | DATE |  |  |  | The date on or before which the lot or sublot is best used - used by WMS only. |
| HOLD_DATE | DATE |  |  |  | This date defines the hold date. |
| EXPIRATION_ACTION_CODE | VARCHAR2 | 32 |  |  | Code indicates the expiration action. |
| EXPIRATION_ACTION_DATE | DATE |  |  |  | Date for the expiration action. |
| AVAILABILITY_TYPE | NUMBER |  |  |  | This code indicates the type of availability. |
| INVENTORY_ATP_CODE | NUMBER |  |  |  | Code indicates inventory available to promise. |
| RESERVABLE_TYPE | NUMBER |  |  |  | Indicates hard reservation eligibility. |
| PARENT_LOT_NUMBER | VARCHAR2 | 80 |  |  | This is the parent lot number. Used by WMS only. |
| LOT_ATTRIBUTE_CATEGORY | VARCHAR2 | 30 |  |  | Lot attributes descriptive flexfield structure defining column. |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 30 |  |  | Descriptive Flexfield: structure definition of the user descriptive flexfield. |
| SAMPLING_EVENT_ID | NUMBER |  | 18 |  | This is the latest OPM Quality sampling event tested against the lot. |
| ERECORD_ID | NUMBER |  | 18 |  | This column stores the unique identifier of the electronic record. |
| ERES_APPROVAL_STATUS | VARCHAR2 | 80 |  |  | This column stores the approval status of the electronic record. |
| REQUEST_ID | NUMBER |  | 18 |  | Enterprise Service Scheduler: indicates the request ID of the job that created or last updated the row. |
| JOB_DEFINITION_NAME | VARCHAR2 | 100 |  |  | Enterprise Service Scheduler: indicates the name of the job that created or last updated the row. |
| JOB_DEFINITION_PACKAGE | VARCHAR2 | 900 |  |  | Enterprise Service Scheduler: indicates the package name of the job that created or last updated the row. |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 |  |  | Who column: indicates the session login associated to the user who last updated the row. |

Note: this table has approximately 150 columns in Oracle's documentation. The 42 columns above (the primary key, lot lifecycle/expiration/hold dates, status/grade/availability/reservability, supplier/vendor and genealogy cross-references, and audit columns) were retained as the most broadly useful for querying lot master data. Roughly 110 columns were omitted, covering: the standard descriptive flexfield segment set (`ATTRIBUTE1`-`ATTRIBUTE20`, `ATTRIBUTE_NUMBER1`-`ATTRIBUTE_NUMBER10`, `ATTRIBUTE_DATE1`-`ATTRIBUTE_DATE5`, `ATTRIBUTE_TIMESTAMP1`-`ATTRIBUTE_TIMESTAMP5`) and a second, WMS-only flexfield segment set (`C_ATTRIBUTE1`-`C_ATTRIBUTE20`, `D_ATTRIBUTE1`-`D_ATTRIBUTE10`, `N_ATTRIBUTE1`-`N_ATTRIBUTE10`, `T_ATTRIBUTE1`-`T_ATTRIBUTE5`); WMS-only physical/dimensional attributes (`ITEM_SIZE`, `COLOR`, `LOT_VOLUME`/`VOLUME_UOM`, `LOT_LENGTH`/`LENGTH_UOM`, `LOT_THICKNESS`/`THICKNESS_UOM`, `LOT_WIDTH`/`WIDTH_UOM`, `RECYCLED_CONTENT`, `CURL_WRINKLE_FOLD`); and MRO/repairable-item usage-tracking columns (`CYCLES_SINCE_NEW`, `CYCLES_SINCE_OVERHAUL`, `TIME_SINCE_REPAIR`, `CYCLES_SINCE_REPAIR`, `TIME_SINCE_VISIT`, `CYCLES_SINCE_VISIT`, `TIME_SINCE_MARK`, `CYCLES_SINCE_MARK`, `NUMBER_OF_REPAIRS`).
