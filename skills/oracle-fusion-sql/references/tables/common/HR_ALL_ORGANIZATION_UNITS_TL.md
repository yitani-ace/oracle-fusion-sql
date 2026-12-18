# HR_ALL_ORGANIZATION_UNITS_TL

**Module:** Human Capital Management (referenced from Financials for organization-name lookups)
**Object type:** VIEW
**Schema:** FUSION
**Object owner:** PER
**Source:** Oracle Fusion Cloud HCM (Release: FA Latest — this guide's URLs are evergreen/not release-versioned) — https://docs.oracle.com/en/cloud/saas/human-resources/oedmh/hrallorganizationunitstl-3551.html

## Description
Translated (language-specific) name/title view over the effective-dated `hr_organization_units_f_tl` table, filtered to the row currently in effect (`TRUNC(SYSDATE)` between the effective start/end dates). Used across Financials reports whenever a business unit, legal entity, or other HR-modeled organization's display name is needed for the current session's language — e.g. resolving `WAREHOUSE_ID`/`ORG_ID`-style organization references on AR transaction tables into a readable name.

**Caution:** the source documentation page did not publish per-column datatype/length/precision/not-null detail (only column names), despite an explicit request for that data. The underlying query below is fully verbatim; the column list is complete (11 columns) but names-only — confirm actual datatypes against a live instance if precision matters.

## Primary Key
Not stated in the source documentation. `ORGANIZATION_ID` + `LANGUAGE` is the natural unique key for a translated row.

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| ORGANIZATION_ID | — | | | | Organization identifier. |
| LANGUAGE | — | | | | Language code of this translated row. |
| SOURCE_LANG | — | | | | Source language the translation was derived from. |
| NAME | — | | | | Organization name, in LANGUAGE. |
| TITLE | — | | | | Organization title, in LANGUAGE. |
| LAST_UPDATE_DATE | — | | | | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | — | | | | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | — | | | | Who column: indicates the session login associated to the user who last updated the row. |
| CREATED_BY | — | | | | Who column: indicates the user who created the row. |
| CREATION_DATE | — | | | | Who column: indicates the date and time of the creation of the row. |
| OBJECT_VERSION_NUMBER | — | | | | Used to implement optimistic locking. |

## Underlying Query
```sql
SELECT
  organization_id
  ,language
  ,source_lang
  ,name
  ,title
  ,last_update_date
  ,last_updated_by
  ,last_update_login
  ,created_by
  ,creation_date
  ,object_version_number
FROM
  hr_organization_units_f_tl
WHERE trunc(sysdate) BETWEEN
  effective_start_date AND effective_end_date
```
