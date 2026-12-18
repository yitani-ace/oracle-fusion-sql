# CST_COST_GROUP_ACCOUNTS

**Module:** Cost Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** CST
**Source:** could not be located at a stable docs.oracle.com URL with a confirmed column-level definition, in either Oracle Fusion Cloud SCM's "Tables and Views for SCM" guide (oedsc — checked releases 26c, 26b, 26a, 25d, 25c, 25b, 25a, 24d, 24c, 24b, 23d, 23b, and 21d, none contain a page for this table) or Oracle's E-Business Suite Technical Reference Manual (the eTRM 12.2.2 BOM table index jumps alphabetically straight from `CST_COST_GROUPS` to `CST_COST_GROUP_ASSIGNMENTS` to `CST_COST_TYPES`, with no `CST_COST_GROUP_ACCOUNTS` entry — https://etrm.live/etrm-12.2.2/etrm.oracle.com/pls/trm1222/BOM_Tablesb350.html ). The table name itself is real and attested by Oracle Support and third-party EBS reporting tools (see Description/Caution below), but its exact column names/datatypes could not be confirmed from an authoritative source in this pass.

## Description
CST_COST_GROUP_ACCOUNTS is the Oracle E-Business Suite Costing table behind the "Accounts" region of the Cost Groups setup window (form `CSTFDCGA` — see the Oracle Support knowledge article "When is allowed to change the ACCOUNTS of a COST GROUP (CSTFDCGA)?" at https://support.oracle.com/knowledge/Oracle%20E-Business%20Suite/436698_1.html, and the Enginatics/Blitz Report "CST Cost Groups" report, which lists this table among the "Oracle EBS Tables Used" and describes it as storing "GL account assignments for the group" — https://www.enginatics.com/reports/cst-cost-groups/ ). For each cost group it stores the general ledger valuation and variance account combinations Cost Management uses when creating accounting distributions for inventory transactions costed to that group. Based on Oracle's Cost Management documentation of the Cost Groups window (https://docs.oracle.com/cd/A60725_05/html/comnls/us/cst/costgr01.htm), the accounts a cost group carries are: a **material account**, **material overhead account**, **resource account**, **outside processing account**, and (resource/department) **overhead account** — the "elemental" subinventory valuation accounts — plus an **average cost variance account** (absorbs valuation differences from transactions processed against negative on-hand inventory) and an **encumbrance account**.

The table's join key back to a cost group (and from there to the items/transactions valued by that group) is **`COST_GROUP_ID`**, which foreign-keys to `CST_COST_GROUPS.COST_GROUP_ID`. Cost Groups let an average-costing or project-manufacturing organization value the same item differently depending on which group (for example, which project, or which segment of the business) a transaction is costed against, so joining a transaction's or an on-hand row's `COST_GROUP_ID` through this table is how a report resolves which GL accounts a given item/cost-group combination will hit for accounting.

**Caution:** unlike the other files in this reference, the column list below is not sourced from Oracle's own column-level documentation (datatype/length/precision/nullability could not be confirmed for any column, including the join key) — it lists only the account fields Oracle's Cost Groups setup-window documentation describes as belonging to a cost group. Treat this file as directional only, not authoritative, and verify actual column names/types against a live instance (SQL Developer against a sandbox, or the BI Publisher/OTBI online query builder) before relying on it for production SQL. It also does not appear in Oracle Fusion Cloud SCM's current documentation at all: Fusion Cloud's redesigned Cost Accounting model replaced Cost Groups with **Valuation Units**/**Valuation Structures**, and the equivalent GL-account-combination mapping is expected to live in `CST_VAL_UNIT_COMBINATIONS` and/or `CST_VAL_UNIT_DETAILS` instead (see, for example, https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/oedsc/cstvalunitcombinations-12714.html and https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/oedsc/cstvalunitdetails-15152.html ), alongside `CST_COST_ORG_BOOKS` for cost-organization/cost-book setup. Verify against those Fusion Cloud tables first if you are working against a Fusion Cloud (not EBS) instance.

## Primary Key
| Name | Columns |
| --- | --- |
| (documented as) | COST_GROUP_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| COST_GROUP_ID | — | | | | Join key back to the cost group definition in CST_COST_GROUPS; identifies which cost group these GL accounts belong to. |
| MATERIAL_ACCOUNT | — | | | | General ledger account used to accumulate material costs for the cost group (elemental subinventory valuation account). |
| MATERIAL_OVERHEAD_ACCOUNT | — | | | | General ledger account used to accumulate material overhead/burden costs for the cost group. |
| RESOURCE_ACCOUNT | — | | | | General ledger account used to accumulate resource costs for the cost group. |
| OUTSIDE_PROCESSING_ACCOUNT | — | | | | General ledger account used to accumulate outside processing costs for the cost group. |
| OVERHEAD_ACCOUNT | — | | | | General ledger account used to accumulate resource or department overhead costs for the cost group. |
| AVERAGE_COST_VARIANCE_ACCOUNT | — | | | | General ledger account used to accumulate valuation-error balances that arise when transactions are processed against negative on-hand inventory for items in the cost group. |
| ENCUMBRANCE_ACCOUNT | — | | | | General ledger account used to hold the value of encumbrances against subinventory items in the cost group. |
| CREATED_BY / CREATION_DATE / LAST_UPDATED_BY / LAST_UPDATE_DATE / LAST_UPDATE_LOGIN | — | | | | Standard Who columns (creation/last-update audit columns); presence inferred by convention from sibling Costing tables, not individually confirmed for this table. |

Datatype/length/precision are not populated above because they could not be confirmed from an authoritative source in this pass — see the Caution note. If you need the full, exact column list, query `ALL_TAB_COLUMNS`/`ALL_CONS_COLUMNS` for `CST_COST_GROUP_ACCOUNTS` against a live EBS instance, or check whether your Fusion Cloud tenant instead exposes `CST_VAL_UNIT_COMBINATIONS` / `CST_VAL_UNIT_DETAILS` for this purpose, and update this file.
