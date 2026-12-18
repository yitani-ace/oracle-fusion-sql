# WIS_WD_OPERATIONS_B

**Module:** Manufacturing
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** WIS
**Source:** Oracle Fusion Cloud SCM 26C — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26c/oedsc/wiswdoperationsb-23865.html

## Description
WIS_WD_OPERATIONS_B stores the ordered, sequenced list of operations (process steps) that are necessary to manufacture the product defined by a work definition. Each row is one operation step — for example "Assemble," "Paint," or "Inspect" — carried out at a work center (`WORK_CENTER_ID`), with an execution order given by `OPERATION_SEQ_NUMBER`. An operation may reference a reusable standard operation template via `STANDARD_OPERATION_ID` (foreign key to `WIS_STANDARD_OPERATIONS_B`) when `REFERENCED_FLAG` is set.

This is the second link in the manufacturing work-definition join chain: `WORK_DEFINITION_ID` is a foreign key to the header table `WIS_WORK_DEFINITIONS.WORK_DEFINITION_ID`, tying each operation back to the work definition ("recipe") it belongs to. Going the other direction, this table's primary key, `WD_OPERATION_ID`, is the foreign key referenced by `WIS_WD_OPERATION_RESOURCES.WD_OPERATION_ID`, which lists the resources (and how much of each) that operation requires — those resources in turn join to the resource master, `WIS_RESOURCES_B.RESOURCE_ID`.

## Primary Key
| Name | Columns |
| --- | --- |
| WIS_WD_OPERATIONS_B_PK | WD_OPERATION_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| WD_OPERATION_ID | NUMBER |  | 18 | Yes | The unique identifier of a work definition operation. Its value is an application-generated unique ID. |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. |
| WORK_DEFINITION_ID | NUMBER |  | 18 | Yes | Represents the work definition identifier. Foreign key to the WIS_WORK_DEFINITIONS table. |
| OPERATION_TYPE | VARCHAR2 | 30 |  | Yes | Specifies the type of the operation. Valid values are contained within the ORA_WIS_OPERATION_TYPE lookup. |
| OPERATION_SEQ_NUMBER | NUMBER |  |  | Yes | Indicates the execution sequence of the operation. |
| WORK_CENTER_ID | NUMBER |  | 18 |  | Indicates the work center where this operation is executed. |
| EFFECTIVE_FROM_DATE | TIMESTAMP |  |  | Yes | Indicates the date from which this operation is effective. |
| EFFECTIVE_TO_DATE | TIMESTAMP |  |  |  | Indicates the date on which this operation is no longer effective. |
| COUNT_POINT_FLAG | VARCHAR2 | 1 |  |  | Flag used to indicate whether this is a count point operation. |
| AUTO_TRANSACT_FLAG | VARCHAR2 | 1 |  |  | Indicates whether both resources and materials are automatically charged at this operation. Valid values: 'Y' and 'N'. |
| SERIAL_TRACKING_FLAG | VARCHAR2 | 1 |  | Yes | Flag used to indicate that the product is tracked by serial number while executing this operation. |
| APPLICABILITY_RULE_ID | NUMBER |  | 18 |  | Identifies the rule that determines whether the operation is dependent on optional components. Applies to ATO Model only. |
| OPTION_DEPENDENT_FLAG | VARCHAR2 | 1 |  |  | Indicates whether the operation is dependent on optional components. Applies to ATO Model only. |
| PLANNING_PERCENT | NUMBER |  |  |  | Percentage used by planning for resources forecast explosion. Applies to ATO Model only. |
| REFERENCED_FLAG | VARCHAR2 | 1 |  | Yes | Flag used to indicate whether this operation references a standard operation. |
| STANDARD_OPERATION_ID | NUMBER |  | 18 |  | Represents the standard operation identifier. Foreign key to the WIS_STANDARD_OPERATIONS_B table. |
| SHIPPING_DOCUMENTS_FLAG | VARCHAR2 | 1 |  |  | Flag to determine whether shipping documents need to be generated for a supplier operation. Valid values: 'Y' and 'N'. |
| OSP_ITEM_ID | NUMBER |  | 18 |  | Item that represents the value-added service in a supplier operation (outside processing). |
| SUPPLIER_ID | NUMBER |  | 18 |  | Represents the identifier of the suggested supplier for a supplier operation. |
| SUPPLIER_SITE_ID | NUMBER |  | 18 |  | Represents the identifier of the suggested supplier site for a supplier operation. |
| LEAD_TIME_UOM | VARCHAR2 | 3 |  |  | Represents the unit of measure for the fixed and/or variable lead time values. |
| FIXED_LEAD_TIME | NUMBER |  |  |  | Represents the fixed lead time used to calculate the operation's start and end date. |
| VARIABLE_LEAD_TIME | NUMBER |  |  |  | Represents the variable lead time based on the operation quantity. |
| LEAD_TIME_PERCENT | NUMBER |  |  |  | Represents the offset percent used in lead time roll up. |
| ACTION_STATUS_CODE | VARCHAR2 | 30 |  |  | Code representing the last action performed on the operation. Valid values: CREATE and DELETE. |
| ADDL_MTL_AT_MANUAL_ISSUE | VARCHAR2 | 30 |  |  | Indicates whether additional materials can be added at manual issue for this operation. |
| OP_COMPL_WITH_UNDER_ISSUE | VARCHAR2 | 30 |  |  | Indicates whether to allow operation completions with under-issued material. |
| OP_COMPL_WITH_OPEN_EXCEPTIONS | VARCHAR2 | 30 |  |  | Indicates whether to allow operation completions with open exceptions. |
| RESEQUENCE_FLAG | VARCHAR2 | 1 |  |  | Flag to indicate whether the operation can be re-sequenced. Valid values: 'Y' or 'N'. |
| OP_YIELD_FACTOR | NUMBER |  |  |  | Yield factor representing the percentage of starting quantity yielded at completion of the operation. Defaults to 1 (100%). |
| LINE_OP_SEQ_NUMBER | NUMBER |  |  |  | Indicates the production line operation sequence number. |
| WORK_INSTRUCTION_REQUIRED_FLAG | VARCHAR2 | 1 |  |  | Flag to indicate whether the operation has a mandatory work instruction. |
| ENFORCE_INSTRUCTIONS | VARCHAR2 | 30 |  |  | Indicates whether instructions are optional, required once, or required at every completion. |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 |  |  | Who column: indicates the session login associated to the user who last updated the row. |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 80 |  |  | Descriptive Flexfield: structure definition of the user descriptive flexfield. |
| ATTRIBUTE_CHAR1 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR2 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR3 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR4 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR5 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR6 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR7 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR8 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR9 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR10 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR11 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR12 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR13 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR14 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR15 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR16 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR17 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR18 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR19 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_CHAR20 | VARCHAR2 | 240 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER1 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER2 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER3 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER4 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER5 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER6 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER7 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER8 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER9 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_NUMBER10 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE1 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE2 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE3 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE4 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_DATE5 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_TIMESTAMP1 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_TIMESTAMP2 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_TIMESTAMP3 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_TIMESTAMP4 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| ATTRIBUTE_TIMESTAMP5 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |
| REQUEST_ID | NUMBER |  | 18 |  | Enterprise Service Scheduler: indicates the request ID of the job that created or last updated the row. |
| JOB_DEFINITION_NAME | VARCHAR2 | 100 |  |  | Enterprise Service Scheduler: indicates the name of the job that created or last updated the row. |
| JOB_DEFINITION_PACKAGE | VARCHAR2 | 900 |  |  | Enterprise Service Scheduler: indicates the package name of the job that created or last updated the row. |
