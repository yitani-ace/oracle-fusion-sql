# FND_VS_VALUES_VL

**Module:** Common Features / Applications Common (Value Sets)
**Object type:** VIEW
**Schema:** FUSION
**Object owner:** FND
**Source:** Oracle Fusion Cloud Applications Common 26A — https://docs.oracle.com/en/cloud/saas/applications-common/26a/oedma/fndvsvaluesvl-5974.html (Doc ID G46639-01)

## Description
`FND_VS_VALUES_VL` is the translated view over the base `FND_VS_VALUES_B` table, joined to `FND_VS_VALUES_TL` and filtered to the current session language (`T.LANGUAGE = USERENV('LANG')`). It is the generic value-set-values table that backs Oracle Fusion's "Manage Value Sets" framework — the same value-set engine that feeds LOV/parameter dropdowns broadly across Fusion (BI Publisher report parameters, Application Composer/page-level LOVs, workflow rule conditions, approval-rule value lists, and any other UI field defined against a value set), keyed by `VALUE_SET_ID` + `VALUE_ID`.

This is the general-purpose sibling of `FND_FLEX_VALUES_VL` (already documented elsewhere in this reference) — the two should not be confused. `FND_FLEX_VALUES_VL` is specific to flexfield-segment value sets (chart-of-accounts segments, descriptive/key flexfield segment values) and is queried through the flexfield APIs. `FND_VS_VALUES_VL` is the broader value-set-values table underlying *any* value set — whether or not a flexfield is attached to it — including simple independent, dependent, table-validated, and format-only value sets used purely as report/page parameter LOVs. Each row is one value in a value set: `VALUE` (or `VALUE_NUMBER`/`VALUE_DATE`/`VALUE_TIMESTAMP` for typed value sets) holds the stored value, `INDEPENDENT_VALUE`/`INDEPENDENT_VALUE_NUMBER`/`INDEPENDENT_VALUE_DATE`/`INDEPENDENT_VALUE_TIMESTAMP` hold the parent value for dependent value sets, `TRANSLATED_VALUE` and `DESCRIPTION` are the translated display columns, and `ENABLED_FLAG`/`START_DATE_ACTIVE`/`END_DATE_ACTIVE` control availability.

**Caution:** the source documentation page for this view does not publish per-column datatype/length/precision/not-null detail, and does not publish Oracle comment text for any column — only the column names and the view's defining SQL are shown (the same gap documented for `FND_FLEX_VALUES_VL` and `HR_ALL_ORGANIZATION_UNITS_TL` in this reference, and consistent with the pattern also confirmed for `FND_TERRITORIES_VL` and `FND_LOOKUP_VALUES` in this same batch). The underlying SELECT list is fully verbatim and gives a complete, reliable column list. Given the raw column count (~105, dominated by three homogeneous descriptive-flexfield attribute ranges), the `ATTRIBUTE1`-`ATTRIBUTE50`, `FLEX_VALUE_ATTRIBUTE1`-`FLEX_VALUE_ATTRIBUTE20`, and `CUSTOM_VALUE_ATTRIBUTE1`-`CUSTOM_VALUE_ATTRIBUTE10` ranges are each collapsed into a single summary row below (following the same collapsing convention `FND_FLEX_VALUES_VL` uses for its own `ATTRIBUTE1`-`ATTRIBUTE50` range) rather than fully condensed/dropped — every column is still accounted for, just grouped. The "Comments" below are this reference's own plain-language description of each column's evident purpose, not verbatim Oracle text.

