# WIS_WD_OPERATION_RESOURCES

**Module:** Manufacturing
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** WIS
**Source:** Oracle Fusion Cloud SCM 25D — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/oedsc/wiswdoperationresources-16459.html

## Description
WIS_WD_OPERATION_RESOURCES stores the resource requirements for a given operation in a work definition — that is, which resource (labor or equipment) an operation needs, and how much usage of it is required. Each row carries a usage rate (`USAGE_RATE`) and unit of measure (`UOM_CODE`), a `BASIS_TYPE` indicating whether that usage is fixed (per lot) or variable (per item produced), and a `SCHEDULE_TYPE`/`PRINCIPAL_FLAG` pair used when multiple resources run in parallel on the same operation.

This is the third link in the manufacturing work-definition join chain: `WD_OPERATION_ID` is a foreign key to `WIS_WD_OPERATIONS_B.WD_OPERATION_ID`, tying each resource requirement back to the specific operation/step it applies to. `RESOURCE_ID` is the foreign key that joins forward to the resource master table, `WIS_RESOURCES_B.RESOURCE_ID`, to resolve which labor or equipment resource (and its class/type) is actually being requested. Together with `WIS_WORK_DEFINITIONS` (header) and `WIS_WD_OPERATIONS_B` (operations), this table is the layer where a work order's planned resource load — which resource, doing what activity, for how long — is actually defined.

## Primary Key
| Name | Columns |
| --- | --- |
| WIS_WD_OPERATION_RESOURCES_PK | WD_OPERATION_RESOURCE_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| WD_OPERATION_RESOURCE_ID | NUMBER |  | 18 | Yes | The unique identifier of a work definition operation resource. Its value is an application-generated unique ID. |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. |
| RESOURCE_SEQ_NUMBER | NUMBER |  |  | Yes | Defines the sequence of the resource used in the operation. Multiple resources can be scheduled to work concurrently within the same operation. |
| ASSIGNED_UNITS | NUMBER |  |  | Yes | Indicates the number of resource instances assigned to this operation. |
| USAGE_RATE | NUMBER |  |  | Yes | The resource usage rate required to yield one unit of product. |
| UOM_CODE | VARCHAR2 | 3 |  | Yes | Represents the unit of measure code of the resource usage rate. |
| BASIS_TYPE | VARCHAR2 | 30 |  | Yes | Indicates whether the resource usage is fixed (usage per lot produced) or variable (usage per item produced). Valid values are contained within the EGP_BOM_BASIS_TYPE lookup. |
| SCHEDULE_TYPE | VARCHAR2 | 30 |  | Yes | Indicates whether this resource is scheduled. Valid values are contained within the ORA_WIS_RESOURCE_SCHEDULE lookup. |
| PRINCIPAL_FLAG | VARCHAR2 | 1 |  | Yes | When two or more resources run in parallel on the same operation, exactly one must be marked as the principal (primary) resource. |
| CHARGE_TYPE | VARCHAR2 | 30 |  |  | Indicates how the resource is charged during work execution. Valid values are contained within the ORA_WIS_CHARGE_TYPE lookup. |
| RESOURCE_ACTIVITY_CODE | VARCHAR2 | 30 |  |  | Indicates the activity this production resource performs at this operation. Valid values are contained within the ORA_WIS_RESOURCE_ACTIVITY lookup. |
| INVERSE_USAGE_RATE | NUMBER |  |  |  | Indicates the inverse of the resource usage rate. |
| WD_OPERATION_ID | NUMBER |  | 18 | Yes | Foreign key to the WIS_WD_OPERATIONS_B table, identifying the operation this resource requirement belongs to. |
| WORK_CENTER_ID | NUMBER |  | 18 | Yes | Indicates the work center where this resource resides. |
| RESOURCE_ID | NUMBER |  | 18 | Yes | Foreign key to the WIS_RESOURCES_B table, identifying the resource assigned to the operation. |
| PROFILE_ID | NUMBER |  | 18 |  | Foreign key reference to HCM model profiles, used for labor qualification requirements. |
| EQP_QUAL_PROFILE_ID | NUMBER |  | 18 |  | Foreign key reference to equipment qualification profiles. |
| DOCUMENT_ITEM_ID | NUMBER |  | 18 |  | Foreign key to the EGP_SYSTEM_ITEMS_B table. Provides automation program information for equipment resources. |
| EQP_PARAMS_FILENAME | VARCHAR2 | 512 |  |  | Name of the file used to define program parameters and their values for an automation equipment resource. |
| EQP_PARAMS_FILE_CONTENT | CLOB |  |  |  | Contains the program parameters and their values, in CSV format, for an automation equipment resource. |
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
