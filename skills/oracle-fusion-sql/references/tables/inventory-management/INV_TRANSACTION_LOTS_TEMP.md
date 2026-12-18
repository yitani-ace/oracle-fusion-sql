# INV_TRANSACTION_LOTS_TEMP

**Module:** Inventory Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** INV
**Source:** Oracle Fusion Cloud SCM 26A — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/oedsc/invtransactionlotstemp-14415.html

## Description
INV_TRANSACTION_LOTS_TEMP stores lot number information for transactions in the INV_MATERIAL_TXNS_TEMP table. Many lot number records may be specified for a given transaction record. TRANSACTION_TEMP_ID joins to TRANSACTION_TEMP_ID in INV_MATERIAL_TXNS_TEMP. SERIAL_TRANSACTION_TEMP_ID joins to TRANSACTION_TEMP_ID in INV_SERIAL_NUMBERS_TEMP when also under serial control. It is possible to have child records in this table without a parent record due to the autocommit feature of the Lot Entry window. Periodic deletion of irrelevant data from this table is desired.

This is the **in-flight/staging counterpart** of the permanent `INV_TRANSACTION_LOT_NUMBERS` table (per `INV_MATERIAL_TXNS.md`'s description in this reference, which notes that lot records for a *committed* transaction are stored in `INV_TRANSACTION_LOT_NUMBERS`, joined by `TRANSACTION_ID`). While a material transaction is being entered, validated, and processed, its per-lot detail rows live here, keyed by `TRANSACTION_TEMP_ID` against the parent staging row in `INV_MATERIAL_TXNS_TEMP` (documented elsewhere in this reference). Once the transaction processor successfully commits the parent staging transaction, that transaction is assigned a permanent `TRANSACTION_ID`, its lot rows are written out to `INV_TRANSACTION_LOT_NUMBERS`, and the staging rows in this table (along with their parent row in `INV_MATERIAL_TXNS_TEMP`) are removed. As Oracle's own note above states, the "autocommit" behavior of transaction-entry UIs can leave orphaned child lot rows with no parent row in `INV_MATERIAL_TXNS_TEMP`, which is why periodic cleanup of this table is called out as necessary.

## Primary Key
| Name | Columns |
| --- | --- |
| INV_TRANSACTION_LOTS_TEMP_PK | TRANSACTION_TEMP_ID, LOT_NUMBER |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| TRANSACTION_TEMP_ID | NUMBER |  | 18 | Yes | Identifies the transaction in INV_MATERIAL_TXNS_TEMP. |
| LOT_NUMBER | VARCHAR2 | 80 |  | Yes | This number identifies an inventory lot. |
| TRANSACTION_QUANTITY | NUMBER |  |  | Yes | Transaction quantity, in the user's preferred unit of measure. |
| PRIMARY_QUANTITY | NUMBER |  |  | Yes | Transaction quantity, in the item's primary unit of measure. |
| LOT_EXPIRATION_DATE | DATE |  |  |  | This is the lot expiration date. |
| SERIAL_TRANSACTION_TEMP_ID | NUMBER |  | 18 |  | Connects the corresponding rows in INV_SERIAL_NUMBERS_TEMP to this table through TRANSACTION_TEMP_ID. |
| GROUP_HEADER_ID | NUMBER |  | 18 |  | This identifies the group header. |
| UNIQUE_DEVICE_IDENTIFIER | VARCHAR2 | 150 |  |  | The unique device identifier (UDI) is a unique alphanumeric or numeric code identifying a medical device. |
| ERROR_CODE | VARCHAR2 | 240 |  |  | Lot number transaction error code. |
| DESCRIPTION | VARCHAR2 | 256 |  |  | This is the description of the lot transaction. |
| PUT_AWAY_RULE_ID | NUMBER |  | 18 |  | This identifies the put away rule. Used by WMS only. |
| PICK_RULE_ID | NUMBER |  | 18 |  | This identifies the WMS rule used for picking. |
| VENDOR_ID | NUMBER |  | 18 |  | Identification for vendor - used by WMS only. |
| VENDOR_NAME | VARCHAR2 | 240 |  |  | Name of the supplier in case the material is consigned. |
| SUPPLIER_LOT_NUMBER | VARCHAR2 | 150 |  |  | Supplier lot number - used by WMS only. |
| TERRITORY_CODE | VARCHAR2 | 30 |  |  | Territory code for country of origin. |
| GRADE_CODE | VARCHAR2 | 150 |  |  | This indicates the lot grade. Used by WMS only. |
| STATUS_ID | NUMBER |  | 18 |  | Status identifier - used by WMS only. |
| ORIGINATION_DATE | DATE |  |  |  | Origination date - used by WMS only. |
| ORIGINATION_TYPE | VARCHAR2 | 30 |  |  | This is the type of origination. |
| CHANGE_DATE | DATE |  |  |  | Date of change. Used by WMS only. |
| RETEST_DATE | DATE |  |  |  | This is the retest date. Used by WMS only. |
| MATURITY_DATE | DATE |  |  |  | Maturity date - used by WMS only. |
| HOLD_DATE | DATE |  |  |  | This date defines the hold date. |
| EXPIRATION_ACTION_CODE | VARCHAR2 | 32 |  |  | Code indicates the expiration action. |
| EXPIRATION_ACTION_DATE | DATE |  |  |  | Date for the expiration action. |
| PARENT_LOT_NUMBER | VARCHAR2 | 80 |  |  | This is the parent lot number. Used by WMS only. |
| REASON_ID | NUMBER |  | 18 |  | This identifies the transaction reason. |
| REASON_CODE | VARCHAR2 | 4 |  |  | Reason code - this column is added for Teva Enhancement - OPM Reason Code Project. |
| SUBLOT_NUM | VARCHAR2 | 32 |  |  | This column stores the sub-lot number. |
| SECONDARY_QUANTITY | NUMBER |  |  |  | This is the secondary quantity. |
| SECONDARY_UNIT_OF_MEASURE | VARCHAR2 | 25 |  |  | Name of the unit of measure for secondary quantity. |
| QC_GRADE | VARCHAR2 | 25 |  |  | Dual UOM. Quality control grade. |
| PRODUCT_CODE | VARCHAR2 | 5 |  |  | Stores the product name to identify the source transaction for the record. |
| PRODUCT_TRANSACTION_ID | NUMBER |  | 18 |  | Stores the identifier for the transaction in the table owned by the product specified under PRODUCT_CODE column. |
| PARENT_OBJECT_TYPE | NUMBER |  | 18 |  | Parent object type (for genealogy relationship). |
| PARENT_OBJECT_ID | NUMBER |  | 18 |  | Genealogy object ID of the parent entity. |
| PARENT_OBJECT_NUMBER | VARCHAR2 | 240 |  |  | Object number of the parent entity. |
| PARENT_ITEM_ID | NUMBER |  | 18 |  | Inventory item ID of the parent object (lot or serial). |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 30 |  |  | Descriptive Flexfield: structure definition of the user descriptive flexfield. |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. |
| REQUEST_ID | NUMBER |  | 18 |  | Enterprise Service Scheduler: indicates the request ID of the job that created or last updated the row. |
| JOB_DEFINITION_NAME | VARCHAR2 | 100 |  |  | Enterprise Service Scheduler: indicates the name of the job that created or last updated the row. |
| JOB_DEFINITION_PACKAGE | VARCHAR2 | 900 |  |  | Enterprise Service Scheduler: indicates the package name of the job that created or last updated the row. |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 |  |  | Who column: indicates the session login associated to the user who last updated the row. |

Note: this table has approximately 155 columns in Oracle's documentation. The 48 columns above (the primary key, lot quantities and expiration, error/genealogy/product cross-references, WMS lot attributes commonly populated outside pure dimensional/quality tracking, and audit columns) were retained as the most broadly useful. Roughly 105 columns were omitted, covering: the standard descriptive flexfield segment set (`ATTRIBUTE1`-`ATTRIBUTE20`, `ATTRIBUTE_NUMBER1`-`ATTRIBUTE_NUMBER10`, `ATTRIBUTE_DATE1`-`ATTRIBUTE_DATE5`, `ATTRIBUTE_TIMESTAMP1`-`ATTRIBUTE_TIMESTAMP5`) and a second, WMS-only flexfield segment set (`C_ATTRIBUTE1`-`C_ATTRIBUTE20`, `D_ATTRIBUTE1`-`D_ATTRIBUTE10`, `N_ATTRIBUTE1`-`N_ATTRIBUTE10`, `T_ATTRIBUTE1`-`T_ATTRIBUTE5`); WMS-only physical/dimensional attributes (`ITEM_SIZE`, `COLOR`, `LOT_VOLUME`/`VOLUME_UOM`, `LOT_LENGTH`/`LENGTH_UOM`, `LOT_THICKNESS`/`THICKNESS_UOM`, `LOT_WIDTH`/`WIDTH_UOM`, `RECYCLED_CONTENT`, `CURL_WRINKLE_FOLD`, `AGE`, `BEST_BY_DATE`, `PLACE_OF_ORIGIN`, `DATE_CODE`, `LOT_ATTRIBUTE_CATEGORY`); and secondary genealogy columns for lot-and-serial-controlled assemblies (`PARENT_OBJECT_TYPE2`, `PARENT_OBJECT_ID2`, `PARENT_OBJECT_NUMBER2`).
