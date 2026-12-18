# DOO_HEADERS_ALL

**Module:** Order Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** DOO
**Source:** Oracle Fusion Cloud SCM 26C — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26c/oedsc/dooheadersall-13399.html

## Description
This table contains header information for a Distributed Order Orchestration (DOO) sales order — the orchestration engine behind Oracle Fusion Order Management.

## Primary Key
| Name | Columns |
| --- | --- |
| DOO_HEADERS_ALL_PK | HEADER_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| HEADER_ID | NUMBER |  | 18 | Yes | Unique identifier of the orchestration order. |
| ORDER_NUMBER | VARCHAR2 | 50 |  | Yes | Representation of a sales order used in communication with fulfillment systems. |
| STATUS_CODE | VARCHAR2 | 30 |  | Yes | Status of the orchestration order |
| OPEN_FLAG | VARCHAR2 | 1 |  | Yes | Indicates that the status of an order that is not closed or canceled. |
| ON_HOLD | VARCHAR2 | 1 |  |  | Indicates an order is not accepting further processing. |
| CANCELED_FLAG | VARCHAR2 | 1 |  |  | Indicates that the order is canceled. |
| CANCEL_REASON_CODE | VARCHAR2 | 30 |  |  | Reason for cancellation of the order |
| SOURCE_ORDER_SYSTEM | VARCHAR2 | 50 |  | Yes | Reference to the order capture system that the source order came from. |
| SOURCE_ORDER_NUMBER | VARCHAR2 | 50 |  | Yes | Order Capture order number that is the origin of the contract line. |
| SOURCE_ORDER_ID | VARCHAR2 | 50 |  | Yes | Reference to the unique identifier for the source order in order capture |
| SOURCE_DOCUMENT_TYPE_CODE | VARCHAR2 | 50 |  |  | Indicates the Original Document document type on the order |
| SOURCE_REVISION_NUMBER | NUMBER |  | 18 | Yes | Reference to the revision number of the source order from order capture. |
| SOURCE_ORG_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the organization of the source order. |
| ORG_ID | NUMBER |  | 18 | Yes | Indicates the identifier of the business unit associated to the row. |
| LEGAL_ENTITY_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the legal entity |
| SOLD_TO_CUSTOMER_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the sold-to customer |
| SOLD_TO_CONTACT_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the sold-to contact |
| SOLD_TO_PARTY_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the sold-to Party. |
| SOLD_TO_PARTY_CONTACT_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the sold-to Party Contact. |
| ORDERED_DATE | DATE |  |  | Yes | Date when the items where ordered |
| CUSTOMER_PO_NUMBER | VARCHAR2 | 50 |  |  | User defined identifier for a purchase order. |
| ORDER_TYPE_CODE | VARCHAR2 | 30 |  |  | Name of the type of order that was placed. |
| TRANSACTIONAL_CURRENCY_CODE | VARCHAR2 | 15 |  |  | Currency code captured at the order header level. |
| CONVERSION_RATE | NUMBER |  |  |  | Foreign exchange conversion rate used to convert the transactional currency into the standardized currency in the UI. |
| CONVERSION_TYPE_CODE | VARCHAR2 | 30 |  |  | Describes how the conversion rate was computed |
| CONVERSION_DATE | DATE |  |  |  | Date that the foreign exchange rate was valid |
| PARTIAL_SHIP_ALLOWED_FLAG | VARCHAR2 | 1 |  |  | Indicate if the shipment can be split |
| AGREEMENT_HEADER_ID | NUMBER |  | 18 |  | Value that uniquely identifies the sales agreement on the order header. |
| AGREEMENT_VERSION_NUMBER | NUMBER |  | 18 |  | Version number of the sales agreement. |
| FULFILL_ORG_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the fulfillment organization. |
| SUPPLIER_ID | NUMBER |  | 18 |  | Supplier on whom a drop-ship Purchase Order is created. |
| SUPPLIER_SITE_ID | NUMBER |  | 18 |  | Supplier Site on whom a drop-ship Purchase Order is created. |
| DEMAND_CLASS_CODE | VARCHAR2 | 30 |  |  | Demand Class used by the promise engine to consume target allocation amounts. |
| FREIGHT_TERMS_CODE | VARCHAR2 | 30 |  |  | Freight Terms, specifying the responsibility for Freight charges |
| FOB_POINT_CODE | VARCHAR2 | 30 |  |  | Code that indicates freight on board |
| SHIPMENT_PRIORITY_CODE | VARCHAR2 | 30 |  |  | Indicates the priority of the fulfillment lines to be shipped. |
| REQUEST_SHIP_DATE | DATE |  |  |  | The original date the customer requested the item ship on. |
| LATEST_ACCEPTABLE_SHIP_DATE | DATE |  |  |  | The latest date that the customer is willing to have a warehouse ship a product. |
| EARLIEST_ACCEPTABLE_SHIP_DATE | DATE |  |  |  | Date defining the earliest that a customer is willing to receive a shipment. |
| CARRIER_ID | NUMBER |  | 18 |  | Reference to the unique identifier for the carrier. |
| SHIP_MODE_OF_TRANSPORT | VARCHAR2 | 30 |  |  | Type of transportation used to ship the product, such as truck, air or boat. |
| SHIP_CLASS_OF_SERVICE | VARCHAR2 | 30 |  |  | Priority of transportation that affects how quickly goods are transported |
| REQUEST_ARRIVAL_DATE | DATE |  |  |  | The original date the customer requested the item arrive on. |
| LATEST_ACCEPT_ARRIVAL_DATE | DATE |  |  |  | The latest date that the customer is willing to receive a product. |
| EARLIEST_ACCEPT_ARRIVAL_DATE | DATE |  |  |  | The earliest date that the customer is willing to receive a product. |
| SUBMITTED_FLAG | VARCHAR2 | 1 |  |  | This flag tracks the state of an order. 'N' reflects that the order is not yet submitted, 'Y' reflects that the order has been validated and submitted. |
| SUBMITTED_DATE | TIMESTAMP |  |  |  | The date and time of the submission of the order. |
| SUBMITTED_BY | VARCHAR2 | 64 |  |  | The user who submitted the order. |
| SALES_CHANNEL_CODE | VARCHAR2 | 30 |  |  | Name of the type of Sales Channel that was used like Web,Phone, CPQ, webstore, etc. |
| SALESPERSON_ID | NUMBER |  | 18 |  | Primary Sales person identifier. |
| PAYMENT_TERM_ID | NUMBER |  | 18 |  | Refers to the unique identifier for the payment term. |
| BATCH_ID | NUMBER |  | 18 |  | Unique identifier of the batch that was used for importing the order. |
| CREATION_MODE | VARCHAR2 | 30 |  |  | Identifies the interface using which the order was captured. |
| SUBINVENTORY | VARCHAR2 | 10 |  |  | Identifies the Physical or logical location of the item. |
| CREATED_IN_RELEASE | VARCHAR2 | 15 |  |  | Stores the release version when order was created |
| ORIG_SYS_DOCUMENT_REF | VARCHAR2 | 50 |  |  | Original document reference for the orchestration order in external system |
| OWNER_ID | NUMBER |  | 18 |  | DOO user who is responsible for the orchestration order |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 |  |  | Who column: indicates the session login associated to the user who last updated the row. |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. |

Note: this table also carries ~70 additional columns not reproduced above for brevity — pricing/tax explanation text, "_F" fusion-value shadow columns for several attributes (e.g. `SUPPLIER_ID_F`, `CARRIER_ID_F`), and Redwood-migration/internal tracking columns. See the source URL for the complete list.
