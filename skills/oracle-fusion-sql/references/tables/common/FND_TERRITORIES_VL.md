# FND_TERRITORIES_VL

**Module:** Common Features / Applications Common (Geographies)
**Object type:** VIEW
**Schema:** FUSION
**Object owner:** FND
**Source:** Oracle Fusion Cloud Applications Common 26A — https://docs.oracle.com/en/cloud/saas/applications-common/26a/oedma/fndterritoriesvl-3969.html (Doc ID G46639-01)

## Description
`FND_TERRITORIES_VL` is the translated view over the base `FND_TERRITORIES_B` table, joined to `FND_TERRITORIES_TL` for the current session language. It holds Oracle Fusion's master list of countries/territories — the same list that seeds the standard "Country" choice list on addresses, tax registrations, legal-entity/bank setups, and any other UI field or BI Publisher parameter backed by the seeded `COUNTRY` value set. Each row is one ISO-recognized territory keyed by `TERRITORY_CODE`, carrying locale-formatting hints (`ADDRESS_STYLE`/`ADDRESS_VALIDATION` for address layout, `BANK_INFO_STYLE`/`BANK_INFO_VALIDATION` for bank-account formatting rules) plus `ENABLED_FLAG`/`OBSOLETE_FLAG` to control which territories are currently selectable. `TERRITORY_SHORT_NAME` and `DESCRIPTION` are the translated display columns (sourced from `FND_TERRITORIES_TL`); reports that need a country's display name for a code stored elsewhere (e.g. an address or supplier-site country column) join to this view on `TERRITORY_CODE`.

**Caution:** the source documentation page for this view does not publish per-column datatype/length/precision/not-null detail, and does not publish Oracle comment text for any column either — only the column names and the view's defining SQL are shown, confirmed across two separate fetch attempts with an explicit request for that data (the same gap documented for `FND_FLEX_VALUES_VL` and `HR_ALL_ORGANIZATION_UNITS_TL` in this reference). The column list itself is complete and reliable (21 columns, matching the view's SELECT list exactly). The "Comments" below are this reference's own plain-language description of each column's evident purpose (based on the column name and the view definition), not verbatim Oracle text — treat them as directional, and confirm exact datatypes/lengths against a live instance if precision matters.

## Primary Key
Not stated in the source documentation. `TERRITORY_CODE` is the natural unique identifier for a territory row (it is the join key used by the underlying view query).

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| ROW_ID | — | | | | ROWID pseudo-column carried through from the base table row. |
| EU_CODE | — | | | | Code indicating European Union membership/classification for the territory. |
| TERRITORY_CODE | — | | | | Unique code identifying the territory; the natural key for this view. |
| ISO_NUMERIC_CODE | — | | | | The ISO 3166-1 numeric country code. |
| ALTERNATE_TERRITORY_CODE | — | | | | An alternate/secondary code recognized for the territory. |
| NLS_TERRITORY | — | | | | The Oracle NLS territory name associated with this code. |
| ADDRESS_STYLE | — | | | | Identifies the address-formatting style used for addresses in this territory. |
| ADDRESS_VALIDATION | — | | | | Indicates the level of address validation applied for this territory. |
| BANK_INFO_STYLE | — | | | | Identifies the bank-information formatting style used for this territory. |
| BANK_INFO_VALIDATION | — | | | | Indicates the level of bank-information validation applied for this territory. |
| OBSOLETE_FLAG | — | | | | Indicates the territory is obsolete and should not be used for new setups. |
| ENABLED_FLAG | — | | | | Indicates whether the territory is currently enabled/selectable. |
| TERRITORY_SHORT_NAME | — | | | | Translated short display name of the territory (from `FND_TERRITORIES_TL`). |
| DESCRIPTION | — | | | | Translated description of the territory (from `FND_TERRITORIES_TL`). |
| ISO_TERRITORY_CODE | — | | | | The ISO 3166-1 alpha territory code. |
| CURRENCY_CODE | — | | | | The default currency code associated with the territory. |
| CREATION_DATE | — | | | | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | — | | | | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | — | | | | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | — | | | | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | — | | | | Who column: indicates the session login associated to the user who last updated the row. |

## View Definition
```sql
SELECT
  B.ROWID ROW_ID,
  B.EU_CODE,
  B.TERRITORY_CODE,
  B.ISO_NUMERIC_CODE,
  B.ALTERNATE_TERRITORY_CODE,
  B.NLS_TERRITORY,
  B.ADDRESS_STYLE,
  B.ADDRESS_VALIDATION,
  B.BANK_INFO_STYLE,
  B.BANK_INFO_VALIDATION,
  B.OBSOLETE_FLAG,
  B.ENABLED_FLAG,
  T.TERRITORY_SHORT_NAME,
  T.DESCRIPTION,
  B.ISO_TERRITORY_CODE,
  B.CURRENCY_CODE,
  B.CREATION_DATE,
  B.CREATED_BY,
  B.LAST_UPDATE_DATE,
  B.LAST_UPDATED_BY,
  B.LAST_UPDATE_LOGIN
FROM FND_TERRITORIES_TL T,
     FND_TERRITORIES_B B
WHERE B.TERRITORY_CODE = T.TERRITORY_CODE
AND T.LANGUAGE = USERENV('LANG')
```
