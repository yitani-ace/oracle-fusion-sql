# INV_SALES_ORDERS

**Module:** Inventory Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** INV
**Source:** Oracle Fusion Cloud SCM 25D — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/oedsc/invsalesorders-3519.html

## Description
INV_SALES_ORDERS stores sales order numbers and shipment numbers from different outsourcers. For a given outsourcer, the sales order number is unique. It exists to let Inventory record and reference a sales order/reservation demand source (`SOURCE_ORDER_TYPE_ID`, `SOURCE_ORDER_NUMBER`, `SOURCE_SYSTEM_ID`) originating from an order capture system such as Distributed Order Orchestration (DOO), independent of that source system's own order-header table — `SALES_ORDER_ID` is the surrogate key that Inventory reservation and supply/demand records point back to. `OUTSOURCER_PARTY_ID` and `SOLD_TO_PARTY_ID` identify the outsourcing trading partner and the customer on the order, both referencing the Trading Community Architecture party table (`HZ_PARTIES.PARTY_ID`).

**Relationship to `DOO_HEADERS_ALL`/`DOO_LINES_ALL` (Order Management module):** those two tables are the Distributed Order Orchestration system of record for a sales order — they carry the full order header/line lifecycle (status, fulfillment orchestration, pricing, etc.) and are owned/maintained by the DOO schema. `INV_SALES_ORDERS` is not a copy or extract of those tables; it is a small, Inventory-owned cross-reference row created on demand the first time Inventory needs to track a reservation or supply/demand record against an external sales order. It stores just enough (`SOURCE_ORDER_NUMBER`, `SALES_ORDER_NUMBER`, the sold-to/outsourcer party) to let `INV_RESERVATIONS` and related Inventory tables join back to a sales order by `SALES_ORDER_ID` without Inventory having to query DOO's schema directly — a light demand-side reference row alongside the order, not a denormalized copy of order header/line detail (there are no quantity, item, or pricing columns here, unlike `DOO_LINES_ALL`). For the authoritative order header and line attributes, join through to `DOO_HEADERS_ALL`/`DOO_LINES_ALL` in `tables/order-management/` using the order number, not this table.

## Primary Key
| Name | Columns |
| --- | --- |
| INV_SALES_ORDERS_PK | SALES_ORDER_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| SALES_ORDER_ID | NUMBER | | 18 | Yes | Unique ID to identify the Sales Order that the reservation was created. |
| SOURCE_ORDER_NUMBER | VARCHAR2 | 150 | | | Identifies the order from the order capture system. |
| SOURCE_SYSTEM_ID | NUMBER | | 18 | | Identifies an instance of the source system (e.g. DOO). |
| SOURCE_ORDER_TYPE_ID | VARCHAR2 | 30 | | Yes | Indicates the type of demand source for which reservation is made. |
| SALES_ORDER_NUMBER | VARCHAR2 | 150 | | | Sales Order identifier for the fulfillment system. |
| SALES_ORDER_SYSTEM_ID | NUMBER | | 18 | | Identifies Order Capture system. |
| SOLD_TO_PARTY_ID | NUMBER | | 18 | | Numeric ID to identify the Customer of the Sales Order. |
| OUTSOURCER_PARTY_ID | NUMBER | | 18 | | Identifies the outsourcer for the sales order. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of creation. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login of the user who last updated the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update. |

### Related foreign keys (for join reference)
| Foreign Table | Foreign Key Column |
| --- | --- |
| HZ_PARTIES | SOLD_TO_PARTY_ID, OUTSOURCER_PARTY_ID |
