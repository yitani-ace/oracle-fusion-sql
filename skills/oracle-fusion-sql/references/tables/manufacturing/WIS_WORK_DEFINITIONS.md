# WIS_WORK_DEFINITIONS

**Module:** Manufacturing
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** WIS
**Source:** Oracle Fusion Cloud SCM 26C — https://docs.oracle.com/pls/topic/lookup?ctx=fa26c&id=WIS_WORK_DEFINITIONS

## Description
WIS_WORK_DEFINITIONS is the header ("recipe") table for Oracle Fusion Manufacturing's work definitions. Each row stores the definition of how to produce a final product with a predefined ordered set of operations, and what material and labor are required at every operation step — for example, the recipe to manufacture a pill or the steps to build a computer. A row identifies the primary product (`INVENTORY_ITEM_ID`) at a manufacturing plant (`ORGANIZATION_ID`), optionally refers to the item structure (bill of material, via `BILL_SEQUENCE_ID`) used to define material requirements, and holds immutable header attributes or attributes that do not require version control. Version-controlled work definition attributes (such as versioned operation/resource content) are tracked separately in the work definition versions table.

This table is the top of the manufacturing work-definition join chain used to build a work order's planned resource load: `WIS_WD_OPERATIONS_B.WORK_DEFINITION_ID` is a foreign key back to this table's primary key, `WORK_DEFINITION_ID`, linking each work definition header to its ordered set of operations/steps. From there, `WIS_WD_OPERATIONS_B.WD_OPERATION_ID` is referenced by `WIS_WD_OPERATION_RESOURCES.WD_OPERATION_ID`, and `WIS_WD_OPERATION_RESOURCES.RESOURCE_ID` in turn joins to the resource master, `WIS_RESOURCES_B.RESOURCE_ID`.

## Primary Key
| Name | Columns |
| --- | --- |
| WIS_WORK_DEFINITIONS_PK | WORK_DEFINITION_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| WORK_DEFINITION_ID | NUMBER |  | 18 | Yes | The unique identifier of a work definition. Its value is an application-generated unique ID. |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. |
| WORK_DEFINITION_TYPE | VARCHAR2 | 30 |  | Yes | Type of work definition. Valid values are contained within the ORA_WIS_WORK_DEFINITION_TYPE lookup. |
| WORK_METHOD_ID | NUMBER |  | 18 | Yes | Work method identifier. Foreign key to the WIS_WORK_METHODS_B table. |
| ORGANIZATION_ID | NUMBER |  | 18 | Yes | The manufacturing plant organization identifier. |
| INVENTORY_ITEM_ID | NUMBER |  | 18 |  | The top-level, final assembly, subassembly, or model item produced by this work definition. |
| TRANSFORM_FROM_ITEM_ID | NUMBER |  | 18 |  | The assembly item being transformed to the new assembly item, for transform work definitions. |
| WORK_DEFINITION_NAME_ID | NUMBER |  | 18 | Yes | The assigned work definition name. Foreign key to WIS_WORK_DEFINITION_NAMES_B. |
| WD_MNT_NAME_ID | NUMBER |  | 18 |  | Foreign key to the maintenance work definition names table. |
| STATUS_CODE | VARCHAR2 | 30 |  | Yes | The status of the work definition. Valid values are contained within the ORA_WIS_WD_STATUS lookup. |
| INACTIVE_DATE | DATE |  |  |  | The date the work definition became inactive. |
| WORK_DEFINITION_HEADER_NAME | VARCHAR2 | 120 |  |  | A unique name for the work definition. Represents the process name in process manufacturing. |
| PRODUCTION_PRIORITY | NUMBER |  |  |  | The relative rank of this work definition among other work definitions for the same item. A priority of '1' designates the primary work definition. |
| COSTING_PRIORITY | NUMBER |  |  |  | The priority used to select this work definition for standard cost calculation in costing. |
| SERIAL_TRACKING_FLAG | VARCHAR2 | 1 |  | Yes | Flag indicating whether the end item is tracked by serial number. |
| BILL_SEQUENCE_ID | NUMBER |  | 18 |  | The item structure (bill of material) used to define material requirements for this work definition. |
| QUANTITY | NUMBER |  |  |  | The produced quantity. Represents the batch quantity in process manufacturing. |
| UOM_CODE | VARCHAR2 | 3 |  |  | The unit of measure code for the work definition quantity. |
| SYSTEM_GENERATED_FLAG | VARCHAR2 | 1 |  |  | Flag indicating whether the work definition was automatically created by the system. Valid values: 'Y' and 'N'. |
| WORK_ORDER_TYPE | VARCHAR2 | 30 |  |  | The default work order type created from this work definition. Manufacturing valid values: ORA_WIE_WO_TYPE lookup; Maintenance valid values: ORA_MNT_WO_TYPE lookup. |
| WORK_ORDER_SUB_TYPE | VARCHAR2 | 30 |  |  | The default work order subtype created from this work definition. Manufacturing valid values: ORA_WIE_WO_SUB_TYPE lookup; Maintenance valid values: ORA_MNT_WO_SUB_TYPE lookup. |
| PREASSIGN_LOT_FLAG | VARCHAR2 | 1 |  |  | Flag indicating whether lots are pre-assigned on the work order created from this work definition. |
| RESEQUENCE_FLAG | VARCHAR2 | 1 |  |  | Flag indicating whether operations can be re-sequenced. Valid values: 'Y' and 'N'. |
| MINIMUM_TRANSFER_QUANTITY | NUMBER |  |  |  | The minimum quantity that must complete at the prior operation before the next operation can start. |
| PRODUCTION_LINE_ID | NUMBER |  | 18 |  | Foreign key to the WIS_PRODUCTION_LINES_B table. |
| MNT_COMPLETE_TO_INV_FLAG | VARCHAR2 | 1 |  |  | Maintenance: flag indicating whether the asset is completed to inventory. Valid values: 'Y' and 'N'. |
| MNT_OUT_OF_SEQUENCE_FLAG | VARCHAR2 | 1 |  |  | Maintenance: flag indicating whether out-of-sequence soft completion is allowed. Valid values: 'Y' and 'N'. |
| PROCESS_BATCH_TYPE | VARCHAR2 | 30 |  |  | The method used to calculate batch quantity in process manufacturing. Valid values are contained within the ORA_WIS_PROCESS_BATCH_QTY_TYPE lookup. |
| ENABLE_PARALLEL_OPS_FLAG | VARCHAR2 | 1 |  |  | Flag indicating whether parallel operations are enabled for this work definition. Valid values: 'N' or null (disabled), 'Y' (enabled). |
| COMMON_WORK_DEFINITION_ID | NUMBER |  | 18 |  | Reference to the corresponding global work definition defined in the master organization. |
| LAST_SYNC_DATE | TIMESTAMP |  |  |  | The date and time this work definition was last synchronized with the referenced work definition. |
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
