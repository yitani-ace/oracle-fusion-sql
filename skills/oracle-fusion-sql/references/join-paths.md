# Oracle Fusion join paths and conventions

Join paths for the main Oracle Fusion flows, and conventions to know before writing SQL. Each table named here has its own file under `tables/` (see `tables/INDEX.md`).

## Key relationships (join paths)

**Procurement — Requisition → PO → Receipt:**

```
POR_REQUISITION_HEADERS_ALL.REQUISITION_HEADER_ID = POR_REQUISITION_LINES_ALL.REQUISITION_HEADER_ID
POR_REQUISITION_LINES_ALL.REQUISITION_LINE_ID     = POR_REQ_DISTRIBUTIONS_ALL.REQUISITION_LINE_ID
POR_REQUISITION_LINES_ALL.(PO_HEADER_ID, LINE_LOCATION_ID)   -- populated once the req is sourced onto a PO
  → PO_HEADERS_ALL.PO_HEADER_ID / PO_LINE_LOCATIONS_ALL.LINE_LOCATION_ID
POR_REQ_DISTRIBUTIONS_ALL.DISTRIBUTION_ID
  = PO_DISTRIBUTIONS_ALL.REQ_DISTRIBUTION_ID

PO_HEADERS_ALL.PO_HEADER_ID
  = PO_LINES_ALL.PO_HEADER_ID
PO_LINES_ALL.PO_LINE_ID
  = PO_LINE_LOCATIONS_ALL.PO_LINE_ID   (PO_LINE_LOCATIONS_ALL also carries PO_HEADER_ID)
PO_LINE_LOCATIONS_ALL.LINE_LOCATION_ID
  = PO_DISTRIBUTIONS_ALL.LINE_LOCATION_ID   (PO_DISTRIBUTIONS_ALL also carries PO_HEADER_ID, PO_LINE_ID)

PO_HEADERS_ALL.VENDOR_ID       = POZ_SUPPLIERS.VENDOR_ID
PO_HEADERS_ALL.AGENT_ID        = PO_AGENTS.AGENT_ID                 -- buyer (obsolete table)
PO_HEADERS_ALL.AGENT_ID        = PO_AGENT_ASSIGNMENTS.AGENT_ID      -- buyer (current table; also join PRC_BU_ID = PRC_BU_ID)
PO_APPROVED_SUPPLIER_LIST.VENDOR_ID / VENDOR_SITE_ID / ITEM_ID / CATEGORY_ID
  → POZ_SUPPLIERS.VENDOR_ID, POZ_SUPPLIER_SITES_ALL_M.VENDOR_SITE_ID
POZ_SUPPLIER_SITES_ALL_M.VENDOR_ID  = POZ_SUPPLIERS.VENDOR_ID
POZ_SUPPLIER_CONTACTS                → joins to supplier/site via PARTY_ID / VENDOR_ID (see file for exact columns)

RCV_SHIPMENT_HEADERS.SHIPMENT_HEADER_ID
  = RCV_SHIPMENT_LINES.SHIPMENT_HEADER_ID
RCV_SHIPMENT_LINES.(PO_HEADER_ID, PO_LINE_ID, PO_LINE_LOCATION_ID, PO_DISTRIBUTION_ID)
  → PO_HEADERS_ALL / PO_LINES_ALL / PO_LINE_LOCATIONS_ALL (as LINE_LOCATION_ID) / PO_DISTRIBUTIONS_ALL
RCV_TRANSACTIONS.(SHIPMENT_HEADER_ID, SHIPMENT_LINE_ID, PO_HEADER_ID, PO_LINE_ID, PO_LINE_LOCATION_ID, PO_DISTRIBUTION_ID)
  → same as above; RCV_TRANSACTIONS is the transaction-level history (receive/inspect/deliver/return),
    RCV_SHIPMENT_LINES is the current-state summary per line

Sourcing (Negotiations):
PON_AUCTION_HEADERS_ALL.AUCTION_HEADER_ID
  = PON_AUCTION_ITEM_PRICES_ALL.AUCTION_HEADER_ID
  = PON_BID_HEADERS.AUCTION_HEADER_ID
PON_BID_HEADERS.BID_NUMBER
  = PON_BID_ITEM_PRICES.BID_NUMBER
PON_BID_HEADERS.VENDOR_ID → POZ_SUPPLIERS.VENDOR_ID
PON_AWARD_ALLOCATIONS.(AUCTION_HEADER_ID, BID_NUMBER, BID_LINE_NUMBER)
  → PON_BID_ITEM_PRICES; PON_AWARD_ALLOCATIONS.ORIG_REQ_LINE_ID/ORIG_REQ_HEADER_ID
  → POR_REQUISITION_LINES_ALL/POR_REQUISITION_HEADERS_ALL (when the negotiation originated from a requisition)
```

