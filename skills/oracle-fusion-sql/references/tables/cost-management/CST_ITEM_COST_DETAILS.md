# CST_ITEM_COST_DETAILS

**Module:** Cost Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** CST
**Source:** could not be located at a stable docs.oracle.com URL in Oracle Fusion Cloud SCM's "Tables and Views for SCM" guide (oedsc) — checked releases 26c, 26b, 26a, 25d, 25c, 25b, 25a, 24d, 24c, 24b, 23d, 23b, and 21d; no page for this table name exists in any of them (confirmed both by direct URL probing and by repeated targeted web searches for the table name plus "oedsc"). This table name is documented in Oracle's E-Business Suite Technical Reference Manual instead. Column list and description below are sourced from that EBS reference: `BOM.CST_ITEM_COST_DETAILS` — https://etrm.live/etrm-12.2.2/etrm.oracle.com/pls/trm1222/etrm_pnava3f7.html

## Description
CST_ITEM_COST_DETAILS stores the individual cost-element-level unit cost detail for an item at an organization under a given cost type. It is the child (detail) table of `CST_ITEM_COSTS`, which holds the item's single rolled-up total unit cost. **A single item/organization/cost-type combination typically has MULTIPLE rows in this table** — one row per cost element (Material, Material Overhead, Resource, Outside Processing, Overhead, and similar), and potentially further rows per operation/resource/activity when costs are tracked at that level of detail (`LEVEL_TYPE` distinguishes "This Level Cost" from "Lower Level Cost" for assemblies with components). Because of this one-to-many relationship, **summing or rolling up to a single unit cost for an item/organization requires grouping by `INVENTORY_ITEM_ID`, `ORGANIZATION_ID`, and `COST_TYPE_ID` and summing `ITEM_COST`** (or grouping additionally by `COST_ELEMENT_ID` first if a cost-element-level breakout is wanted before the final rollup).

`ROLLUP_SOURCE_TYPE` identifies whether a detail row is user-defined, defaulted, or produced by the Cost Rollup concurrent process. `BASIS_TYPE` and `BASIS_FACTOR` describe how a resource/overhead line's usage rate or amount was derived (for example, a resource-based or item-based overhead absorption basis). `COST_ELEMENT_ID` and `RESOURCE_ID` join back to the cost element and sub-element (resource) definitions, and `COST_TYPE_ID` joins to `CST_COST_TYPES` to identify which cost type (Frozen, Average, Pending, or a user-defined simulation type) the row belongs to.

**Caution:** this table is not part of Oracle Fusion Cloud SCM's currently published table/view reference (see Source above). Oracle Fusion Cloud's redesigned Cost Accounting model stores the equivalent per-cost-element unit cost breakdown across three cost-method-specific tables instead of one unified detail table — `CST_STD_COST_DETAILS` (standard costing), `CST_PERPAVG_COST` (perpetual average costing), and `CST_TRANSACTION_COSTS` (actual costing) — which are combined in the `CST_ITEM_COSTS_V` view (see `https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26b/oedsc/cstitemcostsv-6090.html`). Treat the columns below as directional (a real, cited EBS schema, not confirmed against a live Fusion Cloud instance) rather than authoritative for current-release Fusion Cloud SQL; verify column names against `CST_ITEM_COSTS_V`, `CST_ITEM_COST_HISTORY_V`, or the method-specific detail tables above before using this file for production reporting against Fusion Cloud.

