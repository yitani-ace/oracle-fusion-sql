# DOO_FULFILL_LINES_ALL

**Module:** Order Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** DOO
**Source:** Oracle Fusion Cloud SCM 26B — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/oedsc/doofulfilllinesall-30987.html

## Description
This table contains information on the fulfillment line for a DOO (Distributed Order Orchestration) sales order — the record that tracks shipping, invoicing, and reservation for a specific quantity split of an order line.

## Primary Key
| Name | Columns |
| --- | --- |
| DOO_FULFILL_LINES_ALL_PK | FULFILL_LINE_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| FULFILL_LINE_ID | NUMBER |  | 18 | Yes | Unique Identifier for a fulfillment line |
| HEADER_ID | NUMBER |  | 18 | Yes | Reference to the unique identifier for the orchestration order |
| LINE_ID | NUMBER |  | 18 | Yes | Reference to the unique identifier for the orchestration order line |
| FULFILL_LINE_NUMBER | NUMBER |  | 9 | Yes | Numerical value associated to fulfillment line; defaults to 1 and increments as fulfillment lines split. |
| STATUS_CODE | VARCHAR2 | 30 |  | Yes | Current fulfillment status of the fulfillment line. |
| OPEN_FLAG | VARCHAR2 | 1 |  | Yes | Indicates that the status of a fulfillment line that is not closed or canceled. |
| CANCELED_FLAG | VARCHAR2 | 1 |  |  | Indicates that the fulfillment line is canceled. |
| ON_HOLD | VARCHAR2 | 1 |  |  | Indicates fulfillment lines are not accepting further processing. |
| INVENTORY_ITEM_ID | NUMBER |  | 18 | Yes | Reference to the unique identifier for the inventory item |
| ITEM_TYPE_CODE | VARCHAR2 | 30 |  | Yes | Indicates a grouping of all items of a particular type that share the same set of item attributes. |
| ORDERED_QTY | NUMBER |  |  | Yes | The quantity of a good or service ordered |
| ORDERED_UOM | VARCHAR2 | 3 |  | Yes | Unit of Measure for the quantity ordered |
| CANCELED_QTY | NUMBER |  |  |  | Canceled quantity. |
| FULFILLED_QTY | NUMBER |  |  |  | Quantity fulfilled for the fulfillment line. |
| SHIPPED_QTY | NUMBER |  |  |  | Quantity of product on a fulfillment line that is shipped. |
| SHIPPED_UOM | VARCHAR2 | 3 |  |  | Unit of Measure for the quantity shipped |
| RESERVED_QTY | NUMBER |  |  |  | Quantity of an item set aside in a warehouse specifically to fulfill demand from this fulfillment line. |
| RESERVATION_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the reservation. |
| RMA_DELIVERED_QTY | NUMBER |  |  |  | Quantity delivered against the receipt line. |
| PURCHASING_UOM | VARCHAR2 | 3 |  |  | UOM Code in which the Procurement system placed the Purchase Order with the supplier |
| RESERVABLE_FLAG | VARCHAR2 | 1 |  |  | Indicates that an item on the fulfillment line can be reserved. |
| SHIPPABLE_FLAG | VARCHAR2 | 1 |  |  | Indicates whether a line can be shipped to a customer. |
| INVOICEABLE_ITEM_FLAG | VARCHAR2 | 1 |  |  | Fulfillment line has an item that's enabled for billing/invoicing. |
| INVOICE_ENABLED_FLAG | VARCHAR2 | 1 |  |  | Indicator implying the line/item qualifies for billing |
| INVOICE_INTERFACED_FLAG | VARCHAR2 | 1 |  |  | Indicator implying line has been sent to Billing system |
| INVOICE_INTERFACE_STATUS | VARCHAR2 | 30 |  |  | Status indicating whether order management interfaced the order line to receivables. |
| RETURNABLE_FLAG | VARCHAR2 | 1 |  |  | Indicates that the item can be returned to the supplier. |
| BILL_TO_CONTACT_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the bill-to customer contact |
| BILL_TO_CUSTOMER_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the bill-to customer |
| BILL_TO_SITE_USE_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the bill-to customer location |
| SHIP_TO_CONTACT_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the ship-to customer contact |
| SHIP_TO_CUSTOMER_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the ship-to customer |
| SHIP_TO_SITE_USE_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the ship-to customer location |
| SHIP_TO_PARTY_ID | NUMBER |  | 18 |  | Reference to the unique identifier for ship-to Party. |
| SHIP_TO_PARTY_SITE_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the ship-to Party Site. |
| SOURCE_ORG_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the organization of the source order. |
| ORG_ID | NUMBER |  | 18 | Yes | Indicates the identifier of the business unit associated to the row. |
| FULFILL_ORG_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the fulfillment organization |
| INVENTORY_ORGANIZATION_ID | NUMBER |  | 18 | Yes | Reference to the unique identifier for the inventory organization |
| REQUEST_ARRIVAL_DATE | DATE |  |  |  | The original date the customer requested the item arrive on. |
| REQUEST_SHIP_DATE | DATE |  |  |  | The original date the customer requested the item ship on. |
| SCHEDULE_ARRIVAL_DATE | DATE |  |  |  | The current date the shipment is planned to arrive on. |
| SCHEDULE_SHIP_DATE | DATE |  |  |  | The current date the shipment is planned to ship on. |
| PROMISE_ARRIVAL_DATE | DATE |  |  |  | The date that was promised to the customer that the item would arrive. |
| PROMISE_SHIP_DATE | DATE |  |  |  | The date that was promised to the customer that the item would ship. |
| ACTUAL_SHIP_DATE | DATE |  |  |  | The date the shipment was actually sent. |
| FULFILLMENT_DATE | DATE |  |  |  | Date when the fulfillment line is fulfilled (goods shipped, hardware installed, etc). |
| ACTUAL_COMPLETION_DATE | DATE |  |  |  | The date when the fulfillment line is processed completely. |
| CUSTOMER_PO_NUMBER | VARCHAR2 | 50 |  |  | A commercial document requesting a seller supply a product or service in return for payment. |
| CUSTOMER_PO_LINE_NUMBER | VARCHAR2 | 50 |  |  | An identifier of the line record on a purchase order transaction. |
| DEMAND_CLASS_CODE | VARCHAR2 | 30 |  |  | Demand class used by the promise engine to consume target allocation amounts. |
| EXTENDED_AMOUNT | NUMBER |  |  |  | Monetary amount for the fulfill line quantity. |
| UNIT_LIST_PRICE | NUMBER |  |  |  | The base selling price before applying discounts. |
| UNIT_SELLING_PRICE | NUMBER |  |  |  | The price per unit that a buyer paid for an item. |
| FOB_POINT_CODE | VARCHAR2 | 30 |  |  | Code that indicates freight on board |
| FREIGHT_TERMS_CODE | VARCHAR2 | 30 |  |  | Freight Terms, specifying the responsibility for Freight charges |
| CARRIER_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the carrier. |
| SHIP_MODE_OF_TRANSPORT | VARCHAR2 | 30 |  |  | Type of transportation used to ship the product. |
| SHIP_CLASS_OF_SERVICE | VARCHAR2 | 30 |  |  | Priority of transportation that affects how quickly goods are transported. |
| SHIPMENT_PRIORITY_CODE | VARCHAR2 | 30 |  |  | Indicates the priority of the fulfillment lines to be shipped. |
| SHIP_SET_NAME | VARCHAR2 | 50 |  |  | Group of order lines needing to ship together with the same scheduled ship date. |
| PARTIAL_SHIP_ALLOWED_FLAG | VARCHAR2 | 1 |  |  | Indicates items can ship in multiple shipments rather than one. |
| SUBSTITUTE_ALLOWED_FLAG | VARCHAR2 | 1 |  |  | Indicates items on the fulfillment line can be substituted (shortage, goodwill gesture, etc). |
| SUBSTITUTE_REASON_CODE | VARCHAR2 | 30 |  |  | Describes why an item was substituted on a fulfillment line. |
| INVOICING_RULE_ID | NUMBER |  | 18 |  | Invoicing rule used by Billing for generating the invoice |
| ACCOUNTING_RULE_ID | NUMBER |  | 18 |  | Accounting rule determining the revenue recognition schedule for the invoice line. |
| PAYMENT_TERM_ID | NUMBER |  | 18 |  | Payment terms used by billing during invoice generation |
| LINE_TYPE_CODE | VARCHAR2 | 30 |  |  | Defines the system behavior for the order line transaction. |
| CATEGORY_CODE | VARCHAR2 | 30 |  | Yes | A code used to group and process journal entries with similar characteristics. |
| ITEM_TYPE_CODE | VARCHAR2 | 30 |  | Yes | (see above) |
| ITEM_SUB_TYPE_CODE | VARCHAR2 | 30 |  |  | More specific sub-group for ITEM_TYPE_CODE (ATO, PTOSMC, PTONONSMC). |
| ORIGINAL_INVENTORY_ITEM_ID | NUMBER |  | 18 |  | Reference to the original inventory item populated on the fulfillment line from decomposition. |
| CONFIG_ITEM_REFERENCE | VARCHAR2 | 1200 |  |  | Configuration finished-good reference. |
| CONFIG_INVENTORY_ITEM_ID | NUMBER |  | 18 |  | Inventory item of shippable ATO configuration |
| CONFIG_HEADER_ID | NUMBER |  | 18 |  | Header ID of the configuration. |
| PARENT_FULFILL_LINE_ID | NUMBER |  | 18 |  | Used in fulfillment line hierarchies (models) to identify the immediate parent fulfillment line. |
| ROOT_PARENT_FULFILL_LINE_ID | NUMBER |  | 18 |  | Used in fulfillment line hierarchies (models) to identify the highest fulfillment line in the hierarchy. |
| SPLIT_FROM_FLINE_ID | NUMBER |  | 18 |  | Reference to the original fulfillment line if a split occurred. |
| REFERENCE_FLINE_ID | NUMBER |  | 18 |  | Associates a change order's fulfillment line ID with the original order's fulfillment line ID. |
| FULFILLMENT_SPLIT_REF_ID | NUMBER |  | 18 |  | Reference to the source fulfillment line's unique identifier in the case of a split. |
| ORIG_SYS_DOCUMENT_REF | VARCHAR2 | 50 |  |  | Original document reference for the orchestration order in external system |
| ORIG_SYS_DOCUMENT_LINE_REF | VARCHAR2 | 50 |  |  | Original document reference for the fulfillment line in external system |
| SOURCE_LINE_ID | VARCHAR2 | 50 |  | Yes | Reference to the unique identifier for the original source order line |
| SOURCE_LINE_NUMBER | VARCHAR2 | 100 |  | Yes | Number of the originating sales order line. |
| SOURCE_ORDER_ID | VARCHAR2 | 50 |  | Yes | Reference to the unique identifier for the original source order |
| SOURCE_ORDER_NUMBER | VARCHAR2 | 50 |  | Yes | Number of the originating sales order. |
| SOURCE_ORDER_SYSTEM | VARCHAR2 | 30 |  | Yes | Reference to the order capture system that the source order came from. |
| SOURCE_SCHEDULE_ID | VARCHAR2 | 50 |  | Yes | Reference to the unique identifier for the schedule line from the source order. |
| SOURCE_SCHEDULE_NUMBER | VARCHAR2 | 50 |  | Yes | Originating sales order schedule number. |
| SOURCE_REVISION_NUMBER | NUMBER |  | 18 | Yes | Revision number of the source order from order capture. |
| SUPPLIER_ID | NUMBER |  | 18 |  | Supplier on whom a drop-ship Purchase Order is created. |
| SUPPLIER_SITE_ID | NUMBER |  | 18 |  | Supplier Site on whom a drop-ship Purchase Order is created. |
| BUYER_ID | NUMBER |  | 18 |  | Buyer information for a schedule; references the Buyer public view published by the Purchase Order product. |
| PO_STATUS_CODE | VARCHAR2 | 30 |  |  | Purchase Order line status. |
| FULFILLMENT_MODE | VARCHAR2 | 30 |  |  | Captures the mode: Regular, Dropship, Back to Back. |
| REQUISITION_INVENTORY_ORG_ID | NUMBER |  | 18 |  | Maps to Organization ID per Fusion Enterprise structure. |
| REQUISITION_BU_ID | NUMBER |  | 18 |  | Maps to BU ID per Fusion Enterprise structure. |
| SUPPLY_STATUS_CODE | VARCHAR2 | 30 |  |  | Status of the supply for the fulfillment line. |
| DESTINATION_LOCATION_ID | NUMBER |  | 18 |  | Destination location to which the product is shipped |
| DESTINATION_ORG_ID | NUMBER |  | 18 |  | Destination org to which the product is shipped |
| SUBINVENTORY | VARCHAR2 | 10 |  |  | Identifies the Physical or logical location of the item. |
| TRADE_COMPLIANCE_RESULT_CODE | VARCHAR2 | 30 |  |  | Roll-up result of the trade compliance screening across all applicable compliance types |
| TRADE_COMPLIANCE_DATE | TIMESTAMP |  |  |  | Date on which the line was last screened for trade compliance |
| PROCESS_INSTANCE_ID | NUMBER |  | 18 |  | Identifier of the orchestration process instance attached to the fulfill line. |
| PROCESS_ID | NUMBER |  | 18 |  | Unique identifier of the orchestration process assigned. |
| PROCESS_NUMBER | VARCHAR2 | 50 |  |  | Process number used for display in the runtime UI |
| FULFILLMENT_GROUP_ID | NUMBER |  | 18 |  | Unique identifier of the fulfillment group; lines in the same ship set or model share this group. |
| BATCH_ID | NUMBER |  | 18 |  | Unique identifier of the batch used for importing the order. |
| CANCEL_REASON_CODE | VARCHAR2 | 30 |  |  | Reason for cancellation of line |
| RETURN_REASON_CODE | VARCHAR2 | 30 |  |  | Justification for a return of a specific product. |
| CREATED_IN_RELEASE | VARCHAR2 | 15 |  |  | Stores the release version when fulfill line was created. |
| MODIFIED_FLAG | VARCHAR2 | 1 |  |  | Indicates the row has been modified in the version currently submitted |
| DELTA_TYPE | NUMBER |  | 18 |  | Internal column used by change processing framework for tracking type of change. |
| OWNER_ID | NUMBER |  | 18 |  | DOO user who is responsible for the fulfillment line |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 |  |  | Who column: indicates the session login associated to the user who last updated the row. |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. |

Note: this table also carries roughly 100 additional columns not reproduced above for brevity — tax/fiscal classification columns (`TAX_CLASSIFICATION_CODE`, `PROD_FC_CATEG_ID`, etc.), subscription/coverage billing columns (`RATE_PLAN_ID`, `SERVICE_DURATION`, `ACTION_TYPE_CODE`), secondary-UOM columns, and several "_F" fusion-value shadow columns mirroring the base attribute (e.g. `SUPPLIER_ID_F`, `CARRIER_ID_F`). See the source URL for the complete list.