**Order Management — Sales order → fulfillment → shipment → delivery:**

```
DOO_HEADERS_ALL.HEADER_ID = DOO_LINES_ALL.HEADER_ID
DOO_LINES_ALL.LINE_ID = DOO_FULFILL_LINES_ALL.LINE_ID   (also carries HEADER_ID)
DOO_FULFILL_LINES_ALL.FULFILL_LINE_ID = DOO_FULFILL_LINE_DETAILS.FULFILL_LINE_ID
DOO_FULFILL_LINES_ALL.STATUS_CODE → DOO_LINE_STATUSES.STATUS_CODE   (valid-status lookup)
DOO_FULFILL_LINES_ALL.(SUPPLIER_ID, SUPPLIER_SITE_ID) → POZ_SUPPLIERS.VENDOR_ID / POZ_SUPPLIER_SITES_ALL_M.VENDOR_SITE_ID  (drop-ship orders)
DOO_LINES_ALL.INVENTORY_ITEM_ID / DOO_FULFILL_LINES_ALL.INVENTORY_ITEM_ID → EGP_SYSTEM_ITEMS_B.INVENTORY_ITEM_ID
DOO_ORDER_ADDRESSES.HEADER_ID → DOO_HEADERS_ALL.HEADER_ID   (direct FK)
DOO_ORDER_ADDRESSES.FULFILL_LINE_ID → DOO_FULFILL_LINES_ALL.FULFILL_LINE_ID → .LINE_ID → DOO_LINES_ALL.LINE_ID   (indirect path to a line)

WSH_NEW_DELIVERIES.DELIVERY_ID = WSH_DELIVERY_ASSIGNMENTS.DELIVERY_ID
WSH_DELIVERY_ASSIGNMENTS.DELIVERY_DETAIL_ID = WSH_DELIVERY_DETAILS.DELIVERY_DETAIL_ID
WSH_DELIVERY_ASSIGNMENTS.PARENT_DELIVERY_DETAIL_ID → WSH_DELIVERY_DETAILS.DELIVERY_DETAIL_ID   (container/LPN nesting)
WSH_DELIVERY_DETAILS.SOURCE_LINE_ID → DOO_FULFILL_LINES_ALL.FULFILL_LINE_ID   (sales order shipments)
WSH_NEW_DELIVERIES.CARRIER_ID / WSH_DELIVERY_DETAILS.CARRIER_ID → WSH_CARRIERS.CARRIER_ID
WSH_NEW_DELIVERIES.RCV_SHIPMENT_HEADER_ID → RCV_SHIPMENT_HEADERS.SHIPMENT_HEADER_ID   (inbound/intercompany shipments)
```

**Inventory Management — shared by both flows above:**