## Primary Key
| Name | Columns |
| --- | --- |
| (not documented — closest match is non-unique index CST_ITEM_COST_DETAILS_N1) | INVENTORY_ITEM_ID, ORGANIZATION_ID, COST_TYPE_ID, COST_ELEMENT_ID, LEVEL_TYPE |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| INVENTORY_ITEM_ID | NUMBER | | | Yes | Inventory item identifier. |
| ORGANIZATION_ID | NUMBER | | | Yes | Organization identifier. |
| COST_TYPE_ID | NUMBER | | | Yes | Cost type identifier; joins to CST_COST_TYPES. |
| LAST_UPDATE_DATE | DATE | | | Yes | Standard Who column: date and time of the last update of the row. |
| LAST_UPDATED_BY | NUMBER | | | Yes | Standard Who column: user who last updated the row. |
| CREATION_DATE | DATE | | | Yes | Standard Who column: date and time of the creation of the row. |
| CREATED_BY | NUMBER | | | Yes | Standard Who column: user who created the row. |
| LAST_UPDATE_LOGIN | NUMBER | | | | Standard Who column: session login associated with the user who last updated the row. |
| OPERATION_SEQUENCE_ID | NUMBER | | | | Operation sequence identifier for the routing operation this cost detail is associated with. |
| OPERATION_SEQ_NUM | NUMBER | | | | Operation sequence number in the routing. |
| DEPARTMENT_ID | NUMBER | | | | Department identifier associated with the operation. |
| LEVEL_TYPE | NUMBER | | | Yes | Level at which the cost is incurred: this-level cost or lower-level (component) cost. |
| ACTIVITY_ID | NUMBER | | | | Activity identifier, for activity-based overhead costs. |
| RESOURCE_SEQ_NUM | NUMBER | | | | Resource sequence number within the operation. |
| RESOURCE_ID | NUMBER | | | | Resource (sub-element) identifier. |
| RESOURCE_RATE | NUMBER | | | | Resource unit cost/rate. |
| ITEM_UNITS | NUMBER | | | | Number of item units the activity cost is applied to. |
| ACTIVITY_UNITS | NUMBER | | | | Number of activity units applied to the item cost. |
| USAGE_RATE_OR_AMOUNT | NUMBER | | | Yes | Resource units, overhead rate, or activity unit cost used to derive this cost line. |
| BASIS_TYPE | NUMBER | | | Yes | Basis used to compute the cost line (for example, item, resource units, resource value, or lot). |
| BASIS_RESOURCE_ID | NUMBER | | | | Resource identifier used as the basis for a resource-based overhead. |
| BASIS_FACTOR | NUMBER | | | Yes | Basis factor applied when computing the cost line. |
| NET_YIELD_OR_SHRINKAGE_FACTOR | NUMBER | | | Yes | Item shrinkage/yield factor applied to the cost line. |
| ITEM_COST | NUMBER | | | Yes | Item unit cost contributed by this cost-element detail row. |
| COST_ELEMENT_ID | NUMBER | | | | Cost element identifier (Material, Material Overhead, Resource, Outside Processing, Overhead, and similar); joins to the cost element definition. |
| ROLLUP_SOURCE_TYPE | NUMBER | | | Yes | Source of the cost: user-defined, defaulted, or produced by the Cost Rollup process. |
| ACTIVITY_CONTEXT | VARCHAR2 | 30 | | | Activity Unit Information descriptive flexfield structure/context column. |
| REQUEST_ID | NUMBER | | | | Concurrent Who column: identifies the concurrent request that created/updated the row. |
| PROGRAM_APPLICATION_ID | NUMBER | | | | Concurrent Who column: application associated with the concurrent program. |
| PROGRAM_ID | NUMBER | | | | Concurrent Who column: concurrent program that created/updated the row. |
| PROGRAM_UPDATE_DATE | DATE | | | | Concurrent Who column: date the concurrent program updated the row. |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 30 | | | Descriptive flexfield structure column. |
| ATTRIBUTE1–ATTRIBUTE15 | VARCHAR2 | 150 | | | Descriptive flexfield segments (15 columns, collapsed here for brevity). |
| YIELDED_COST | NUMBER | | | | Yield-adjusted cost computed by the rollup process for shop-floor/WSM organizations. |
| SOURCE_ORGANIZATION_ID | NUMBER | 15 | | | Source organization identifier, for interorganization/transfer cost details. |
| VENDOR_ID | NUMBER | 15 | | | Supplier identifier, for outside-processing or supplier-sourced cost details. |
| ALLOCATION_PERCENT | NUMBER | | | | Allocation percentage applied to this cost line. |
| VENDOR_SITE_ID | NUMBER | 15 | | | Supplier site identifier. |
| SHIP_METHOD | VARCHAR2 | 30 | | | Shipping method associated with the cost line. |
