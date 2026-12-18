# FND_FLEX_VALUES_VL

**Module:** Common Features / Applications Common (Flexfields)
**Object type:** VIEW
**Schema:** FUSION
**Object owner:** FND
**Source:** Oracle Fusion Cloud Applications Common 25C — https://docs.oracle.com/en/cloud/saas/applications-common/25c/oedma/fndflexvaluesvl-5621.html

## Description
`FND_FLEX_VALUES_VL` is the translated view over the base `FND_FLEX_VALUES` table, joining in `FND_FLEX_VALUES_TL` for the current session language. It stores the individual segment values defined for a flexfield value set — for example, the list of valid values for a GL chart-of-accounts segment (used in GL reporting to translate `GL_CODE_COMBINATIONS.SEGMENTn` values into human-readable descriptions via `FLEX_VALUE_MEANING`/`DESCRIPTION`).

**Caution:** the source documentation page for this view did not publish per-column datatype/length/precision/not-null detail (only column names), despite two separate fetch attempts with an explicit request for that data. The view definition SQL below is fully verbatim and reliable; the column list is complete (73 columns), but treat the "Columns" table as names-only — confirm actual datatypes against a live instance if precision matters for your query (e.g. numeric comparisons on `FLEX_VALUE_ID`).

## Primary Key
Not stated in the source documentation. `FLEX_VALUE_ID` is the natural unique identifier for a value row within a value set.

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| ROW_ID | — | | | | |
| FLEX_VALUE_SET_ID | — | | | | Identifies the flexfield value set this value belongs to. |
| FLEX_VALUE_ID | — | | | | Unique identifier for this value row. |
| FLEX_VALUE | — | | | | The actual segment value (e.g. a GL segment code). |
| ENABLED_FLAG | — | | | | Whether the value is currently enabled for use. |
| START_DATE_ACTIVE | — | | | | Date from which the value is active. |
| END_DATE_ACTIVE | — | | | | Date after which the value is no longer active. |
| SUMMARY_FLAG | — | | | | Indicates a summary (parent/rollup) value. |
| PARENT_FLEX_VALUE_LOW | — | | | | Low end of the range for a summary value's children. |
| PARENT_FLEX_VALUE_HIGH | — | | | | High end of the range for a summary value's children. |
| STRUCTURED_HIERARCHY_LEVEL | — | | | | Hierarchy level for structured value sets. |
| HIERARCHY_LEVEL | — | | | | Hierarchy level. |
| COMPILED_VALUE_ATTRIBUTES | — | | | | Internal compiled attribute string. |
| VALUE_CATEGORY | — | | | | Category classification for the value. |
| ATTRIBUTE1-ATTRIBUTE50 | — | | | | Descriptive Flexfield: 50 generic segment columns for value-set-specific attributes. |
| ATTRIBUTE_SORT_ORDER | — | | | | Sort order for display. |
| FLEX_VALUE_MEANING | — | | | | Translated display meaning of the value (from FND_FLEX_VALUES_TL). |
| DESCRIPTION | — | | | | Translated description of the value (from FND_FLEX_VALUES_TL). |
| CREATION_DATE | — | | | | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | — | | | | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | — | | | | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | — | | | | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | — | | | | Who column: indicates the session login associated to the user who last updated the row. |

## View Definition
```sql
SELECT B.ROW_ID, B.FLEX_VALUE_SET_ID, B.FLEX_VALUE_ID, B.FLEX_VALUE,
       B.ENABLED_FLAG, B.START_DATE_ACTIVE, B.END_DATE_ACTIVE,
       B.SUMMARY_FLAG, B.PARENT_FLEX_VALUE_LOW, B.PARENT_FLEX_VALUE_HIGH,
       B.STRUCTURED_HIERARCHY_LEVEL, B.HIERARCHY_LEVEL,
       B.COMPILED_VALUE_ATTRIBUTES, B.VALUE_CATEGORY, B.ATTRIBUTE1...B.ATTRIBUTE50,
       B.ATTRIBUTE_SORT_ORDER, B.CREATION_DATE, B.CREATED_BY,
       B.LAST_UPDATE_DATE, B.LAST_UPDATED_BY, B.LAST_UPDATE_LOGIN,
       T.FLEX_VALUE_MEANING, T.DESCRIPTION
FROM FND_FLEX_VALUES B, FND_FLEX_VALUES_TL T
WHERE B.FLEX_VALUE_ID = T.FLEX_VALUE_ID
AND T.LANGUAGE = USERENV('LANG')
```
