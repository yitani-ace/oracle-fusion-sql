# INV_RESERVATIONS

**Module:** Inventory Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** INV
**Source:** Oracle Fusion Cloud SCM 25D — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/oedsc/invreservations-11599.html

## Description
This table stores reservation information. Each record is a reservation that ties an item/organization combination with a demand source and a supply source. Demand source information comprises demand source type (Sales Order, Account, Account Alias, Inventory), demand source header, demand source line and demand source name. Supply source information comprises supply source type (Inventory, WIP jobs), supply source header, supply source line, supply source name and inventory controls (revision, lot, subinventory, locator).

Each row is the concrete reservation record itself — a specific quantity of a specific item, at a specific revision/lot/subinventory/locator, held against one demand source line (e.g. one sales order line). `LOT_NUMBER` here is only a reference value identifying which lot is reserved; it is not the lot's master record — for lot-level attributes (expiration date, grade, status, and so on) join `LOT_NUMBER`/`INVENTORY_ITEM_ID`/`ORGANIZATION_ID` back to `INV_LOT_NUMBERS` (documented elsewhere in this reference). Likewise, the demand source columns on this table (`DEMAND_SOURCE_TYPE_ID`, `DEMAND_SOURCE_HEADER_ID`, `DEMAND_SOURCE_LINE_ID`, `DEMAND_SOURCE_NAME`) are raw identifiers, not a human-readable order — the companion view `INV_RESERVATIONS_DEMAND_V` (documented elsewhere in this reference) resolves those identifiers into the actual order number, order line, and customer for a reservation. `RESERVATION_ID` on this table is also referenced back from `INV_MATERIAL_TXNS_TEMP.RESERVATION_ID` (and, once committed, `INV_MATERIAL_TXNS.RESERVATION_ID`) when a material transaction relieves (consumes) a reservation.

