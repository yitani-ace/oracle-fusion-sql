# EGP_CATEGORIES_TL

**Module:** Product Information Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** EGP
**Source:** Oracle Fusion Cloud SCM 25C — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25c/oedsc/egpcategoriestl-29125.html

## Description
EGP_CATEGORIES_TL is the translated companion table to `EGP_CATEGORIES_B`, following the standard Oracle Fusion `_B`/`_TL` split: the base table holds language-independent category attributes (flags, codes, flexfields), while this table holds the one translatable attribute set per language — `CATEGORY_NAME` and `DESCRIPTION`. There is one row per `CATEGORY_ID` for every installed language; `LANGUAGE` identifies which language a row's text is in, and `SOURCE_LANG` identifies the language the text was originally authored in (used to detect rows that still need re-translation after a source-language edit). Join to `EGP_CATEGORIES_B` on `CATEGORY_ID`, and filter `LANGUAGE = USERENV('LANG')` to get the current session's language — this is exactly what the companion view `EGP_CATEGORIES_VL` does.

## Primary Key
| Name | Columns |
| --- | --- |
| EGP_CATEGORIES_TL_PK | CATEGORY_ID, LANGUAGE |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| CATEGORY_ID | NUMBER | | 18 | Yes | Category an item is assigned to when during new item creation. |
| LANGUAGE | VARCHAR2 | 4 | | Yes | Indicates the code of the language into which the contents of the translatable columns are translated. |
| SOURCE_LANG | VARCHAR2 | 4 | | Yes | Indicates the code of the language in which the contents of the translatable columns were originally created. |
| CATEGORY_NAME | VARCHAR2 | 250 | | Yes | Translatable name of the category. |
| DESCRIPTION | VARCHAR2 | 240 | | No | Translatable description of the category. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. Incremented on each update and compared to detect concurrent modifications. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | No | Who column: indicates the session login associated to the user who last updated the row. |
