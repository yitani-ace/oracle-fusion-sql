# WIS_RESOURCES_B

**Module:** Manufacturing
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** WIS
**Source:** Oracle Fusion Cloud SCM 26A — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/oedsc/wisresourcesb-24784.html

## Description
WIS_RESOURCES_B stores plant-specific equipment and labor resource definitions. Resources are the machines or labor used to carry out specific types of operations in a work center — for example, "Painter" and "Drilling Machine." Each resource belongs to a manufacturing plant (`ORGANIZATION_ID`), has a `RESOURCE_TYPE` (labor or equipment, per the `ORA_WIS_RESOURCE_TYPE` lookup) and an optional `RESOURCE_CLASS_CODE`, and can be flagged with `COSTED_FLAG` to indicate whether it is used in the costing process.

This is the resource master at the bottom of the manufacturing work-definition join chain: its primary key, `RESOURCE_ID`, is the foreign key referenced by `WIS_WD_OPERATION_RESOURCES.RESOURCE_ID`. That is, `WIS_WORK_DEFINITIONS` (header) joins to `WIS_WD_OPERATIONS_B` (operations) via `WORK_DEFINITION_ID`, which joins to `WIS_WD_OPERATION_RESOURCES` (resource requirements) via `WD_OPERATION_ID`, which finally joins to this table via `RESOURCE_ID` to resolve what the actual labor or equipment resource is — its code, type, class, and unit of measure.

## Primary Key
| Name | Columns |
| --- | --- |
| WIS_RESOURCES_B_PK | RESOURCE_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| RESOURCE_ID | NUMBER |  | 18 | Yes | The unique identifier of a resource. Its value is an application-generated unique ID. |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. |
| RESOURCE_CODE | VARCHAR2 | 30 |  | Yes | A code that represents the user key to the resource. |
| RESOURCE_TYPE | VARCHAR2 | 30 |  | Yes | Indicates the resource type. Valid values are contained within the ORA_WIS_RESOURCE_TYPE lookup. |
| ORGANIZATION_ID | NUMBER |  | 18 | Yes | The organization identifier representing the manufacturing plant to which this resource belongs. |
| UOM_CODE | VARCHAR2 | 3 |  | Yes | The unit of measure code for this resource. |
| RESOURCE_CLASS_CODE | VARCHAR2 | 30 |  |  | Indicates the resource class. Valid values are contained within the ORA_WIS_RESOURCE_CLASS lookup. |
| COSTED_FLAG | VARCHAR2 | 1 |  | Yes | Flag indicating whether this resource is used in the costing process. |
| INACTIVE_DATE | DATE |  |  |  | The date the resource became inactive. If null, the resource is active. |
| PJC_EXPENDITURE_TYPE_ID | NUMBER |  | 18 |  | Identifier of an expenditure type. Foreign key to PJF_EXP_TYPES_B.EXPENDITURE_TYPE_ID. |
| IOT_SYNC_STATUS | VARCHAR2 | 30 |  |  | Tracks the data synchronization status of this resource to IoT Production Monitoring Cloud. Valid values are contained within the ORA_WIE_IOT_SYNC_STATUS lookup. |
| AUTO_EQUIPMENT_FLAG | VARCHAR2 | 1 |  |  | Flag identifying automation equipment. Valid values: 'Y' or 'N'. |
| HCM_SCHEDULING_GROUP_CODE | VARCHAR2 | 30 |  |  | Maps the labor resource to a scheduling group in HCM Workforce Scheduling. |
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
