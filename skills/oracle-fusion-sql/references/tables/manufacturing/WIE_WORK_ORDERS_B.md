# WIE_WORK_ORDERS_B

**Module:** Manufacturing
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** WIE
**Source:** Oracle Fusion Cloud SCM 26C — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26c/oedsc/wieworkordersb-16096.html

## Description
This table stores information about what it takes to make a product. It identifies the primary product and can optionally refer to the Item Structure used to define material requirements. Work Definition also specifies the sequence of operation steps and the related resources that are necessary to manufacture the product. Work Definition serves different purposes. It is used to calculate standard costs of the manufactured product(s). It is also used by planning/scheduling and serves as a template to create standard work orders.

Note: the paragraph above is transcribed verbatim from Oracle's own documentation page for this table, but it reads as a description of a *Work Definition* (the reusable template) rather than of a work order instance — this is how Oracle's documentation currently describes `WIE_WORK_ORDERS_B` and appears to be a copy/paste carryover in Oracle's own docs rather than an error introduced in this reference. In practice, `WIE_WORK_ORDERS_B` is the header (one row per work order) table for Manufacturing work orders — both standard/discrete manufacturing work orders and maintenance work orders share this table. `WORK_ORDER_ID` is the surrogate key and `WORK_ORDER_NUMBER` is the user-facing identifier (unique per `ORGANIZATION_ID`). `WORK_ORDER_TYPE` distinguishes manufacturing work orders (lookup `ORA_WIE_WO_TYPE`) from maintenance work orders (lookup `ORA_MNT_WO_TYPE`); `WORK_ORDER_STATUS_ID` joins to `WIE_WO_STATUSES_B` for the status meaning. Child/related tables join on `WORK_ORDER_ID`, including `WIE_WO_OPERATIONS_B` (operations), `WIE_WO_OPERATION_MATERIALS` (component requirements), `WIE_RESOURCE_TRANSACTIONS` / `WIE_OPERATION_TRANSACTIONS` (execution transactions), and `WIE_WO_STATUS_HISTORY` (status change audit trail). `WORK_DEFINITION_ID` / `WORK_DEFINITION_VERSION_ID` reference the work definition the work order was generated from, when applicable.

