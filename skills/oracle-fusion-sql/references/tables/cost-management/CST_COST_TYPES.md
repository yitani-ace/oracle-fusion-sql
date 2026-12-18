# CST_COST_TYPES

**Module:** Cost Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** CST
**Source:** could not be located at a stable docs.oracle.com URL in Oracle Fusion Cloud SCM's "Tables and Views for SCM" guide (oedsc) — checked releases 26c, 26b, 26a, 25d, 25c, 25b, 25a, 24d, 24c, 24b, 23d, 23b, and 21d; no page for this table name exists in any of them. A July 2024 Oracle Cloud Customer Connect thread asking exactly this question ("Oracle Fusion Cloud corresponding CST_COST_TYPES in EBS") went unanswered, which is consistent with there being no direct equivalent — https://community.oracle.com/customerconnect/discussion/789379/oracle-fusion-cloud-corresponding-cst-cost-types-in-ebs . This table name is documented in Oracle's E-Business Suite Technical Reference Manual instead. Column list and description below are sourced from that EBS reference: `BOM.CST_COST_TYPES` — https://etrm.live/etrm-12.1.1/etrm.oracle.com/pls/et1211d9/etrm_pnavfcc8.html

## Description
CST_COST_TYPES is a small reference table of cost type definitions used by Cost Management's costing engine. Oracle seeds three system cost types — **Frozen**, **Average**, and **Pending** — and additional simulation/what-if cost types can be user-defined; every cost record elsewhere in Costing (item costs, item cost details, layer/transfer costs, and so on) carries a `COST_TYPE_ID` foreign key back to this table, so joining through `COST_TYPE_ID` is how a report determines whether a given cost row is the frozen/official cost, an average cost, a pending (what-if) cost, or a named simulation. `COSTING_METHOD_TYPE` marks whether a cost type belongs to a standard-costing or an average-costing organization; `FROZEN_STANDARD_FLAG` identifies the Frozen cost type — the one standard-costing organizations treat as their official, live cost — which is the closest real column to "the flag used to find the current default cost type" for standard costing. There is no separate boolean column that marks a single organization-wide default cost type across both methods; `DEFAULT_COST_TYPE_ID` is a *different*, self-referencing pointer that the Cost Rollup process uses to pull a missing lower-level component cost from another cost type when the type being rolled up has no cost defined for that component — do not treat it as a "this is the default type" flag. The `PL_*` flags (`PL_ELEMENT_FLAG`, `PL_RESOURCE_FLAG`, `PL_OPERATION_FLAG`, `PL_ACTIVITY_FLAG`) control how the Cost Rollup process groups/prints costs for the type, and `COMPONENT_YIELD_FLAG` controls whether component yield is factored into the rollup.

**Caution:** this table is not part of Oracle Fusion Cloud SCM's currently published table/view reference (see Source above). Oracle Fusion Cloud's redesigned Cost Accounting model replaces the EBS "cost type" concept with **cost profiles** (`CST_COST_PROFILES_B`, `CST_DEFAULT_COST_PROFILES`, `CST_ITEM_COST_PROFILES`), which carry a `COST_METHOD_CODE` of `STANDARD`, `ACTUAL`, or `PERPETUAL_AVERAGE` instead of a Frozen/Average/Pending cost-type row — there is no Fusion Cloud table with the same shape as this one. Treat the columns below as directional EBS schema, not confirmed against a live Fusion Cloud instance.

## Primary Key
| Name | Columns |
| --- | --- |
| CST_COST_TYPES_U1 | COST_TYPE_ID |

Secondary unique key `CST_COST_TYPES_U2` also enforces uniqueness on `(COST_TYPE, ORGANIZATION_ID)`.

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| COST_TYPE_ID | NUMBER | | | Yes | Cost type identifier (primary key). |
| COST_TYPE | VARCHAR2 | 10 | | Yes | Cost type name (for example, Frozen, Average, Pending, or a user-defined simulation name). |
| ORGANIZATION_ID | NUMBER | | | | Organization identifier, for organization-specific cost types. |
| DESCRIPTION | VARCHAR2 | 240 | | | Description of the cost type. |
| COSTING_METHOD_TYPE | NUMBER | | | Yes | Costing method the cost type belongs to (standard costing or average costing). |
| FROZEN_STANDARD_FLAG | NUMBER | | | | Identifies the Frozen cost type — the official/live standard cost used by standard-costing organizations. |
| DEFAULT_COST_TYPE_ID | NUMBER | | | Yes | Self-referencing pointer to another cost type; the Cost Rollup process uses it to source a missing lower-level component cost when none is defined in this cost type. |
| BOM_SNAPSHOT_FLAG | NUMBER | | | Yes | Indicates whether to save the bill-of-material structure as a snapshot during the Cost Rollup process. |
| ALTERNATE_BOM_DESIGNATOR | VARCHAR2 | 10 | | | Alternate bill-of-material designator used when rolling up costs. |
| ALLOW_UPDATES_FLAG | NUMBER | | | | Indicates whether cost changes are permitted for this cost type. |
| PL_ELEMENT_FLAG | NUMBER | | | Yes | Indicates whether the Cost Rollup process groups/reports costs by cost element for this type. |
| PL_RESOURCE_FLAG | NUMBER | | | Yes | Indicates whether the Cost Rollup process groups/reports costs by sub-element (resource) for this type. |
| PL_OPERATION_FLAG | NUMBER | | | Yes | Indicates whether the Cost Rollup process groups/reports costs by operation sequence for this type. |
| PL_ACTIVITY_FLAG | NUMBER | | | Yes | Indicates whether the Cost Rollup process groups/reports costs by activity for this type. |
| COMPONENT_YIELD_FLAG | NUMBER | | | Yes | Indicates whether the Cost Rollup process factors in the component yield when computing costs for this type. |
| AVAILABLE_TO_ENG_FLAG | NUMBER | | | | Indicates whether the cost type is available for use by Engineering (engineering change/simulation costing). |
| DISABLE_DATE | DATE | | | | Date on or after which the cost type is inactive. |
| CREATION_DATE | DATE | | | Yes | Standard Who column: date and time of the creation of the row. |
| CREATED_BY | NUMBER | | | Yes | Standard Who column: user who created the row. |
| LAST_UPDATE_DATE | DATE | | | Yes | Standard Who column: date and time of the last update of the row. |
| LAST_UPDATED_BY | NUMBER | | | Yes | Standard Who column: user who last updated the row. |
| LAST_UPDATE_LOGIN | NUMBER | | | | Standard Who column: session login associated with the user who last updated the row. |
| REQUEST_ID | NUMBER | | | | Concurrent Who column: identifies the concurrent request that created/updated the row. |
| PROGRAM_APPLICATION_ID | NUMBER | | | | Concurrent Who column: application associated with the concurrent program. |
| PROGRAM_ID | NUMBER | | | | Concurrent Who column: concurrent program that created/updated the row. |
| PROGRAM_UPDATE_DATE | DATE | | | | Concurrent Who column: date the concurrent program updated the row. |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 30 | | | Descriptive flexfield structure column. |
| ATTRIBUTE1–ATTRIBUTE15 | VARCHAR2 | 150 | | | Descriptive flexfield segments (15 columns, collapsed here for brevity). |