## Primary Key
| Name | Columns |
| --- | --- |
| INV_RESERVATIONS_PK | RESERVATION_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| RESERVATION_ID | NUMBER |  | 18 | Yes | This identifies the reservation. |
| ORGANIZATION_ID | NUMBER |  | 18 | Yes | Identifier of organization in which reservation is made. |
| INVENTORY_ITEM_ID | NUMBER |  | 18 | Yes | This identifies the reserved inventory item. |
| DEMAND_SOURCE_TYPE_ID | NUMBER |  | 18 | Yes | Indicates demand source for which reservation is made. |
| DEMAND_SOURCE_NAME | VARCHAR2 | 30 |  |  | Identifier for inventory or user defined demand. |
| DEMAND_SOURCE_HEADER_ID | NUMBER |  | 18 |  | Header identifier for source of demand. For Sales Order: OE_ORDER_HEADERS.HEADER_ID. For Account: GL_CODE_COMBINATIONS.CODE_COMBINATION_ID. For Account Alias: INV_GENERIC_DISPOSITIONS.DISPOSITION_ID. |
| DEMAND_SOURCE_LINE_ID | NUMBER |  | 18 |  | Line ID for demand source. For Sales Order: OE_ORDER_LINES.LINE_ID. |
| SOURCE_LINE_NUMBER | VARCHAR2 | 150 |  |  | When demand source is not within the same pillar (e.g. DOO) then this column stores the demand source line number. |
| SALES_ORDER_LINE_NUMBER | VARCHAR2 | 150 |  |  | Identifies the line number for a sales order. |
| SOURCE_FULFILLMENT_LINE_ID | NUMBER |  | 18 |  | Points to source_fulfillment_line_id (e.g. DOO fulfillment line id). |
| SOURCE_SHIPMENT_NUMBER | VARCHAR2 | 150 |  |  | Points to source_fulfillment_line_number (e.g. DOO fulfillment line number). |
| SALES_ORDER_SHIPMENT_NUMBER | VARCHAR2 | 150 |  |  | Identifies the shipment number for a sales order. |
| DEMAND_SOURCE_DELIVERY | NUMBER |  | 18 |  | Delivery identifier for demand sources having one. |
| SHIP_TO_PARTY_ID | NUMBER |  | 18 |  | Lines of an order could be shipped to multiple places. |
| PRIMARY_UOM_CODE | VARCHAR2 | 3 |  |  | Primary unit of measure of reserved item. |
| RESERVATION_UOM_CODE | VARCHAR2 | 3 |  |  | Unit of measure in which reservation is made. |
| RESERVATION_QUANTITY | NUMBER |  |  | Yes | Quantity reserved in RESERVATION_UOM_CODE. |
| PRIMARY_RESERVATION_QUANTITY | NUMBER |  |  | Yes | Quantity reserved in PRIMARY_UOM_CODE. |
| SECONDARY_RESERVATION_QUANTITY | NUMBER |  |  |  | Reservation quantity recorded in the secondary unit of measure. |
| SECONDARY_UOM_CODE | VARCHAR2 | 3 |  |  | Item's secondary unit of measure code. |
| SUPPLY_SOURCE_TYPE_ID | NUMBER |  | 18 | Yes | Indicates supply source of reservation. |
| SUPPLY_SOURCE_HEADER_ID | NUMBER |  | 18 |  | Header identifier of supply source. |
| SUPPLY_SOURCE_LINE_ID | NUMBER |  | 18 |  | Indicates line identifier of supply source. |
| SUPPLY_SOURCE_LINE_DETAIL | NUMBER |  | 18 |  | Indicates line detail identifier of supply source. |
| SUPPLY_SOURCE_NAME | VARCHAR2 | 30 |  |  | Indicates name of supply source. |
| REVISION | VARCHAR2 | 18 |  |  | Revision of revision controlled reserved item. |
| SUBINVENTORY_CODE | VARCHAR2 | 10 |  |  | Subinventory in which reserved item resides. |
| LOCATOR_ID | NUMBER |  | 18 |  | Locator in which reserved item resides. |
| LOT_NUMBER | VARCHAR2 | 80 |  |  | Lot number of lot controlled reserved item. |
| LPN_ID | NUMBER |  | 18 |  | LPN in which reserved item resides. This is used in WMS. |
| CONTAINER_LPN_ID | NUMBER |  | 18 |  | Indicates LPN of the empty container reserved - used by WMS only. |
| REQUIREMENT_DATE | DATE |  |  |  | This is the reservation requirement date. |
| SUPPLY_RECEIPT_DATE | DATE |  |  |  | Indicates when the supply is expected. |
| DEMAND_SHIP_DATE | DATE |  |  |  | Indicates when the demand will be met. |
| SHIP_READY_FLAG | NUMBER |  | 18 |  | Indicates that reserved quantity is ready to be shipped. |
| STAGED_FLAG | VARCHAR2 | 1 |  |  | Indicates if the reservation is in staged area. |
| DETAILED_QUANTITY | NUMBER |  |  |  | If high level reservation, quantity detailed. |
| SECONDARY_DETAILED_QUANTITY | NUMBER |  |  |  | Detailed quantity recorded in the secondary unit of measure. |
| SERIAL_RESERVATION_QUANTITY | NUMBER |  |  |  | Indicates the number of serial reserved against the reservation record. |
| BACK_TO_BACK_FLAG | VARCHAR2 | 1 |  |  | Indicates whether a transfer order is a back-to-back transfer order. |
| ORDER_INTERFACE_STATUS | VARCHAR2 | 1 |  |  | Indicates whether the reservation is for unreleased SO/TO or interfaced SO/TO. Y/Null - interfaced to Inventory or Shipping; N - not interfaced. |
| CROSSDOCK_FLAG | VARCHAR2 | 1 |  |  | Indicates whether the reservation is crossdocked or not. |
| CROSSDOCK_CRITERIA_ID | NUMBER |  | 18 |  | Indicates the crossdock rule that flagged the reservation. |
| EXCEPTION_CODE | VARCHAR2 | 150 |  |  | Holds the exception code for crossdocked reservations. |
| DEMAND_SOURCE_LINE_DETAIL | NUMBER |  | 18 |  | Holds the demand's line detail information. |
| PROJECT_ID | NUMBER |  | 18 |  | Identifier of the project used to stripe Inventory transactions. |
| TASK_ID | NUMBER |  | 18 |  | Identifier of the task used to stripe Inventory transactions. |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. The number is compared at the start and end of a transaction to detect whether another session has updated the row since it was queried. |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 |  |  | Who column: indicates the session login associated to the user who last updated the row. |
| REQUEST_ID | NUMBER |  | 18 |  | Enterprise Service Scheduler: indicates the request ID of the job that created or last updated the row. |

Note: this table has approximately 120 columns in Oracle's documentation. The 52 columns above (reservation identity, demand-source identity/quantities, supply-source identity, item/inventory-control detail, dates, WMS/crossdock flags, striping, and audit columns) were retained as the most broadly useful for querying reservations. The remaining columns were omitted, covering: the standard descriptive flexfield segment set (`ATTRIBUTE_CATEGORY`, `ATTRIBUTE1`-`ATTRIBUTE20`, `ATTRIBUTE_NUMBER1`-`ATTRIBUTE_NUMBER10`, `ATTRIBUTE_DATE1`-`ATTRIBUTE_DATE5`, `ATTRIBUTE_TIMESTAMP1`-`ATTRIBUTE_TIMESTAMP5`); the `ORIG_SUPPLY_SOURCE_*` and `ORIG_DEMAND_SOURCE_*` columns that preserve the reservation's original source before a supply/demand reassignment; Enterprise Service Scheduler job columns (`JOB_DEFINITION_NAME`, `JOB_DEFINITION_PACKAGE`); Inventory striping fields `INV_STRIPING_CATEGORY`, `COUNTRY_OF_ORIGIN_CODE`, `INV_RESERVED_ATTRIBUTE1`-`2`, and `INV_USER_DEF_ATTRIBUTE1`-`10`; and the internal synchronization column `N_COLUMN1`.