```
EGP_SYSTEM_ITEMS_B.INVENTORY_ITEM_ID is the item master key referenced everywhere else in this reference
  (PO_LINES_ALL.ITEM_ID, DOO_LINES_ALL.INVENTORY_ITEM_ID, WSH_DELIVERY_DETAILS.INVENTORY_ITEM_ID,
   RCV_SHIPMENT_LINES.ITEM_ID — column name varies, value is the same surrogate ID)
INV_ONHAND_QUANTITIES_DETAIL.(INVENTORY_ITEM_ID, ORGANIZATION_ID) and INV_SUPPLY.(INVENTORY_ITEM_ID, ORGANIZATION_ID)
  are the two core "how much do we have / how much is coming" tables
INV_MATERIAL_TXNS records the transaction history that produces the on-hand balances above
INV_ITEM_LOCATIONS and INV_SECONDARY_INVENTORIES_VL describe the physical subinventory/locator structure
  that on-hand and transaction rows are stored against
INV_ORG_PARAMETERS.ORGANIZATION_ID holds the inventory-org-level configuration referenced by all of the above
INV_ORG_PARAMETERS_V is INV_ORG_PARAMETERS filtered to inventory-enabled orgs only — join the same way, just a narrower row set
```

**Inventory Management — item categories, reservations, and transfer orders:**

```
EGP_ITEM_CAT_ASSIGNMENTS.(INVENTORY_ITEM_ID, ORGANIZATION_ID) → EGP_SYSTEM_ITEMS_B (which item is categorized)
EGP_ITEM_CAT_ASSIGNMENTS.CATEGORY_ID → EGP_CATEGORIES_B.CATEGORY_ID (→ EGP_CATEGORIES_TL for the translated name)
EGP_ITEM_CAT_ASSIGNMENTS.CATEGORY_SET_ID → EGP_CATEGORY_SETS_B.CATEGORY_SET_ID (→ EGP_CATEGORY_SETS_TL for the translated name)
  -- a category only means something in the context of which category SET it's assigned under (e.g. "Product Type" vs "Sales Class")
EGO_ITEM_EFF_B.(INVENTORY_ITEM_ID, ORGANIZATION_ID, CATEGORY_CODE, CONTEXT_CODE) → item extended-flexfield attribute values,
  a separate mechanism from category assignment above (custom item attributes, not a category)

INV_RESERVATIONS.(INVENTORY_ITEM_ID, ORGANIZATION_ID) → EGP_SYSTEM_ITEMS_B / INV_ONHAND_QUANTITIES_DETAIL
INV_RESERVATIONS.DEMAND_SOURCE_LINE_ID / DEMAND_SOURCE_HEADER_ID → resolve the demand side via INV_RESERVATIONS_DEMAND_V
  rather than joining raw to DOO_LINES_ALL/DOO_HEADERS_ALL directly
INV_LOT_NUMBERS.(INVENTORY_ITEM_ID, ORGANIZATION_ID, LOT_NUMBER) → lot-level attributes (expiration, grade, status) referenced
  by INV_ONHAND_QUANTITIES_DETAIL.LOT_NUMBER, INV_RESERVATIONS.LOT_NUMBER, and transaction rows generally

INV_TRANSFER_ORDER_HEADERS.HEADER_ID = INV_TRANSFER_ORDER_LINES.HEADER_ID
INV_TRANSFER_ORDER_LINES.(SOURCE_ORGANIZATION_ID, DESTINATION_ORGANIZATION_ID) → INV_ORG_PARAMETERS.ORGANIZATION_ID (both ends)
INV_MATERIAL_TXNS_TEMP / INV_TRANSACTION_LOTS_TEMP are in-flight staging rows for a transaction still being processed —
  they feed INV_MATERIAL_TXNS / INV_TRANSACTION_LOT_NUMBERS respectively once the transaction commits, then are deleted
INV_SALES_ORDERS.SALES_ORDER_ID is Inventory's own small demand-side cross-reference row, not a copy of order line detail —
  for actual order/item/quantity/pricing detail, join through to DOO_HEADERS_ALL/DOO_LINES_ALL instead
```

**Manufacturing — work definition (the "recipe") → work order (the actual build) → resource actuals:**

