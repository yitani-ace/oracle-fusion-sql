# INV_TRANSFER_ORDER_LINES

**Module:** Inventory Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** INV
**Source:** Oracle Fusion Cloud SCM 25C — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25c/oedsc/invtransferorderlines-23822.html

## Description
A transfer order serves as the orchestration document representing demand and supply for an internal material transfer. Automated or manual transfer requests of materials within and between two organizations within the same instance are supported via transfer orders. Transfer order objects have header, line, and distribution levels; INV_TRANSFER_ORDER_LINES is the Transfer Order lines table, one row per line, joining back to `INV_TRANSFER_ORDER_HEADERS.HEADER_ID`.

Each line carries the source organization/subinventory/locator the material ships from (`SOURCE_ORGANIZATION_ID`, `SOURCE_SUBINVENTORY_CODE`, `SOURCE_LOCATOR_ID`) and the destination organization/subinventory/locator it is received into (`DESTINATION_ORGANIZATION_ID`, `DESTINATION_SUBINVENTORY_CODE`, `DESTINATION_LOCATOR_ID`), plus a `DESTINATION_TYPE_LOOKUP` of Inventory or Expense. `STATUS_LOOKUP` (Open/Closed/Cancelled) and `INTERFACE_STATUS_LOOKUP` (Awaiting Interface to DOO, Error, Awaiting Interface to Shipping, Interfaced to DOO, Interfaced to Shipping) track the line's fulfillment lifecycle. Quantity tracking distinguishes what was requested versus shipped/received/delivered (`REQUESTED_QTY`, `SHIPPED_QTY`, `RECEIVED_QTY`, `DELIVERED_QTY`, with secondary-UOM equivalents), and `BACK_TO_BACK_FLAG` marks lines created to directly fulfill a sales order (drop-ship/back-to-back transfer). `SOURCE_HEADER_ID`/`SOURCE_LINE_ID` reference back to the upstream supply document (e.g. the requisition or planning recommendation) that generated the transfer order line, distinct from `ORIGINAL_HEADER_ID`/`ORIGINAL_LINE_ID` which reference the original transfer order being returned against for Return-type transfer orders.

