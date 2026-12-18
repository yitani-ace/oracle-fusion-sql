# ZX_RATES_B

**Module:** Receivables (Tax)
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** ZX
**Source:** Oracle Fusion Cloud Financials 25D — https://docs.oracle.com/en/cloud/saas/financials/25d/oedmf/zxratesb-15369.html

## Description
ZX_RATES_B stores tax rates and their related attributes for multiple configuration owners. Each row stores a rate that is effective for a specific period and is applicable to a specific tax status or tax jurisdiction. This is Oracle Fusion Tax's ("ZX") rate-definition table — the base (`_B`) table holding language-independent attributes, paired with a translated `ZX_RATES_TL` table for the rate's language-specific description.

The tax configuration hierarchy this table sits in is `TAX_REGIME_CODE` → `TAX` → `TAX_STATUS_CODE` → `TAX_RATE_CODE`: a tax regime groups one or more taxes, a tax has one or more statuses (e.g. Standard, Zero-Rated, Exempt), and a status has one or more effective-dated rates. `EFFECTIVE_FROM`/`EFFECTIVE_TO` bound the date range a given `TAX_RATE_CODE` row is valid for, so multiple rows can exist for the same rate code as its rate changes over time — always filter on a transaction/tax date falling between these two columns when resolving "the rate in effect on this date." `RATE_TYPE_CODE` determines whether `PERCENTAGE_RATE` (an ad valorem rate) or `QUANTITY_RATE` (a per-`UOM_CODE`-unit rate) is populated; `RECOVERY_RULE_CODE`/`RECOVERY_TYPE_CODE` apply when the rate itself represents a recovery (reclaim) percentage rather than a charge rate. `DEFAULT_RATE_FLAG` marks the rate Oracle Fusion Tax should default onto a transaction line for the associated status/jurisdiction absent an explicit override, and `ACTIVE_FLAG` controls whether the rate is currently selectable at all. `CONTENT_OWNER_ID` is the configuration owner (party tax profile) this rate definition belongs to, since tax content can be shared globally or defined per legal entity/business unit.

`ZX_LINES.TAX_RATE_ID` and `ZX_LINES.TAX_RATE_CODE` reference this table's `TAX_RATE_ID`/`TAX_RATE_CODE` — this is how a calculated tax line on an AR invoice, AP invoice, or other transaction resolves back to the rate definition that was applied.

