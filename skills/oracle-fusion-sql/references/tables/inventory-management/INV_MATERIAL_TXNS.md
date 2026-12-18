# INV_MATERIAL_TXNS

**Module:** Inventory Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** INV
**Source:** Oracle Fusion Cloud SCM 25D — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/oedsc/invmaterialtxns-17652.html

## Description
INV_MATERIAL_TXNS stores a record of every material transaction or cost update performed in Inventory. Records are inserted into this table either through the transaction processor or by the standard cost update program. The columns TRANSACTION_TYPE_ID, TRANSACTION_ACTION_ID, TRANSACTION_SOURCE_TYPE_ID, TRANSACTION_SOURCE_ID, and TRANSACTION_SOURCE_NAME describe what the transaction is and against what entity it was performed. If the item is under lot control, the lot records are stored in INV_TRANSACTION_LOT_NUMBERS, joined by the column TRANSACTION_ID. If the item is under serial control, the serial records are stored in INV_UNIT_TRANSACTIONS, joined by the column TRANSACTION_ID. The item revision and locator control are stored in the columns REVISION and LOCATOR_ID respectively. Transfer transactions are represented as two single records in the table. They are related through the column TRANSFER_TRANSACTION_ID, which contains the TRANSACTION_ID of the other transaction in the transfer. (This table is the modern Fusion name for the legacy EBS MTL_MATERIAL_TRANSACTIONS table.)

