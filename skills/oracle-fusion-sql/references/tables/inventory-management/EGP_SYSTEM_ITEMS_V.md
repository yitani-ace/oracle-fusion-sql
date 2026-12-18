# EGP_SYSTEM_ITEMS_V

**Gap note:** a dedicated Oracle documentation page for `EGP_SYSTEM_ITEMS_V` (exactly that name) could not be retrieved. Oracle's own site search index confirms a page with that exact title once existed at `https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/24b/oedsc/egpsystemitemsv-8228.html` (release 24B), but fetching that URL — and every other release/page-ID combination tried (26C, 26B, 26A, 25D, 25C) — resolves only to the generic "Tables and Views for SCM" book cover/landing page, not the table's own content. The description, primary key, and columns below are therefore sourced from the closest live, real, currently-resolving Oracle documentation page for this exact naming family — `EGP_SYSTEM_ITEMS_B_V` (Oracle Fusion Cloud SCM 25D) — which documents a view built the same way (a thin, non-translated, org-resolved projection over `EGP_SYSTEM_ITEMS_B`) and, per Oracle's own page-authoring pattern for this family of views, is itself undocumented beyond a column-name list and its defining SQL query (no per-column datatype/length/precision/comments, and no stated Primary Key — see the Primary Key and Columns sections below for what that means for this file). Treat the exact column set below as representative of the `_V`-style item view rather than a byte-for-byte guarantee of `EGP_SYSTEM_ITEMS_V`'s own select list.

**Module:** Product Information Management
**Object type:** VIEW
**Schema:** FUSION
**Object owner:** EGP
**Source:** Oracle Fusion Cloud SCM 25D — `EGP_SYSTEM_ITEMS_B_V` at https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/oedsc/egpsystemitemsbv-3285.html (used as the substitute source per the gap note above; the dedicated `EGP_SYSTEM_ITEMS_V` page last seen indexed at https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/24b/oedsc/egpsystemitemsv-8228.html no longer resolves)

## Description
`EGP_SYSTEM_ITEMS_V`-style views are how Oracle exposes the item master as a **view** rather than the raw `EGP_SYSTEM_ITEMS_B` table, and they are distinct from both `EGP_SYSTEM_ITEMS_B` and the translated view `EGP_SYSTEM_ITEMS_VL` mentioned in `EGP_SYSTEM_ITEMS_B.md`:

- `EGP_SYSTEM_ITEMS_B` (documented separately in this reference) is the raw base table, one row per `INVENTORY_ITEM_ID`/`ORGANIZATION_ID`, with no filtering.
- `EGP_SYSTEM_ITEMS_VL` joins `EGP_SYSTEM_ITEMS_B` to the translated table `EGP_SYSTEM_ITEMS_TL` to resolve the item description into the current session's language.
- `EGP_SYSTEM_ITEMS_V` (via its confirmed live sibling `EGP_SYSTEM_ITEMS_B_V`) does **not** touch the translated table at all — it instead re-resolves the organization context through `EGP_ITEM_ORG_ASSOCIATIONS` (aliased `IO` in the defining query). The join is `B.INVENTORY_ITEM_ID = IO.INVENTORY_ITEM_ID AND B.ORGANIZATION_ID = DECODE(IO.INVENTORY_ORGANIZATION_ID, IO.ITEM_DEFINITION_ORG_ID, IO.ORGANIZATION_ID, IO.ITEM_DEFINITION_ORG_ID)`, which resolves the base row from whichever organization actually *defines* the item's attributes (its "item definition org") rather than the inventory org the caller is asking about — this is the org-context resolution referenced in the file header. It also filters to `NVL(B.ITEM_OBJECT_TYPE, 'ITEM') IN ('ITEM', 'DOCUMENT')`, excluding other object types the base table can hold. In effect, this view lets a caller query by any inventory-organization-associated `ORGANIZATION_ID` and get back the correct item attribute row even when those attributes are actually maintained at a different (master/definition) organization — something querying `EGP_SYSTEM_ITEMS_B` directly does not do.
- Almost every other column in the view is a straight pass-through of the identically-named column on `EGP_SYSTEM_ITEMS_B` (same name, same meaning) — see `EGP_SYSTEM_ITEMS_B.md` in this reference for the business meaning of those columns.