## Primary Key
| Name | Columns |
| --- | --- |
| INV_TRANSFER_ORDER_LINES_PK | LINE_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| LINE_ID | NUMBER | | 18 | Yes | Transfer Order Line Unique Identifier. |
| HEADER_ID | NUMBER | | 18 | Yes | Reference to Transfer Order Header Unique Identifier. |
| LINE_NUMBER | NUMBER | | 9 | Yes | Transfer order line number. |
| DISPLAY_LINE_NUMBER | VARCHAR2 | 100 | | | Display Line Number Unique Identifier. |
| PARENT_LINE_ID | NUMBER | | 18 | | Used in transfer order line hierarchies (models) to identify the immediate parent transfer order line. |
| ROOT_PARENT_LINE_ID | NUMBER | | 18 | | Used in transfer order line hierarchies (models) to identify the highest transfer order line in the hierarchy. |
| INVENTORY_ITEM_ID | NUMBER | | 18 | Yes | Identifies the inventory item. |
| ITEM_REVISION | VARCHAR2 | 18 | | | Item revision (references EGP_ITEM_REVISIONS_VL.REVISION). |
| ITEM_SUB_TYPE_CODE | VARCHAR2 | 30 | | | Item characteristic detail (like KIT, INCLUDED). |
| SOURCE_TYPE_LOOKUP | VARCHAR2 | 30 | | Yes | Source from where this order was requested (e.g. SSP/Planning/Return/Min-Max). |
| SOURCE_ORGANIZATION_ID | NUMBER | | 18 | Yes | Reference to the unique identifier for the source organization. |
| SOURCE_SUBINVENTORY_CODE | VARCHAR2 | 10 | | | Source organization subinventory name. |
| SOURCE_LOCATOR_ID | NUMBER | | 18 | | Inventory locator corresponding to the source subinventory. |
| DESTINATION_ORGANIZATION_ID | NUMBER | | 18 | Yes | Reference to the unique identifier for the destination organization. |
| DESTINATION_SUBINVENTORY_CODE | VARCHAR2 | 10 | | | Destination organization subinventory name. |
| DESTINATION_LOCATOR_ID | NUMBER | | 18 | | Inventory locator corresponding to the destination subinventory. |
| DESTINATION_TYPE_LOOKUP | VARCHAR2 | 30 | | Yes | Destination type (Inventory or Expense). |
| DESTINATION_LOCATION_ID | NUMBER | | 18 | | Destination location (from HR_LOCATIONS). |
| MATERIAL_RETURN_REQUIRED | VARCHAR2 | 1 | | | Indicates whether physical shipping is required for a return TO. |
| STATUS_LOOKUP | VARCHAR2 | 30 | | Yes | Line status: OPEN/CLOSED/CANCELLED. |
| INTERFACE_STATUS_LOOKUP | VARCHAR2 | 30 | | | Meanings: Awaiting Interface to DOO, Error, Awaiting Interface to Shipping, Interfaced to DOO, Interfaced to Shipping. |
| NEED_BY_DATE | DATE | | | Yes | Date this transfer order line is requested for arrival. |
| SCHEDULED_ARRIVAL_DATE | DATE | | | | Date this transfer order is scheduled to arrive. |
| SCHEDULED_SHIP_DATE | DATE | | | | Date this transfer order is scheduled to ship. |
| QTY_UOM_CODE | VARCHAR2 | 3 | | Yes | Unit of measure code of the line quantity. |
| REQUESTED_QTY | NUMBER | | | Yes | Quantity requested. |
| SHIPPED_QTY | NUMBER | | | | Quantity shipped. |
| RECEIVED_QTY | NUMBER | | | | Quantity received. |
| DELIVERED_QTY | NUMBER | | | | Delivered quantity (quantity putaway in Inventory after receipt). |
| SECONDARY_QTY_UOM_CODE | VARCHAR2 | 3 | | | Secondary unit of measure of line quantity. |
| SECONDARY_REQUESTED_QTY | NUMBER | | | | Quantity requested in secondary unit of measure. |
| UNIT_PRICE | NUMBER | | | | Price per unit of item requested. |
| CURRENCY_CODE | VARCHAR2 | 15 | | | Currency code (requesting org's default currency). |
| FREIGHT_CARRIER_ID | NUMBER | | 18 | | Reference to unique identification for carrier used on this line. |
| MODE_OF_TRANSPORT_LOOKUP | VARCHAR2 | 30 | | | Mode of Transport for Ship Method. |
| SERVICE_LEVEL_LOOKUP | VARCHAR2 | 30 | | | Service level for the shipping method. |
| SHIPMENT_PRIORITY_LOOKUP | VARCHAR2 | 30 | | | Shipment priority. |
| ORIGINAL_HEADER_ID | NUMBER | | 18 | | Reference to unique identifier for the original Transfer Order Number (for Return type TO). |
| ORIGINAL_LINE_ID | NUMBER | | 18 | | Reference to unique identifier for the original Transfer Order Line (for Return type TO). |
| REQ_BU_ID | NUMBER | | 18 | | Business Unit for requesting organization. |
| REQUISITION_ID | NUMBER | | 18 | | Reference to unique identifier of requisition number from which this Transfer Order was created. |
| REQUISITION_LINE_ID | NUMBER | | 18 | | Reference to unique identifier of the requisition line number from which this Transfer Order line was created. |
| REQUESTER_ID | NUMBER | | 18 | | Reference to unique identifier of the requestor. |
| PLANNER_ID | NUMBER | | 18 | | Reference to unique identifier of the planner. |
| INTERFACE_ERR_MSG_CODE | VARCHAR2 | 30 | | | Message code from FND_MESSAGES indicating the interface error. |
| INTERFACE_ERR_MSG_TEXT | VARCHAR2 | 2000 | | | Message text from FND_MESSAGES for the interface error. |
| CHANGE_STATUS_LOOKUP | VARCHAR2 | 30 | | | Indicates whether there are changes on line for both approval required and non-approval required columns. |
| COMMENTS | VARCHAR2 | 240 | | | User comments such as reason for "RETURN" type of transfer order. |
| SOURCE_HEADER_ID | NUMBER | | 18 | Yes | Reference back to supply header id. |
| SOURCE_LINE_ID | NUMBER | | 18 | Yes | Reference back to supply line id. |
| BACK_TO_BACK_FLAG | VARCHAR2 | 1 | | Yes | Indicates whether a transfer order is a back-to-back transfer order. |
| RETURN_TYPE_LOOKUP | VARCHAR2 | 30 | | | Value indicating whether the return transfer order is an expense or non-quantity tracked return type. |
| COST_INTERFACED_FLAG | VARCHAR2 | 1 | | | Indicates if this record has been interfaced to costing. |
| KANBAN_CARD_ID | NUMBER | | 18 | | Identifies the kanban card. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated, and compared at the start and end of a transaction to detect whether another session has updated the row since it was queried. |

### Related foreign keys (for join reference)
| Foreign Table | Foreign Key Column |
| --- | --- |
| INV_TRANSFER_ORDER_HEADERS | HEADER_ID |

Note: this table has approximately 200 columns in Oracle's actual documentation. The ~58 columns above (identifiers, source/destination org/subinventory/locator, status/interface lookups, quantities, dates, pricing, carrier/shipping, requisition/planner references, and who columns) were retained for brevity. Roughly 140 columns were omitted, covering: the descriptive flexfield segment sets (`ATTRIBUTE_CHAR1`-`ATTRIBUTE_CHAR20`, `ATTRIBUTE_NUMBER1`-`ATTRIBUTE_NUMBER10`, `ATTRIBUTE_DATE1`-`ATTRIBUTE_DATE5`, `ATTRIBUTE_TIMESTAMP1`-`ATTRIBUTE_TIMESTAMP5`, `ATTRIBUTE_CATEGORY`); the full `BUY_*`/`SELL_*` tax-determinant column sets (default tax country, first/third-party tax registration, fiscal classification, product category/type, assessable value, tax classification code) used by Oracle Fusion Tax at transfer-pricing time; the parallel `PROPOSED_*` shadow columns used to stage pending changes (dates, quantities, carrier, mode of transport, service level, shipment priority, and proposed versions of every `BUY_*`/`SELL_*` tax column) before they are applied via change management; and narrower attributes such as `QUANTITY_PER_MODEL`, `PICK_COMPONENTS_FLAG`, `SHIPPABLE_FLAG`, `PARENT_ITEM_ID`, `MAX_COMP_SHIPPED_QTY`, `FIRM_FLAG`, `ALLOW_ITEM_SUBSTITUTION_FLAG`/`ITEM_SUBSTITUTED_FLAG`, `NOTE_TO_RECEIVER`/`NOTE_TO_SUPPLIER`, and the included/non-included recoverable/non-recoverable tax amount columns.
