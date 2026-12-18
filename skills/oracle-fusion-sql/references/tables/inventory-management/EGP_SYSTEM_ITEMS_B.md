# EGP_SYSTEM_ITEMS_B

**Module:** Inventory Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** EGP
**Source:** Oracle Fusion Cloud SCM 26C — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26c/oedsc/egpsystemitemsb-4781.html

## Description
Storage for Item Number(part number/part/item).

Note: in Fusion, the item master moved from the legacy EBS `MTL_SYSTEM_ITEMS_B` table to `EGP_SYSTEM_ITEMS_B` (Product Information Management schema, EGP owner). Item descriptions live in the companion translated view `EGP_SYSTEM_ITEMS_TL` / `EGP_SYSTEM_ITEMS_VL`, joined on `INVENTORY_ITEM_ID`, `ORGANIZATION_ID`.

## Primary Key
| Name | Columns |
| --- | --- |
| EGP_SYSTEM_ITEMS_B_PK | INVENTORY_ITEM_ID, ORGANIZATION_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| INVENTORY_ITEM_ID | NUMBER |  | 18 | Yes | Attribute indicating the unique identifier of the item. |
| ORGANIZATION_ID | NUMBER |  | 18 | Yes | Unique indicator that refers to organization object or the change object. |
| ITEM_NUMBER | VARCHAR2 | 300 |  |  | Any part, material, product, or service that is unique as compared with other items by nature of its attributes in product data hub (this is the item number / part number). |
| ITEM_TYPE | VARCHAR2 | 30 |  |  | Indicator or classification for an item, such as finished or purchased. |
| INVENTORY_ITEM_STATUS_CODE | VARCHAR2 | 10 |  |  | Code used to control the transaction activity of an item. |
| ENABLED_FLAG | VARCHAR2 | 1 |  |  | Attribute indicating the item class is enabled for use. |
| START_DATE_ACTIVE | DATE |  |  |  | The date on which a task, event, or business process begins. |
| END_DATE_ACTIVE | DATE |  |  |  | This column is not used. Ignore this column. |
| PRIMARY_UOM_CODE | VARCHAR2 | 3 |  |  | The principal unit of measure in which the quantity of an item is managed. |
| SECONDARY_UOM_CODE | VARCHAR2 | 3 |  |  | Attribute indicating the secondary unit of measure through which the item can be transacted. |
| WEIGHT_UOM_CODE | VARCHAR2 | 3 |  |  | Attribute indicating weight unit of measure. |
| UNIT_WEIGHT | NUMBER |  |  |  | Attribute indicating weight of one unit of item. |
| VOLUME_UOM_CODE | VARCHAR2 | 3 |  |  | Attribute indicating volume unit of measure. |
| UNIT_VOLUME | NUMBER |  |  |  | Attribute indicating volume of one unit of item. |
| PURCHASING_ITEM_FLAG | VARCHAR2 | 1 |  |  | Attribute which determines whether the item is purchased and received. |
| PURCHASING_ENABLED_FLAG | VARCHAR2 | 1 |  |  | Attribute which determines whether the item can be added to a purchase order. |
| INVENTORY_ITEM_FLAG | VARCHAR2 | 1 |  |  | Attribute indicating whether the item can be stocked and transacted. |
| INVENTORY_ASSET_FLAG | VARCHAR2 | 1 |  |  | Indicates whether to value an item as an asset in inventory. |
| STOCK_ENABLED_FLAG | VARCHAR2 | 1 |  |  | Attribute which determines whether item can be stocked. |
| MTL_TRANSACTIONS_ENABLED_FLAG | VARCHAR2 | 1 |  |  | Attribute indicating whether a transaction can be performed on an item. |
| BUILD_IN_WIP_FLAG | VARCHAR2 | 1 |  |  | Attribute indicating whether to create discrete jobs or repetitive assemblies in Oracle Work in Process. |
| CUSTOMER_ORDER_FLAG | VARCHAR2 | 1 |  |  | Attribute indicating whether to allow an item to be ordered by external customers. |
| CUSTOMER_ORDER_ENABLED_FLAG | VARCHAR2 | 1 |  |  | Attribute indicating whether an item is currently customer orderable. |
| INTERNAL_ORDER_FLAG | VARCHAR2 | 1 |  |  | Attribute indicating whether an item can be transferred internally. |
| INTERNAL_ORDER_ENABLED_FLAG | VARCHAR2 | 1 |  |  | Attribute indicating whether to allow an item to be ordered on an internal requisition. |
| SHIPPABLE_ITEM_FLAG | VARCHAR2 | 1 |  |  | Attribute indicating whether to ship an item to a customer. |
| SO_TRANSACTIONS_FLAG | VARCHAR2 | 1 |  |  | Attribute indicating whether demand can be placed for an item by Oracle Order Management, and whether shipment transactions are interfaced to Oracle Inventory. |
| COSTING_ENABLED_FLAG | VARCHAR2 | 1 |  |  | Attribute indicating whether to report, value, and account for any item costs. |
| INVENTORY_PLANNING_CODE | NUMBER |  |  |  | Attribute indicating the planning method to be used for the organization. |
| PLANNER_CODE | VARCHAR2 | 10 |  |  | Attribute indicating the material planner for the item. |
| PLANNING_MAKE_BUY_CODE | NUMBER |  |  |  | Attribute indicating whether the item is usually manufactured or bought. |
| MRP_PLANNING_CODE | NUMBER |  |  |  | Attribute indicating the organization-level planning method for the item (Min-Max, Not Planned, Reorder Point). |
| BUYER_ID | NUMBER |  | 18 |  | Attribute indicating the default buyer of the item. |
| LIST_PRICE_PER_UNIT | NUMBER |  |  |  | Attribute indicating default price to be used in RFQ, purchase order, or quotation. |
| MARKET_PRICE | NUMBER |  |  |  | Attribute indicating market price of the item, printed on purchase order lines. |
| LOT_CONTROL_CODE | NUMBER |  |  |  | Attribute indicating the ability to use lot numbers during material transactions for tracking batches of the item. |
| SHELF_LIFE_CODE | NUMBER |  |  |  | Attribute indicating how long items in a given lot remain available. |
| SHELF_LIFE_DAYS | NUMBER |  |  |  | Attribute indicating the number of days each lot is active. |
| SERIAL_NUMBER_CONTROL_CODE | NUMBER |  |  |  | Attribute indicating the number assigned to each unit of an item and used to track the item. |
| REVISION_QTY_CONTROL_CODE | NUMBER |  |  |  | Attribute that tracks inventory by item revision and forces a revision to be specified for each material transaction. |
| RESTRICT_SUBINVENTORIES_CODE | NUMBER |  |  |  | Attribute indicating whether to restrict transactions of this item to or from a specified subinventory. |
| RESTRICT_LOCATORS_CODE | NUMBER |  |  |  | Attribute indicating whether to restrict transactions of this item to or from a specified locator. |
| SOURCE_TYPE | NUMBER |  |  |  | Attribute indicating the way in which requests are fulfilled (Inventory, Supplier, Subinventory). |
| SOURCE_ORGANIZATION_ID | NUMBER |  | 18 |  | Attribute indicating the organization from which an internal requisition draws the item. |
| SOURCE_SUBINVENTORY | VARCHAR2 | 10 |  |  | Attribute indicating the subinventory from which an internal requisition draws the item. |
| FULL_LEAD_TIME | NUMBER |  |  |  | Attribute indicating the days required to procure or manufacture an item. |
| FIXED_LEAD_TIME | NUMBER |  |  |  | Attribute indicating the days required to make an assembly independent of order quantity, such as setup or teardown time. |
| PREPROCESSING_LEAD_TIME | NUMBER |  |  |  | Attribute indicating the days which must be added to purchasing or manufacturing lead time to place an order. |
| POSTPROCESSING_LEAD_TIME | NUMBER |  |  |  | Attribute indicating the days required to receive a purchased item into inventory from the initial supplier receipt. |
| ATP_FLAG | VARCHAR2 | 1 |  |  | Attribute indicating whether to check available-to-promise and/or capable-to-promise information when placing demand. |

Note: this table has approximately 450 columns in Oracle's documentation. The 50 columns above (identifiers, item classification/status, units of measure, and the most commonly-queried purchasing/inventory/planning/costing enablement flags) were retained for brevity. Roughly 400 columns were omitted, covering: the full descriptive/global flexfield segment sets (ATTRIBUTE1–30, ATTRIBUTE_NUMBER/DATE/TIMESTAMP1–10, GLOBAL_ATTRIBUTE1–20 and their numeric/date variants); WIP, BOM, and routing attributes; MRP/DRP/VMI forecasting and safety-stock parameters; EAM (maintenance) asset-activity attributes; process manufacturing (lot/grade/recipe/child-lot) attributes; service/contract/warranty/billing attributes; physical dimension, container, and shipping attributes; change-order/version/lifecycle-phase tracking columns; and numerous legacy or "not used in Fusion" columns retained for compatibility.