## Primary Key
No Primary Key section is published on the source page for this view family (views typically don't carry a declared PK in Oracle's schema doc). The logical grain, based on the defining query's join, is `INVENTORY_ITEM_ID` + `ORGANIZATION_ID` (one row per item per associated inventory organization) — the same grain as `EGP_SYSTEM_ITEMS_B`.

## Columns
Oracle's documentation does not publish per-column datatype/length/precision/not-null metadata for this view family — only a column-name list and the underlying query (confirmed on the live `EGP_SYSTEM_ITEMS_B_V` page used as the source). Column names, types, and meanings otherwise match the identically-named column on `EGP_SYSTEM_ITEMS_B` (documented in this reference at `tables/inventory-management/EGP_SYSTEM_ITEMS_B.md`).

| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| INVENTORY_ITEM_ID | NUMBER | | 18 | | From `EGP_ITEM_ORG_ASSOCIATIONS` (IO). Unique identifier for the item. |
| ORGANIZATION_ID | NUMBER | | 18 | | From `EGP_ITEM_ORG_ASSOCIATIONS` (IO). Resolves to the item's definition org via the view's `DECODE` join, not necessarily the org queried against. |
| INVENTORY_ORGANIZATION_ID | NUMBER | | 18 | | From `EGP_ITEM_ORG_ASSOCIATIONS` (IO). The actual inventory organization the item is associated with (may differ from `ORGANIZATION_ID` above when attributes are master-maintained elsewhere). |
| ITEM_DEFINITION_ORG_ID | NUMBER | | 18 | | From `EGP_ITEM_ORG_ASSOCIATIONS` (IO). The organization that owns/defines this item's attributes. |
| PUBLIC_FLAG | VARCHAR2 | 1 | | | From `EGP_ITEM_ORG_ASSOCIATIONS` (IO). Indicates whether the item-organization association is public. |
| ITEM_NUMBER | VARCHAR2 | 300 | | | The item/part number. |
| ITEM_TYPE | VARCHAR2 | 30 | | | Item classification (finished, purchased, and so on). |
| ITEM_OBJECT_TYPE | VARCHAR2 | 30 | | | Filtered by the view to `ITEM` or `DOCUMENT` only (`NVL(..., 'ITEM')`); other object types on the base table are excluded from this view. |
| ITEM_CLASS_CODE | VARCHAR2 | 30 | | | Item class the item is defined against. |
| INVENTORY_ITEM_STATUS_CODE | VARCHAR2 | 10 | | | Controls the transaction activity of the item. |
| PRIMARY_UOM_CODE | VARCHAR2 | 3 | | | Principal unit of measure. |
| SECONDARY_UOM_CODE | VARCHAR2 | 3 | | | Secondary unit of measure, when dual-UOM control is enabled. |
| WEIGHT_UOM_CODE | VARCHAR2 | 3 | | | Weight unit of measure. |
| UNIT_WEIGHT | NUMBER | | | | Weight of one unit of the item. |
| VOLUME_UOM_CODE | VARCHAR2 | 3 | | | Volume unit of measure. |
| UNIT_VOLUME | NUMBER | | | | Volume of one unit of the item. |
| INVENTORY_ITEM_FLAG | VARCHAR2 | 1 | | | Whether the item can be stocked and transacted. |
| STOCK_ENABLED_FLAG | VARCHAR2 | 1 | | | Whether the item can be stocked. |
| MTL_TRANSACTIONS_ENABLED_FLAG | VARCHAR2 | 1 | | | Whether a transaction can be performed on the item. |
| PURCHASING_ITEM_FLAG | VARCHAR2 | 1 | | | Whether the item is purchased and received. |
| PURCHASING_ENABLED_FLAG | VARCHAR2 | 1 | | | Whether the item can be added to a purchase order. |
| BUYER_ID | NUMBER | | 18 | | Default buyer of the item. |
| COSTING_ENABLED_FLAG | VARCHAR2 | 1 | | | Whether the item is costed. |
| INVENTORY_ASSET_FLAG | VARCHAR2 | 1 | | | Whether the item is valued as an asset in inventory. |
| CUSTOMER_ORDER_FLAG | VARCHAR2 | 1 | | | Whether the item can be ordered by external customers. |
| CUSTOMER_ORDER_ENABLED_FLAG | VARCHAR2 | 1 | | | Whether the item is currently customer orderable. |
| SHIPPABLE_ITEM_FLAG | VARCHAR2 | 1 | | | Whether the item ships to a customer. |
| INTERNAL_ORDER_FLAG | VARCHAR2 | 1 | | | Whether the item can be transferred internally. |
| SO_TRANSACTIONS_FLAG | VARCHAR2 | 1 | | | Whether demand can be placed for the item via Order Management. |
| INVENTORY_PLANNING_CODE | NUMBER | | | | Planning method used for the organization. |
| PLANNER_CODE | VARCHAR2 | 10 | | | Material planner for the item. |
| MRP_PLANNING_CODE | NUMBER | | | | Organization-level planning method (Min-Max, Not Planned, Reorder Point). |
| LOT_CONTROL_CODE | NUMBER | | | | Whether lot numbers are used to track the item. |
| SERIAL_NUMBER_CONTROL_CODE | NUMBER | | | | Whether/how serial numbers track the item. |
| SHELF_LIFE_CODE | NUMBER | | | | How lot shelf life is controlled. |
| SHELF_LIFE_DAYS | NUMBER | | | | Number of days each lot remains active. |
| SOURCE_TYPE | NUMBER | | | | How requests for this item are fulfilled (Inventory, Supplier, Subinventory). |
| SOURCE_ORGANIZATION_ID | NUMBER | | 18 | | Organization an internal requisition draws the item from. |
| FULL_LEAD_TIME | NUMBER | | | | Days required to procure or manufacture the item. |
| FIXED_LEAD_TIME | NUMBER | | | | Days required independent of order quantity (setup/teardown). |
| BUILD_IN_WIP_FLAG | VARCHAR2 | 1 | | | Whether discrete jobs/repetitive assemblies are created in Work in Process. |
| BOM_ITEM_TYPE | VARCHAR2 | 30 | | | Bill of Material item type (Model, Option Class, Standard, and so on). |
| ATP_FLAG | VARCHAR2 | 1 | | | Whether available-to-promise/capable-to-promise checks apply. |
| ENABLED_FLAG | VARCHAR2 | 1 | | | Whether the item is enabled. |
| START_DATE_ACTIVE | DATE | | | | Date the item becomes active. |
| END_DATE_ACTIVE | DATE | | | | Not used; ignore. |
| LIST_PRICE_PER_UNIT | NUMBER | | | | Default price for RFQ, purchase order, or quotation. |
| MARKET_PRICE | NUMBER | | | | Market price printed on purchase order lines. |
| ACD_TYPE | VARCHAR2 | 30 | | | Type of modification made via a change order (Add/Change/Delete). |
| CHANGE_LINE_ID | NUMBER | | 18 | | Unique identifier of the change line that produced this row's version. |
| VERSION_ID | NUMBER | | 18 | | Version identifier within a revision. |
| CREATION_DATE | TIMESTAMP | | | | Who column: date and time the row was created. |
| CREATED_BY | VARCHAR2 | 64 | | | Who column: user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | | Who column: date and time of the last update. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | | Who column: user who last updated the row. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | | Optimistic-locking version number. |

Note: the confirmed, live `EGP_SYSTEM_ITEMS_B_V` defining query selects 443 columns in total (verified by counting the actual `SELECT` list on the source page). The 51 columns above — the `EGP_ITEM_ORG_ASSOCIATIONS`-sourced org-resolution columns unique to this view, plus the identifiers, status/UOM attributes, and the most commonly-queried purchasing/inventory/planning/costing/BOM flags — were retained for brevity, matching the condensing convention used in `EGP_SYSTEM_ITEMS_B.md`. The remaining roughly 390 columns are the same long tail described in that file's closing note (descriptive/global flexfield segments, WIP/BOM/routing, MRP/DRP/VMI planning, EAM, process-manufacturing lot/grade/recipe, service/contract/billing, physical dimension/shipping, and change-order/version-tracking columns) and were omitted here for the same reason.