## Primary Key
| Name | Columns |
| --- | --- |
| ZX_RATES_B_PK | TAX_RATE_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| TAX_RATE_ID | NUMBER | | 18 | Yes | Unique identifier. |
| CONTENT_OWNER_ID | NUMBER | | 18 | Yes | Party tax profile identifier for configuration owner of this rate. |
| TAX_RATE_CODE | VARCHAR2 | 50 | | Yes | Tax rate code. |
| EFFECTIVE_FROM | DATE | | | Yes | Effective from date. |
| EFFECTIVE_TO | DATE | | | | Effective to date. |
| TAX_REGIME_CODE | VARCHAR2 | 30 | | Yes | Tax regime code for this rate. |
| TAX | VARCHAR2 | 30 | | Yes | Tax for which this rate is defined. |
| TAX_STATUS_CODE | VARCHAR2 | 30 | | | Tax status code for which this rate is defined. |
| SCHEDULE_BASED_RATE_FLAG | VARCHAR2 | 1 | | | Y or N indicates whether this rate has multiple schedules. |
| RATE_TYPE_CODE | VARCHAR2 | 30 | | | Lookup code to indicate whether this rate is a percentage rate, a quantity based rate, a schedule based rate, or a recovery rate. |
| PERCENTAGE_RATE | NUMBER | | | | Column to record rate value if this is a percentage rate. |
| QUANTITY_RATE | NUMBER | | | | Column to record rate value if this is a quantity based rate. |
| UOM_CODE | VARCHAR2 | 30 | | | Unit of measure code for this rate. This column is applicable only for quantity based rates. |
| TAX_JURISDICTION_CODE | VARCHAR2 | 30 | | | Tax jurisdiction code for which this rate is defined. |
| RECOVERY_TYPE_CODE | VARCHAR2 | 30 | | | Default recovery type code for which this rate is defined. |
| ACTIVE_FLAG | VARCHAR2 | 1 | | | Y or N indicates whether this rate is active. |
| DEFAULT_RATE_FLAG | VARCHAR2 | 1 | | | Y or N indicates whether this is the default rate code for the status or jurisdiction. |
| DEFAULT_FLG_EFFECTIVE_FROM | DATE | | | | Effective start date from which this is the default rate code for the status or jurisdiction. |
| DEFAULT_FLG_EFFECTIVE_TO | DATE | | | | Effective end date until when this is the default rate code for the status or jurisdiction. |
| DEFAULT_REC_TYPE_CODE | VARCHAR2 | 30 | | | Recovery type code for the default recovery rate code associated with this rate. This column is applicable only for status based rates. |
| DEFAULT_REC_RATE_CODE | VARCHAR2 | 50 | | | Default recovery rate code associated with this rate. This column is applicable only for status based rates. |
| OFFSET_TAX | VARCHAR2 | 30 | | | Tax of the offset rate code associated with this tax rate. |
| OFFSET_STATUS_CODE | VARCHAR2 | 30 | | | Tax status code of the offset rate code associated with this tax rate. |
| OFFSET_TAX_RATE_CODE | VARCHAR2 | 50 | | | Offset tax rate code associated with this tax rate. |
| RECOVERY_RULE_CODE | VARCHAR2 | 30 | | | Recovery rule code if this is a recovery rate. |
| DEF_REC_SETTLEMENT_OPTION_CODE | VARCHAR2 | 30 | | | Lookup code to indicate whether an input tax can be recovered when an invoice is recorded or only when the invoice is paid, and whether an output tax is due for settlement when the invoice is issued or only when the payment is received against it. |
| VAT_TRANSACTION_TYPE_CODE | VARCHAR2 | 30 | | | VAT transaction type code used to group invoices. |
| RECORD_TYPE_CODE | VARCHAR2 | 30 | | | Lookup code to indicate whether the record is migrated, seeded, or defined by the user. |
| TAX_CLASS | VARCHAR2 | 30 | | | Column to indicate whether this tax code is applicable for Procure to Pay business flows or Order to Cash business flows. Possible values are INPUT and OUTPUT. NULL indicates it is applicable to both. |
| ADJ_FOR_ADHOC_AMT_CODE | VARCHAR2 | 30 | | | Lookup code to identify whether tax rate or taxable basis is to be adjusted when tax amount is changed for tax lines with adhoc tax rate. |
| ALLOW_ADHOC_TAX_RATE_FLAG | VARCHAR2 | 1 | | | Y or N indicates whether adhoc tax rates are allowed for this tax rate. |
| SOURCE_ID | NUMBER | | 18 | | Identifier of the tax code in AR_VAT_TAX_ALL or AP_TAX_CODES_ALL of prior releases for migrated records. |
| TAXABLE_BASIS_FORMULA_CODE | VARCHAR2 | 30 | | | Formula code to determine taxable base amount. |
| INCLUSIVE_TAX_FLAG | VARCHAR2 | 1 | | | Y or N indicates whether this tax rate is tax inclusive by default. |
| TAX_INCLUSIVE_OVERRIDE_FLAG | VARCHAR2 | 1 | | | Y or N indicates whether the tax inclusive flag can be overridden at tax line level. |
| ALLOW_EXEMPTIONS_FLAG | VARCHAR2 | 1 | | | Y or N indicates if exemptions are allowed for this rate. |
| ALLOW_EXCEPTIONS_FLAG | VARCHAR2 | 1 | | | Y or N indicates if exceptions are allowed for this rate. |
| DESCRIPTION | VARCHAR2 | 240 | | | Tax rate description. |
| INPUT_IC_AP_TAX_RATE_CODE | VARCHAR2 | 50 | | | Indicates the input tax rate code to be used for intercompany Payables transactions. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |
| REQUEST_ID | NUMBER | | | | Enterprise Service Scheduler: indicates the request ID of the job that created or last updated the row. |
| PROGRAM_LOGIN_ID | NUMBER | | | | Login user identifier of last concurrent program to update this record. |
| PROGRAM_NAME | VARCHAR2 | 30 | | | Program name of last concurrent program to update this record. |
| PROGRAM_APP_NAME | VARCHAR2 | 50 | | | Application name of last concurrent program to update this record. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. The number is compared at the start and end of a transaction to detect whether another session has updated the row since it was queried. |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 150 | | | Descriptive Flexfield: structure definition of the user descriptive flexfield. |
| ATTRIBUTE1 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE2 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE3 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE4 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE5 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE6 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE7 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE8 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE9 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE10 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE11 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE12 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE13 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE14 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE15 | VARCHAR2 | 150 | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER1 | NUMBER | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER2 | NUMBER | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER3 | NUMBER | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER4 | NUMBER | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER5 | NUMBER | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE1 | DATE | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE2 | DATE | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE3 | DATE | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE4 | DATE | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE5 | DATE | | | | Descriptive Flexfield: segment of the user descriptive flexfield. |

This is the complete column list from Oracle's documentation (75 columns) — not condensed. Note that `ZX_RATES_B` (the base rate-definition table) is much narrower than its sibling `ZX_LINES` (the calculated-tax-line table, condensed to ~60 of ~360 columns elsewhere in this reference) — despite the warning that Oracle Fusion Tax tables can run wide, this particular table did not require condensing.
