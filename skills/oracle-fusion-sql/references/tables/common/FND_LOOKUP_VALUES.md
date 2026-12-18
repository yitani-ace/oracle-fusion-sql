# FND_LOOKUP_VALUES

**Module:** Common Features / Applications Common (Lookups)
**Object type:** VIEW
**Schema:** FUSION
**Object owner:** FND
**Source:** Oracle Fusion Cloud Applications Common 25D — https://docs.oracle.com/en/cloud/saas/applications-common/25d/oedma/fndlookupvalues-5688.html

## Description
`FND_LOOKUP_VALUES` is a view joining the base `FND_LOOKUP_VALUES_B` table to its translation table `FND_LOOKUP_VALUES_TL` on `LOOKUP_TYPE`, `LOOKUP_CODE`, `VIEW_APPLICATION_ID`, and `SET_ID`. Unlike the "_VL" views used elsewhere in this reference (e.g. `FND_FLEX_VALUES_VL`, `FND_VS_VALUES_VL`), this view's defining query does **not** filter to the current session language — there is no `LANGUAGE = USERENV('LANG')` predicate — so it returns one row per lookup code *per installed language*. Report SQL that only wants the current-language row must add its own `T.LANGUAGE = USERENV('LANG')` (or equivalent bind-variable) filter, or it will get duplicate rows per `LOOKUP_CODE`. (Oracle also publishes a separate, already language-filtered `FND_LOOKUP_VALUES_VL` view — not one of the tables covered in this file — for callers that want the single-row-per-code behavior without adding their own filter.)

`FND_LOOKUP_VALUES` is Oracle Fusion's generic lookup-code mechanism — the same small, static code/meaning table structure used across virtually every module to hold status codes, type codes, and flag meanings that populate LOV/parameter dropdowns and code-to-meaning translations in reports. A `LOOKUP_TYPE` groups a related set of `LOOKUP_CODE` values (e.g. a status lookup type with codes like `OPEN`/`CLOSED`); `MEANING` and `DESCRIPTION` are the translated display text for a given code. `SET_ID` scopes the lookup codes to a reference data set (for lookups that are partitioned by reference data set sharing) and `VIEW_APPLICATION_ID` identifies the registering application.

**Caution:** the source documentation page for this view does not publish per-column datatype/length/precision/not-null detail, and does not publish Oracle comment text for any column — only the column names and the view's defining SQL are shown, confirmed across two separate fetch attempts with an explicit request for that data (the same gap documented for `FND_FLEX_VALUES_VL` and `HR_ALL_ORGANIZATION_UNITS_TL` in this reference). The column list itself is complete and reliable (34 columns, matching the view's SELECT list exactly, including the 15 `ATTRIBUTE` descriptive-flexfield segments). The "Comments" below are this reference's own plain-language description of each column's evident purpose, not verbatim Oracle text.

## Primary Key
Not stated in the source documentation. The natural key is `LOOKUP_TYPE` + `LOOKUP_CODE` + `VIEW_APPLICATION_ID` + `SET_ID` + `LANGUAGE` (the join columns used by the underlying view query, plus `LANGUAGE` since each language has its own row).

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| ROW_ID | — | | | | ROWID pseudo-column carried through from the base table row. |
| LOOKUP_TYPE | — | | | | Identifies the lookup type (the code group) this value belongs to. |
| LANGUAGE | — | | | | Language code of this translated row (from `FND_LOOKUP_VALUES_TL`); this view has one row per code per language. |
| LOOKUP_CODE | — | | | | The code value within the lookup type. |
| MEANING | — | | | | Translated display meaning of the lookup code. |
| DESCRIPTION | — | | | | Translated description of the lookup code. |
| ENABLED_FLAG | — | | | | Indicates whether the lookup code is currently enabled for use. |
| START_DATE_ACTIVE | — | | | | Date from which the lookup code is active. |
| END_DATE_ACTIVE | — | | | | Date after which the lookup code is no longer active. |
| CREATED_BY | — | | | | Who column: indicates the user who created the row. |
| CREATION_DATE | — | | | | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATED_BY | — | | | | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | — | | | | Who column: indicates the session login associated to the user who last updated the row. |
| LAST_UPDATE_DATE | — | | | | Who column: indicates the date and time of the last update of the row. |
| SOURCE_LANG | — | | | | Source language the translation was derived from. |
| VIEW_APPLICATION_ID | — | | | | Identifies the application that registers/owns this lookup type; part of the natural key alongside `LOOKUP_TYPE`/`LOOKUP_CODE`. |
| TERRITORY_CODE | — | | | | Optional territory/country scoping code for the lookup value. |
| CHANGE_SINCE_LAST_REFRESH | — | | | | Internal flag used by Oracle's lookup-caching/refresh mechanism. |
| ATTRIBUTE_CATEGORY | — | | | | Descriptive Flexfield: structure definition of the user descriptive flexfield. |
| ATTRIBUTE1-ATTRIBUTE15 | — | | | | Descriptive Flexfield: 15 generic segment columns for lookup-value-specific attributes. |
| TAG | — | | | | Free-form tag/classification column for the lookup value. |
| SET_ID | — | | | | Identifies the reference data set this lookup value belongs to; part of the natural key. |

## View Definition
```sql
SELECT
  B.ROWID ROW_ID,
  B.LOOKUP_TYPE,
  T.LANGUAGE,
  B.LOOKUP_CODE,
  T.MEANING,
  T.DESCRIPTION,
  B.ENABLED_FLAG,
  B.START_DATE_ACTIVE,
  B.END_DATE_ACTIVE,
  T.CREATED_BY,
  T.CREATION_DATE,
  T.LAST_UPDATED_BY,
  T.LAST_UPDATE_LOGIN,
  T.LAST_UPDATE_DATE,
  T.SOURCE_LANG,
  B.VIEW_APPLICATION_ID,
  B.TERRITORY_CODE,
  B.CHANGE_SINCE_LAST_REFRESH,
  B.ATTRIBUTE_CATEGORY,
  B.ATTRIBUTE1, B.ATTRIBUTE2, B.ATTRIBUTE3, B.ATTRIBUTE4, B.ATTRIBUTE5,
  B.ATTRIBUTE6, B.ATTRIBUTE7, B.ATTRIBUTE8, B.ATTRIBUTE9, B.ATTRIBUTE10,
  B.ATTRIBUTE11, B.ATTRIBUTE12, B.ATTRIBUTE13, B.ATTRIBUTE14, B.ATTRIBUTE15,
  B.TAG,
  B.SET_ID
FROM FND_LOOKUP_VALUES_TL T, FND_LOOKUP_VALUES_B B
WHERE T.LOOKUP_TYPE = B.LOOKUP_TYPE
AND T.LOOKUP_CODE = B.LOOKUP_CODE
AND T.VIEW_APPLICATION_ID = B.VIEW_APPLICATION_ID
AND T.SET_ID = B.SET_ID
```

Note: this query, exactly as published, has no `LANGUAGE` filter — see the caution in the Description above.