## Primary Key
Not stated in the source documentation. `VALUE_ID` is the natural unique identifier for a value row within a value set.

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| ROW_ID | — | | | | ROWID pseudo-column carried through from the base table row. |
| VALUE_ID | — | | | | Unique identifier for this value row. |
| VALUE_SET_ID | — | | | | Identifies the value set this value belongs to. |
| VALUE | — | | | | The stored character value. |
| VALUE_NUMBER | — | | | | The stored value for a numeric-typed value set. |
| VALUE_DATE | — | | | | The stored value for a date-typed value set. |
| VALUE_TIMESTAMP | — | | | | The stored value for a timestamp-typed value set. |
| INDEPENDENT_VALUE | — | | | | The parent/independent character value this dependent value is keyed off. |
| INDEPENDENT_VALUE_NUMBER | — | | | | The parent/independent value for numeric-typed independent value sets. |
| INDEPENDENT_VALUE_DATE | — | | | | The parent/independent value for date-typed independent value sets. |
| INDEPENDENT_VALUE_TIMESTAMP | — | | | | The parent/independent value for timestamp-typed independent value sets. |
| ENABLED_FLAG | — | | | | Indicates whether the value is currently enabled for use. |
| START_DATE_ACTIVE | — | | | | Date from which the value is active. |
| END_DATE_ACTIVE | — | | | | Date after which the value is no longer active. |
| SORT_ORDER | — | | | | Display sort order for the value. |
| ATTRIBUTE_CATEGORY | — | | | | Descriptive Flexfield: structure definition of the user descriptive flexfield. |
| ATTRIBUTE1-ATTRIBUTE50 | — | | | | Descriptive Flexfield: 50 generic segment columns for value-set-specific attributes. |
| SUMMARY_FLAG | — | | | | Indicates a summary (parent/rollup) value. |
| FLEX_VALUE_ATTRIBUTE1-FLEX_VALUE_ATTRIBUTE20 | — | | | | Generic attribute columns retained for flexfield-value-set compatibility/interop. |
| CUSTOM_VALUE_ATTRIBUTE1-CUSTOM_VALUE_ATTRIBUTE10 | — | | | | Generic attribute columns available for custom value-set extensions. |
| EXTERNAL_DATA_SOURCE | — | | | | Identifies an external data source backing this value, for externally sourced value sets. |
| CREATION_DATE | — | | | | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | — | | | | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | — | | | | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | — | | | | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | — | | | | Who column: indicates the session login associated to the user who last updated the row. |
| TRANSLATED_VALUE | — | | | | Translated display value (from `FND_VS_VALUES_TL`). |
| DESCRIPTION | — | | | | Translated description of the value (from `FND_VS_VALUES_TL`). |

## View Definition
```sql
SELECT
  B.ROWID ROW_ID,
  B.VALUE_ID,
  B.VALUE_SET_ID,
  B.VALUE,
  B.VALUE_NUMBER,
  B.VALUE_DATE,
  B.VALUE_TIMESTAMP,
  B.INDEPENDENT_VALUE,
  B.INDEPENDENT_VALUE_NUMBER,
  B.INDEPENDENT_VALUE_DATE,
  B.INDEPENDENT_VALUE_TIMESTAMP,
  B.ENABLED_FLAG,
  B.START_DATE_ACTIVE,
  B.END_DATE_ACTIVE,
  B.SORT_ORDER,
  B.ATTRIBUTE_CATEGORY,
  B.ATTRIBUTE1 ... B.ATTRIBUTE50,
  B.SUMMARY_FLAG,
  B.FLEX_VALUE_ATTRIBUTE1 ... B.FLEX_VALUE_ATTRIBUTE20,
  B.CUSTOM_VALUE_ATTRIBUTE1 ... B.CUSTOM_VALUE_ATTRIBUTE10,
  B.EXTERNAL_DATA_SOURCE,
  B.CREATION_DATE,
  B.CREATED_BY,
  B.LAST_UPDATE_DATE,
  B.LAST_UPDATED_BY,
  B.LAST_UPDATE_LOGIN,
  T.TRANSLATED_VALUE,
  T.DESCRIPTION
FROM FND_VS_VALUES_B B, FND_VS_VALUES_TL T
WHERE B.VALUE_ID = T.VALUE_ID
AND T.LANGUAGE = USERENV('LANG')
```

Note: the `B.ATTRIBUTE1 ... B.ATTRIBUTE50`, `B.FLEX_VALUE_ATTRIBUTE1 ... B.FLEX_VALUE_ATTRIBUTE20`, and `B.CUSTOM_VALUE_ATTRIBUTE1 ... B.CUSTOM_VALUE_ATTRIBUTE10` ranges above abbreviate the fully-enumerated column lists confirmed from the source page (every individual `ATTRIBUTEn`/`FLEX_VALUE_ATTRIBUTEn`/`CUSTOM_VALUE_ATTRIBUTEn` column is genuinely present and was verified one-by-one against the page's SQL — none were guessed).