## Primary Key
| Name | Columns |
| --- | --- |
| WIE_WORK_ORDERS_B_PK | WORK_ORDER_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| WORK_ORDER_ID | NUMBER | | 18 | Yes | The unique identifier of work order record. Its value is an application generated unique id. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. |
| ORGANIZATION_ID | NUMBER | | 18 | Yes | The organization identifier that represents the manufacturing plant to which this work order belongs. |
| WORK_ORDER_NUMBER | VARCHAR2 | 120 | | Yes | Represents the user-facing identifier of the work order. |
| WORK_METHOD_ID | NUMBER | | 18 | Yes | Represents the work method identifier for this work order. The work method indicates the type of work being executed within the Fusion Manufacturing application. |
| WORK_ORDER_TYPE | VARCHAR2 | 30 | | Yes | Indicates the type of this work order. Values are contained within the ORA_WIE_WO_TYPE lookup if this work order is a manufacturing work order. If this is a maintenance work order, valid values are contained within the ORA_MNT_WO_TYPE lookup. |
| WORK_ORDER_SUB_TYPE | VARCHAR2 | 30 | | | The subtype specifically will be populated for non-standard work. This is used to derive the appropriate costing account for non-standard work. Values are contained in the ORA_WIE_WO_SUB_TYPE lookup if this work order is a manufacturing work order. If this is a maintenance work order, valid values are contained within the ORA_MNT_WO_SUB_TYPE lookup. |
| INVENTORY_ITEM_ID | NUMBER | | 18 | Yes | Refers to the top level, final assembly, subassembly, or model item which belongs to the given organization. |
| ITEM_REVISION | VARCHAR2 | 18 | | | If the primary product is revision controlled, this will have a value. |
| ITEM_VERSION | NUMBER | | 18 | | If the item is version controlled, this value will be populated. At the time of work order creation, the work definition selection API returns the valid item version based on the work definition as of date. |
| ITEM_STRUCTURE_NAME | VARCHAR2 | 80 | | | Item Structure Name (aka alternate_bom_designator). This is how it used to be called in EBS. In Fusion PIM it is called as Item Structure Name. This will be populated programmatically and will not be captured by the end user. |
| WORK_DEFINITION_AS_OF_DATE | TIMESTAMP | | | | The As-Of-Date is used to figure out the proper version of the work definition when the Org + Product + As-Of-Date is provided as the filter criteria in narrowing down the work order. |
| WORK_DEFINITION_ID | NUMBER | | 18 | | The foreign key reference to the work definition. |
| WORK_DEFINITION_VERSION_ID | NUMBER | | 18 | | The version of the work definition. |
| WORK_ORDER_PRIORITY | NUMBER | | | | Used to set the priority of the work order depending on the demand that needed to be prioritized. |
| WORK_ORDER_STATUS_ID | NUMBER | | 18 | Yes | Represents the internal identifier of the user-defined status of the work order. |
| SCHEDULING_METHOD | VARCHAR2 | 30 | | Yes | The scheduling method indicates if the work order is scheduled or not. A value of 'NO_SCHEDULING' indicates the work order is not scheduled. A value of 'DEFAULT_SCHEDULER' indicates the work order will be scheduled using the default infinite scheduler. Valid values exist in the lookup with lookup type = ORA_WIE_WO_SCHEDULING_METHOD. |
| PLANNED_START_QUANTITY | NUMBER | | | Yes | Refers to the planned work order quantity which should be greater than zero for standard work orders, and can be equal to or greater than zero for non standard work orders. |
| NETTABLE_SUPPLY_QTY_OVERRIDE | NUMBER | | | | This is a user entered override of the completion quantity intended to indicate if there are work order specific variances compared to the calculated Completion Quantity. |
| UOM_CODE | VARCHAR2 | 3 | | Yes | Represents the unit of measure code. The assembly quantity will be produced in this UOM. The transactions that moves the assembly from operation to operation and also eventually the completions will be performed in this UOM. |
| PRIMARY_PRODUCT_QUANTITY | NUMBER | | | | Represents the output quantity of the primary product used to create the work order. |
| PRIMARY_PRODUCT_UOM_CODE | VARCHAR2 | 3 | | | Represents the unit of measure code of the primary product used to create the work order. |
| FIRM_PLANNED_FLAG | VARCHAR2 | 1 | | Yes | Flag to allow or prevent Planning from suggesting rescheduling and re-planning recommendations with respect to the Work Order. When the flag is on, this work order will not be considered by MRP to reschedule or re-plan. |
| PLANNED_START_DATE | TIMESTAMP | | | | Planned start date of the work order. |
| PLANNED_COMPLETION_DATE | TIMESTAMP | | | | Planned completion date of the work order. |
| ACTUAL_START_DATE | TIMESTAMP | | | | Actual start date of the work order. |
| ACTUAL_COMPLETION_DATE | TIMESTAMP | | | | Actual completion date of the work order. |
| RELEASED_DATE | TIMESTAMP | | | | Date when the work order is released. |
| CLOSED_DATE | TIMESTAMP | | | | Date when the work order is closed. |
| CANCELED_DATE | TIMESTAMP | | | | Date when the work order is canceled. |
| CANCELED_REASON | VARCHAR2 | 240 | | | Reason for which the work order is canceled. This is a free format text. |
| NEED_BY_DATE | TIMESTAMP | | | | Date when the supply created by the work order will be used to fulfill a demand. |
| STATUS_CHANGE_REASON | VARCHAR2 | 240 | | | The reason which is a free format capture of why the status is changed. The most current status change reason will be persisted in this column. |
| COMPLETED_QUANTITY | NUMBER | | | | Primary product quantity completed so far in the work order. This is a summary column. |
| SCRAPPED_QUANTITY | NUMBER | | | | Primary product quantity that is scrapped in the work order. This is a summary column. |
| REJECTED_QUANTITY | NUMBER | | | | Primary product quantity that is rejected in the work order. This is a summary column. |
| SUPPLY_TYPE | VARCHAR2 | 30 | | | The various supply types are "Assembly Pull", "Operation Pull", "Push", and "Phantom". Assembly Pull - Material will be backflushed at the completion of the assembly. Operation Pull - Material will be backflushed at the completion of the operation. Push - Material will have to manually issued. Phantom - For materials having lower level components, the components will be considered as inputs to this work order. Valid values exist in the lookup with lookup_type = EGP_WIP_SUP_TYPE + lookup_type = ORA_WIE_WO_SUPPLY_TYPE. |
| COMPL_SUBINVENTORY_CODE | VARCHAR2 | 10 | | | The default completion subinventory for the primary product. |
| COMPL_LOCATOR_ID | NUMBER | | 18 | | The default completion locator for the primary product, if the subinventory is locator controlled. |
| SERIAL_TRACKING_FLAG | VARCHAR2 | 1 | | Yes | Indicates that the end item (eg assembly in discrete manufacturing) is tracked by serial numbers during work execution. The partially finished assembly starts its serialization during the lifecycle of the work order. This again depends on the serial control policies of the primary product and the enablement of the serialization at a particular operation within the work order. |
| BACK_TO_BACK_FLAG | VARCHAR2 | 1 | | Yes | Flag to indicate that the work order is created as a result of a back-to-back flow. |
| CONTRACT_MFG_FLAG | VARCHAR2 | 1 | | Yes | Flag to indicate that the work order is a contract manufacturing work order. |
| ORDER_LESS_FLAG | VARCHAR2 | 1 | | Yes | Flag to indicate if the work order represents an 'orderless' order. |
| SOURCE_SYSTEM_TYPE | VARCHAR2 | 30 | | | Indicates the type of source system (i.e. internal or external) from which data is being imported. Valid values exist in the lookup with lookup type = ORA_WIE_SOURCE_SYSTEM_TYPE. |
| SOURCE_SYSTEM_ID | NUMBER | | 18 | | Represents the identifier of the source system. If the source system type = "INTERNAL" this value equates to the application id. If "EXTERNAL", then it is the source system as defined in the trading community (TCA) source systems table. |
| SOURCE_HEADER_REF | VARCHAR2 | 240 | | | Represents the source system's user-facing header reference identifier. |
| SOURCE_HEADER_REF_ID | NUMBER | | 18 | | Represents the source system's internal header reference identifier. |
| SOURCE_LINE_REF | VARCHAR2 | 240 | | | Represents the source system's user-facing line reference identifier. |
| SOURCE_LINE_REF_ID | NUMBER | | 18 | | Represents the source system's internal line reference identifier. |
| PJC_PROJECT_ID | NUMBER | | 18 | | Identifier of the project used to build the transaction descriptive flexfield for project-related transaction distributions. Foreign key to PJF_PROJECTS_ALL_B.PROJECT_ID. |
| PJC_PROJECT_NUMBER | VARCHAR2 | 25 | | | The number assigned to a project. |
| PJC_TASK_ID | NUMBER | | 18 | | Identifier of the task used to build the transaction descriptive flexfield for project-related transaction distributions. Foreign key to PJF_PROJ_ELEMENTS_B.PROJ_ELEMENT_ID (however uses an alias of TASK_ID). |
| PRODUCTION_LINE_ID | NUMBER | | 18 | | Represents the foreign key to the WIS_PRODUCTION_LINES_B table. |
| PARENT_WORK_ORDER_ID | NUMBER | | 18 | | Represents the unique identifier of the parent work order. In the case of flow manufacturing, this represents the parent flow schedule for a feeder line flow schedule. |
| VARIANCE_QUANTITY | NUMBER | | | | Total batch variance quantity in a process work order calculated as a sum of variance quantity across all operations in the work order. This is a summary column. |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |

Note: this table has 177 columns in Oracle's documentation. The 59 columns above (identifiers, work order type/status/priority, item and work definition references, scheduling/quantity/UOM fields, key dates, completion/scrap/reject quantities, supply and completion-location attributes, source-system traceability, a minimal set of project (PJC_) references, and the standard who columns) were retained for brevity. The remaining 118 columns were omitted, covering: over-/under-completion tolerance columns (OVERCOMPL_TOLERANCE_TYPE/VALUE, UNDERCOMPL_TOLERANCE_TYPE/VALUE, UNDER_COMPLETED_FLAG); contract-manufacturing PO references (CM_PO_HEADER_ID, CM_PO_LINE_ID, CM_PO_LINE_LOC_ID); orchestration/integration handles (ORCHESTRATION_CODE, INTERFACE_SOURCE_CODE, SCO_SUPPLY_ORDER_ID); process-manufacturing execution flags (SYNCH_WD_FLAG, ALLOW_REPEAT_INGREDIENTS_FLAG, ENABLE_EXECUTION_RUN_FLAG, ENABLE_PARALLEL_OPS_FLAG); the maintenance-work-order-specific attribute set (MNT_FORECAST_ID, MNT_COMPLETE_TO_INV_FLAG, MNT_INCLUDE_IN_PLANNING_FLAG, MNT_OUT_OF_SEQUENCE_FLAG, MNT_TRANSFORM_TO_ITEM_ID, MNT_ALLOW_MULTIPLE_ASSETS_FLAG, MNT_MATCH_TO_RES_FLAG, MNT_MATCH_TO_RES_INST_FLAG, MNT_ROUTE_FLAG, MNT_ROUTE_HIERARCHY_ID, MNT_ROUTE_COMPLETION_CODE, MNT_ROUTE_SKIP_ALLOWED_FLAG, MNT_ASSIGNMENT_STATUS_CODE, MNT_ASSIGNMENT_FIRM_FLAG); the remaining PJC_ (Project Costing) segments beyond the three retained (PJC_CONTEXT_CATEGORY, PJC_EXPENDITURE_TYPE_ID, PJC_EXPENDITURE_ITEM_DATE, PJC_ORGANIZATION_ID, PJC_BILLABLE_FLAG, PJC_CAPITALIZABLE_FLAG, PJC_WORK_TYPE_ID, PJC_CONTRACT_ID, PJC_CONTRACT_LINE_ID, PJC_FUNDING_ALLOCATION_ID, and the ten PJC_RESERVED_ATTRIBUTE and ten PJC_USER_DEF_ATTRIBUTE segments); kanban/flow-manufacturing and IoT columns (IOT_SYNC_STATUS, PREASSIGN_LOT_FLAG, RESEQUENCE_FLAG, ONE_TIME_CONFIG_FLAG, CONFIG_ITEM_VERSION, EXPEDITED_FLAG, BUILD_SEQUENCE, KANBAN_CARD_NUMBER, KANBAN_CARD_ID, KANBAN_REPLENISHMENT_CYCLE_ID, FS_WD_HEADER_ID, LAST_COMPL_OP_SEQ_NUM, TRANSFORM_FROM_ITEM_ID); LAST_UPDATE_LOGIN; the descriptive flexfield segment sets (ATTRIBUTE_CATEGORY, ATTRIBUTE_CHAR1–20, ATTRIBUTE_NUMBER1–10, ATTRIBUTE_DATE1–5, ATTRIBUTE_TIMESTAMP1–5); and the Enterprise Service Scheduler columns (REQUEST_ID, JOB_DEFINITION_NAME, JOB_DEFINITION_PACKAGE).