```
WIS_WORK_DEFINITIONS.WORK_DEFINITION_ID = WIS_WD_OPERATIONS_B.WORK_DEFINITION_ID
WIS_WD_OPERATIONS_B.WD_OPERATION_ID = WIS_WD_OPERATION_RESOURCES.WD_OPERATION_ID
WIS_WD_OPERATION_RESOURCES.RESOURCE_ID = WIS_RESOURCES_B.RESOURCE_ID
  -- this chain is the PLANNED resource load: how much of which resource an operation in the recipe calls for

WIE_WORK_ORDERS_B.(WORK_DEFINITION_ID, WORK_DEFINITION_VERSION_ID) → WIS_WORK_DEFINITIONS
  -- a work order is a specific instance of building against a work-definition "recipe"
WIE_RESOURCE_TRANSACTIONS.(WORK_ORDER_ID, WD_OPERATION_ID, RESOURCE_ID) → WIE_WORK_ORDERS_B / WIS_WD_OPERATION_RESOURCES / WIS_RESOURCES_B
  -- this is the ACTUALS counterpart to the planned chain above; a newly planned work order legitimately has
  -- no rows here yet, so LEFT JOIN rather than INNER JOIN when reporting planned vs. actual side by side
```

**Cost Management — item cost by cost type (gap: see the Cost Management note under the conventions below before relying on this one):**

```
CST_ITEM_COST_DETAILS.(INVENTORY_ITEM_ID, ORGANIZATION_ID, COST_TYPE_ID) → EGP_SYSTEM_ITEMS_B / INV_ORG_PARAMETERS / CST_COST_TYPES
  -- one item/org typically has MULTIPLE rows here, one per cost element (material, overhead, resource, ...) —
  -- summing to a single unit cost requires grouping by item/org/cost type, not just filtering to one row
CST_COST_TYPES.DEFAULT_COST_TYPE_FLAG (or tenant-specific default marker) → resolves "the" current default cost type
  to filter CST_ITEM_COST_DETAILS down to a single per-item unit cost
CST_COST_GROUP_ACCOUNTS.COST_GROUP_ID → CST_COST_GROUPS.COST_GROUP_ID → GL account combinations for that cost group's transactions
  -- see the gap note in that file: this table's real presence/shape in current Fusion Cloud is unconfirmed;
  -- Fusion's redesigned Cost Accounting model may expose CST_VAL_UNIT_COMBINATIONS/CST_VAL_UNIT_DETAILS instead
```

**General Ledger — chart of accounts and balances:**

```
GL_CODE_COMBINATIONS.CODE_COMBINATION_ID = GL_BALANCES.CODE_COMBINATION_ID
GL_CODE_COMBINATIONS.SEGMENTn (flexfield segments, e.g. SEGMENT1 = company, SEGMENT2 = cost center, etc.
  — the actual segment-to-meaning mapping is chart-of-accounts-specific, not fixed by Oracle)
  → FND_FLEX_VALUES_VL.FLEX_VALUE  (join on the segment value and the value set assigned to that segment/structure
    — there is no single direct FK column; the value set id comes from the key flexfield structure definition)
GL_BALANCES.(LEDGER_ID, CURRENCY_CODE, PERIOD_NAME, ACTUAL_FLAG) — composite key alongside CODE_COMBINATION_ID;
  an account's balance for a period is BEGIN_BALANCE_DR - BEGIN_BALANCE_CR + PERIOD_NET_DR - PERIOD_NET_CR
GL_BALANCES.LEDGER_ID → GL_LEDGERS.LEDGER_ID   (currency, chart of accounts, calendar, accounting method for the ledger)
GL_BALANCES.PERIOD_NAME → GL_PERIODS.(PERIOD_SET_NAME, PERIOD_NAME)   (resolves the date range; period OPEN/CLOSED status
  is a separate concern living in GL_PERIOD_STATUSES, not on GL_PERIODS itself)
```

**Receivables — invoice → line → GL distribution → tax line:**

