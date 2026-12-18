# HZ_PARTIES

**Module:** Sales, Fusion Service, and Field Service (Trading Community Architecture)
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** HZ
**Source:** could not be located at a stable docs.oracle.com URL — multiple candidate page IDs (e.g. `sales/oedms/hzparties-18816.html`, `sales/22d/oedms/hzparties-7234.html`, `sales/21d/oedms/hzparties-22688.html`, `sales/22c/oedms/hzparties-23232.html`) either 404'd or returned only the document's cover-page metadata with no table content, across repeated attempts. Column list and description below are sourced from a secondary reference instead: https://www.datafusing.com/hz-parties-table-in-oracle-fusion/

## Description
HZ_PARTIES is the central identity table in Oracle Fusion's Trading Community Architecture (TCA) for all parties — customers, suppliers, contacts, banks, and employees — managed through the party-based data model. It maintains foundational identity information (name, type, status) without storing transactional or role-specific business details; those live in separate module-specific tables (e.g. `HZ_CUST_ACCOUNTS` for customer-account attributes, `POZ_SUPPLIERS` for supplier attributes) that reference `HZ_PARTIES` through `PARTY_ID`. `HZ_PARTY_SITES.PARTY_ID` and `HZ_CUST_ACCOUNTS.PARTY_ID` both foreign-key to this table.

**Caution:** unlike the other files in this reference, the column list below is not sourced from Oracle's own column-level documentation (datatype/length/precision could not be confirmed) — it lists only the columns a secondary source calls out as commonly used. Treat this file as directional, not authoritative, and verify actual column names/types against a live Fusion instance (e.g. via the BI Publisher online query builder or SQL Developer against a sandbox) before relying on it for production SQL.

## Primary Key
| Name | Columns |
| --- | --- |
| (documented as) | PARTY_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| PARTY_ID | NUMBER | | | Yes | Primary key of the table; the global identifier for a party across Oracle Fusion. |
| PARTY_NUMBER | — | | | | A system-generated party reference number, often displayed in the UI. |
| PARTY_NAME | — | | | | The name of the person, organization, or group represented by the party. |
| PARTY_TYPE | — | | | | Identifies whether the party is an ORGANIZATION, PERSON, or GROUP. |
| STATUS | — | | | | Indicates if the party record is active or inactive. |
| CREATED_BY | — | | | | Who column: records which user or process created the party. |
| CREATION_DATE | — | | | | Who column: captures when the party record was established. |

Datatype/length/precision are not populated above because they could not be confirmed from an authoritative source in this pass — see the caution note. If you need the full, exact column list (this table has dozens of columns beyond the ones above, including person-name segments, tax reference numbers, DUNS number, and TCA "who" columns), fetch the current page from `https://docs.oracle.com/en/cloud/saas/sales/oedms/` (search the guide's table of contents for HZ_PARTIES — the page ID changes across releases) and update this file.