## Primary Key
| Name | Columns |
| --- | --- |
| INV_MATERIAL_TXNS_PK | TRANSACTION_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| TRANSACTION_ID | NUMBER |  | 18 | Yes | Primary key of the inventory transaction. |
| INVENTORY_ITEM_ID | NUMBER |  | 18 | Yes | This identifies the inventory item. |
| ORGANIZATION_ID | NUMBER |  | 18 | Yes | This identifies the inventory organization. |
| REVISION | VARCHAR2 | 18 |  |  | Revision of item if under revision control. |
| SUBINVENTORY_CODE | VARCHAR2 | 10 |  |  | Transaction secondary inventory (subinventory). |
| LOCATOR_ID | NUMBER |  | 18 |  | This identifies the item locator. |
| TRANSACTION_TYPE_ID | NUMBER |  | 18 | Yes | Identifies the transaction type. |
| TRANSACTION_ACTION_ID | VARCHAR2 | 30 |  | Yes | Identifies the transaction action. |
| TRANSACTION_SOURCE_TYPE_ID | NUMBER |  | 18 | Yes | Transaction source type identifier. |
| TRANSACTION_SOURCE_ID | NUMBER |  | 18 |  | This identifies the transaction source record. |
| TRANSACTION_SOURCE_NAME | VARCHAR2 | 120 |  |  | Name of the transaction source. |
| TRANSACTION_QUANTITY | NUMBER |  |  | Yes | This is the transaction quantity in the user's preferred unit of measure. |
| TRANSACTION_UOM | VARCHAR2 | 3 |  | Yes | This is the user preferred unit of measure for this transaction. |
| PRIMARY_QUANTITY | NUMBER |  |  | Yes | Transaction quantity in terms of the primary UOM of the item. |
| TRANSACTION_DATE | DATE |  |  | Yes | This is the date when the transaction was processed. |
| ACCT_PERIOD_ID | NUMBER |  | 18 |  | This identifies an accounting period. |
| TRANSACTION_REFERENCE | VARCHAR2 | 240 |  |  | This code is the transaction reference. |
| REASON_ID | NUMBER |  | 18 |  | This identifies the transaction reason. |
| DISTRIBUTION_ACCOUNT_ID | NUMBER |  | 18 |  | Distribution account identifier. |
| COST_UPDATE_ID | NUMBER |  | 18 |  | This identifies the cost update. |
| COSTED_FLAG | VARCHAR2 | 1 |  |  | Costed flag to mark if the transaction is costed or not. |
| ACTUAL_COST | NUMBER |  |  |  | This column is the actual cost. |
| TRANSACTION_COST | NUMBER |  |  |  | The cost entered by the user during a transaction. |
| PRIOR_COST | NUMBER |  |  |  | Item cost before the transaction. |
| NEW_COST | NUMBER |  |  |  | Item cost after the transaction processing. |
| CURRENCY_CODE | VARCHAR2 | 10 |  |  | This indicates the currency to use. |
| TRANSFER_TRANSACTION_ID | NUMBER |  | 18 |  | Transaction ID of the opposing transfer transaction. |
| RCV_TRANSACTION_ID | NUMBER |  | 18 |  | Receiving transaction cross reference. |
| TRANSFER_ORGANIZATION_ID | NUMBER |  | 18 |  | Transfer opposing organization ID. |
| TRANSFER_SUBINVENTORY | VARCHAR2 | 10 |  |  | Transfer transaction opposing subinventory. |
| TRANSFER_LOCATOR_ID | NUMBER |  | 18 |  | Transfer transaction opposing locator ID. |
| SHIPMENT_NUMBER | VARCHAR2 | 30 |  |  | This is the intransit shipment number. |
| TRANSFER_COST | NUMBER |  |  |  | Transfer cost specified for inter-org transfers. |
| SECONDARY_UOM_CODE | VARCHAR2 | 3 |  |  | Secondary unit of measure that may have been used to do the material transaction. |
| SECONDARY_TRANSACTION_QUANTITY | NUMBER |  |  |  | This is the secondary transaction quantity. |
| SHIP_TO_LOCATION_ID | NUMBER |  | 18 |  | This identifies the ship-to location. |
| TRANSACTION_MODE | NUMBER |  | 18 |  | This code indicates the processing mode: 1=online; 2=immediate concurrent; 3=batch. |
| MATERIAL_ACCOUNT | NUMBER |  | 18 |  | This specifies the material account. |
| MATERIAL_OVERHEAD_ACCOUNT | NUMBER |  | 18 |  | Specifies the material overhead account. |
| RESOURCE_ACCOUNT | NUMBER |  | 18 |  | This specifies the resource account. |
| OUTSIDE_PROCESSING_ACCOUNT | NUMBER |  | 18 |  | Specifies the account to be charged for outside processing. |
| OVERHEAD_ACCOUNT | NUMBER |  | 18 |  | This specifies the overhead account. |
| COST_GROUP_ID | NUMBER |  | 18 |  | This identifies the cost group. |
| PROJECT_ID | NUMBER |  | 18 |  | Identifier of the project used to stripe Inventory transactions. |
| TASK_ID | NUMBER |  | 18 |  | Identifier of the task used to stripe Inventory transactions. |
| LPN_ID | NUMBER |  | 18 |  | License plate number identifier - used by WMS only. |
| RESERVATION_ID | NUMBER |  | 18 |  | This identifies the reservation. |
| PICKING_LINE_ID | NUMBER |  | 18 |  | This identifies the picking line. |
| MOVE_ORDER_LINE_ID | NUMBER |  | 18 |  | The move order line that this transaction line is tied to. |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |

Note: this table has approximately 280 columns in Oracle's documentation. The 50 columns above (transaction identity, item/org/location context, quantities and UOM, cost fields, cross-references to receiving/transfer/project, and audit columns) were retained as the most broadly useful for querying transaction history. Roughly 230 columns were omitted, covering: the full descriptive flexfield segment set (ATTRIBUTE1–15) and the Standardized Project Cost Collection Widget DFF segments (PJC_* / PJC_RESERVED_ATTRIBUTE* / PJC_USER_DEF_ATTRIBUTE*); WMS-only fields (pick/put-away strategy and rule IDs, cartonization, LPN transfer cross-references); trading-partner-type classification columns (ORGANIZATION_TYPE, OWNING_TP_TYPE, PLANNING_TP_TYPE and their transfer/XFR variants); overcompletion and average-cost-update variance fields; and other technical/audit or obsolete columns.
