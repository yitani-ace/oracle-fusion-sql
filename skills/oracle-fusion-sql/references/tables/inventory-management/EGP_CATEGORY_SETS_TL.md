# EGP_CATEGORY_SETS_TL

**Module:** Product Information Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** EGP
**Source:** Oracle Fusion Cloud SCM 25C — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25c/oedsc/egpcategorysetstl-24358.html

## Description
EGP_CATEGORY_SETS_TL is the translated companion table to `EGP_CATEGORY_SETS_B`, following the standard Oracle Fusion `_B`/`_TL` split: the base table holds language-independent catalog attributes (control flags, codes), while this table holds the one translatable attribute set per language — `CATEGORY_SET_NAME` (the catalog's display name) and `DESCRIPTION`. There is one row per `CATEGORY_SET_ID` for every installed language; `LANGUAGE` identifies which language a row's text is in, and `SOURCE_LANG` identifies the language the text was originally authored in. Join to `EGP_CATEGORY_SETS_B` on `CATEGORY_SET_ID`, and filter `LANGUAGE = USERENV('LANG')` to get the current session's language — this is exactly what the companion view `EGP_CATEGORY_SETS_VL` does.

## Primary Key
| Name | Columns |
| --- | --- |
| EGP_CATEGORY_SETS_TL_PK | CATEGORY_SET_ID, LANGUAGE |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| CATEGORY_SET_ID | NUMBER | | 18 | Yes | Unique identifier for an item catalog. |
| LANGUAGE | VARCHAR2 | 4 | | Yes | Indicates the code of the language into which the contents of the translatable columns are translated. |
| SOURCE_LANG | VARCHAR2 | 4 | | Yes | Indicates the code of the language in which the contents of the translatable columns were originally created. |
| CATEGORY_SET_NAME | VARCHAR2 | 30 | | Yes | Translatable name of the catalog. |
| DESCRIPTION | VARCHAR2 | 240 | | No | Translatable description of the catalog. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | No | Who column: indicates the session login associated to the user who last updated the row. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. This number is incremented every time the row is updated, to detect concurrent modifications. |