```
RA_CUSTOMER_TRX_ALL.CUSTOMER_TRX_ID = RA_CUSTOMER_TRX_LINES_ALL.CUSTOMER_TRX_ID
RA_CUSTOMER_TRX_LINES_ALL.CUSTOMER_TRX_LINE_ID = RA_CUST_TRX_LINE_GL_DIST_ALL.CUSTOMER_TRX_LINE_ID
RA_CUST_TRX_LINE_GL_DIST_ALL.CODE_COMBINATION_ID → GL_CODE_COMBINATIONS.CODE_COMBINATION_ID
  (this is how an AR invoice line's revenue/receivable amount lands on a GL account)
RA_CUSTOMER_TRX_LINES_ALL.TAX_LINE_ID → ZX_LINES.TAX_LINE_ID   (for LINE_TYPE = 'TAX' rows)
ZX_LINES.TAX_RATE_ID → ZX_RATES_B.TAX_RATE_ID   (the rate percentage/jurisdiction/effective dates behind a calculated tax amount)
RA_CUSTOMER_TRX_ALL.BATCH_ID → RA_BATCH_SOURCES_ALL.BATCH_SOURCE_ID   (transaction source / numbering rules)
```

**Receivables — Trading Community Architecture (party → account → site → site use):**

```
HZ_PARTIES.PARTY_ID = HZ_PARTY_SITES.PARTY_ID
HZ_PARTY_SITES.LOCATION_ID = HZ_LOCATIONS.LOCATION_ID
HZ_PARTIES.PARTY_ID = HZ_CUST_ACCOUNTS.PARTY_ID
HZ_CUST_ACCOUNTS.CUST_ACCOUNT_ID = HZ_CUST_ACCT_SITES_ALL.CUST_ACCOUNT_ID
HZ_CUST_ACCT_SITES_ALL.PARTY_SITE_ID = HZ_PARTY_SITES.PARTY_SITE_ID
HZ_CUST_ACCT_SITES_ALL.CUST_ACCT_SITE_ID = HZ_CUST_SITE_USES_ALL.CUST_ACCT_SITE_ID

RA_CUSTOMER_TRX_ALL.BILL_TO_CUSTOMER_ID → HZ_CUST_ACCOUNTS.CUST_ACCOUNT_ID
RA_CUSTOMER_TRX_ALL.BILL_TO_SITE_USE_ID → HZ_CUST_SITE_USES_ALL.SITE_USE_ID   (same pattern for SHIP_TO_*/SOLD_TO_*)
HR_ALL_ORGANIZATION_UNITS_TL.ORGANIZATION_ID → business-unit/legal-entity org id columns elsewhere
  (e.g. RA_CUSTOMER_TRX_LINES_ALL.WAREHOUSE_ID resolves through HR_ORGANIZATIONS, of which this is the translated name view)
```

## Data model conventions worth knowing before writing SQL

- **`_ALL` suffix** marks multi-org tables — a row belongs to a specific business unit (`PRC_BU_ID`, `REQUISITION_BU_ID`, `ORG_ID`, etc.), and production queries are normally run through org-secured views rather than the base table directly.
- **`_B` / `_TL` pairs** (e.g. `PO_DOCUMENT_TYPES_ALL_B`, `PO_LINE_TYPES_B`, `INV_SECONDARY_INVENTORIES`) split base attributes (`_B`) from translated/language-specific text (`_TL`). Join on the same ID column plus `LANGUAGE = USERENV('LANG')` when you need display names.
- **Legacy EBS naming persists in Fusion for Procurement.** Column names like `VENDOR_ID` and `VENDOR_SITE_ID` still mean "supplier" and "supplier site" even though the Fusion UI says "Supplier" everywhere — this is intentional, not a documentation error.
- **But Inventory Management tables DID get renamed**: the item master moved from legacy `MTL_SYSTEM_ITEMS_B` to `EGP_SYSTEM_ITEMS_B` (Product Information Management), and several transactional inventory tables moved from `MTL_` to `INV_` (e.g. `MTL_ONHAND_QUANTITIES_DETAIL` → `INV_ONHAND_QUANTITIES_DETAIL`). Don't assume legacy `MTL_` names still resolve in current Fusion.
- **`WSH_TRIPS`/`WSH_TRIP_STOPS` don't exist in Fusion Cloud.** They were legacy EBS Shipping Execution tables; Fusion shifted trip/load orchestration toward transportation-management-integration fields on `WSH_NEW_DELIVERIES` (`TP_SHIPMENT_NUMBER`, `LOAD_ID`) instead. `WSH_CARRIERS` and `WSH_TRANSIT_TIMES` are included here as the closest still-relevant Shipping reference tables.
- **DOO = Distributed Order Orchestration**, the engine behind Oracle Fusion Order Management. A "sales order" is a `DOO_HEADERS_ALL` row; a "fulfillment line" (`DOO_FULFILL_LINES_ALL`) is the unit that actually gets shipped/invoiced/tracked — one order line can split into multiple fulfillment lines.
- **`PO_AGENTS`** is flagged obsolete in Oracle's own docs, superseded by `PO_AGENT_ASSIGNMENTS` / `PO_AGENT_ACCESSES`. It's included here because `PO_HEADERS_ALL.AGENT_ID` still references it, but check the newer tables if you need current buyer-security logic.
- **`RCV_SHIPMENT_LINES` vs `RCV_TRANSACTIONS`**: shipment lines hold the current state of a receipt line; transactions hold the full history of every receiving action (receive, inspect, deliver, correct, return) against it. Use `RCV_TRANSACTIONS` for auditable "what happened when" reporting, `RCV_SHIPMENT_LINES` for current on-hand/receipt-status reporting.
- **`EGP_SYSTEM_ITEMS_B` and `INV_MATERIAL_TXNS` were condensed** in this reference — the omitted columns are mostly flexfield segments and narrow attribute-tracking columns; check the source URL in each file if you need one that isn't listed.
- **Column widths matter for SQL correctness** — e.g. `VARCHAR2(1)` flag columns are typically `'Y'`/`'N'`, not booleans; `NUMBER` with a `Precision` of 18 is an ID/surrogate key, not a measure.
- **`_ALL` suffix in Financials/Receivables means the same thing it does in Procurement** — `RA_CUSTOMER_TRX_ALL`, `RA_CUSTOMER_TRX_LINES_ALL`, `RA_BATCH_SOURCES_ALL`, `RA_CUST_TRX_LINE_GL_DIST_ALL`, and the `HZ_CUST_ACCT_SITES_ALL`/`HZ_CUST_SITE_USES_ALL` tables are all multi-org; there's an `ORG_ID` (business unit) column on the AR tables enforcing that security boundary.
- **`GL_CODE_COMBINATIONS.SEGMENT1`-`SEGMENT30`** hold the actual chart-of-accounts segment values (company, cost center, account, etc.) — which segment number maps to which business meaning is defined per chart of accounts structure, not fixed by Oracle. `CONCATENATED_SEGMENTS` gives the ready-to-display dash-delimited account string, so prefer that over manually concatenating segments when you just need a label.
- **Trading Community Architecture (TCA) is a shared, cross-module party model** — `HZ_PARTIES` is the identity anchor for customers, suppliers, contacts, and banks alike; the module-specific tables (`HZ_CUST_ACCOUNTS` for customers, `POZ_SUPPLIERS` for suppliers — see the `suppliers/` folder) only add the role-specific attributes on top. Don't expect to find customer- or supplier-specific columns directly on `HZ_PARTIES`.
- **`HZ_PARTIES` in this reference is a known gap** — Oracle's own documentation page for this specific table could not be reliably fetched (see the note in that file). Re-verify its column list against a live instance before treating it as ground truth, unlike every other file in this reference.
- **`RA_BATCH_SOURCES_ALL`'s primary key is `BATCH_SOURCE_SEQ_ID`, not `BATCH_SOURCE_ID`** — easy to get backwards since `BATCH_SOURCE_ID` is the column everything else actually joins to (it's the stable business identifier). Both are present and not-null on every row.
- **AR tax detail lives in `ZX_LINES`, not on the AR tables themselves** — Oracle Fusion Tax ("ZX") is a shared tax engine used by Receivables, Payables, and other subledgers; `RA_CUSTOMER_TRX_LINES_ALL.TAX_LINE_ID` is the only column tying an AR transaction line to its calculated tax detail.
- **`FND_FLEX_VALUES_VL` and `HR_ALL_ORGANIZATION_UNITS_TL` are common/shared reference views**, not Financials- or HCM-specific — they come up constantly in Financials reporting (flexfield value descriptions and organization-name lookups, respectively), but they don't belong conceptually to GL or AR. The same is true of the newer `FND_LOOKUP_VALUES`/`FND_VS_VALUES_VL`/`FND_TERRITORIES_VL`/`HR_ORGANIZATION_UNITS_F_TL`/`PER_PERSON_NAMES_F` additions in `common/`.
- **`FND_LOOKUP_VALUES` has no built-in language filter** — unlike most Fusion lookup/translation tables, its own SQL doesn't restrict to `LANGUAGE = USERENV('LANG')`, so a naive join returns one row per language. Filter explicitly or you'll get duplicate rows.
- **`HR_ORGANIZATION_UNITS_F_TL` and `HR_ALL_ORGANIZATION_UNITS_TL` are two different tables**, both translated organization-name lookups but from different eras of Oracle's org data model (the `_F_TL` one is date-effective and appears to cover a broader "Organization" model — divisions, departments, etc. — while `_ALL_..._TL` serves the legacy business-unit/legal-entity model). Don't assume they're interchangeable or that one supersedes the other without checking which one a specific tenant's org actually lives in.
- **`EGP_SYSTEM_ITEMS_B` / `EGP_SYSTEM_ITEMS_VL` / `EGP_SYSTEM_ITEMS_V` are three different objects**, not typos of each other: `_B` is the base item table, `_VL` is a translated view joined to it (see the note in `EGP_SYSTEM_ITEMS_B.md`), and `_V` is a further view variant with its own org-resolution/security shape (documented here from a substitute page, see the gap note — verify the exact projection against a live tenant).
- **A category only means something in the context of its category SET** — `EGP_CATEGORIES_B`/`_TL` (the category) and `EGP_CATEGORY_SETS_B`/`_TL` (the named grouping, e.g. "Product Type" or "Sales Class") are separate master tables; `EGP_ITEM_CAT_ASSIGNMENTS` is the many-to-many join that ties an item to a category within a specific set. Don't try to interpret a `CATEGORY_ID` without also knowing its `CATEGORY_SET_ID`.
- **Manufacturing has two parallel table families that are easy to confuse**: `WIS_*` (Work Information/Instruction Structure — the reusable work-DEFINITION "recipe": `WIS_WORK_DEFINITIONS`/`WIS_WD_OPERATIONS_B`/`WIS_WD_OPERATION_RESOURCES`/`WIS_RESOURCES_B`) versus `WIE_*` (Work Information Execution — the actual work ORDER and its real resource usage: `WIE_WORK_ORDERS_B`/`WIE_RESOURCE_TRANSACTIONS`). A work order references a work definition; it doesn't duplicate the recipe, so planned-vs-actual reporting means joining across both families, not picking one.
- **Cost Management (`CST_*`) is the shakiest module in this reference**. `CST_ITEM_COST_DETAILS`, `CST_COST_TYPES`, and `CST_COST_GROUP_ACCOUNTS` are real EBS table names with no confirmed Fusion Cloud SCM documentation page found after checking 13 releases; Fusion's current Cost Accounting model may use `CST_VAL_UNIT_COMBINATIONS`/`CST_VAL_UNIT_DETAILS`/`CST_COST_PROFILES_B` instead. Verify which generation of table names your target tenant actually exposes before writing production SQL against any file in `cost-management/`.
- **Custom-object tables (`*_REF_ENTITIES`, e.g. `ZCA_REF_ENTITIES`, `SVC_REF_ENTITIES`) don't have one universal column list** — the same generic, EAV-style table (an `ID`/`RECORD_NAME` plus generic `EXTN_ATTRIBUTE_CHARnnn`/`_NUMBERnnn`/etc. extension slots) backs a different Application Composer custom object per tenant, filtered by an `ATTRIBUTE_CATEGORY`-style discriminator. Treat any column list for one of these as illustrative of the shape, not as ground truth for what a specific tenant's custom object actually stores — verify against that tenant's own object definition.
