# WIE_RESOURCE_TRANSACTIONS

**Module:** Manufacturing
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** WIE
**Source:** Oracle Fusion Cloud SCM 26C — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26c/oedsc/wieresourcetransactions-29340.html

## Description
This table stores the resource transactions that are recorded for the primary product as the semi finished assembly gets completed and moves from one operation to another.

Every row is scoped to a `WORK_ORDER_ID` (foreign key to `WIE_WORK_ORDERS_B`) and, within that work order, to a `WO_OPERATION_ID`/`OPERATION_SEQ_NUMBER` (joins to `WIE_WO_OPERATIONS_B`) and a `RESOURCE_ID`/`RESOURCE_CODE` (joins to the resource master, `WIS_RESOURCES_B`). `WO_OPERATION_RESOURCE_ID` additionally ties the row back to the specific planned resource requirement on the work order — the row in `WIE_WO_OPERATION_RESOURCES` (which itself carries `WD_OPERATION_RESOURCE_ID`, tracing back to the originating work-definition-level resource requirement in `WIS_WD_OPERATION_RESOURCES`). In other words, `WIS_WD_OPERATION_RESOURCES` → `WIE_WO_OPERATION_RESOURCES` is the "planned" resource usage (the requirement, as defined on the work definition template and then copied onto the work order), while `WIE_RESOURCE_TRANSACTIONS` is the "actuals" counterpart — the actual resource usage history charged against that work order/operation/resource combination as work is executed and reported. `TRANSACTION_TYPE_CODE` (lookup `ORA_WIE_TRANSACTION_TYPE`) identifies the kind of resource transaction (for example, charge or reversal), while `BASIS_TYPE` and `USAGE_RATE`/`REQUIRED_USAGE` carry the fixed-vs-variable resource usage basis and rate that were denormalized from the work definition/work order operation resource for costing purposes. `CST_INTERFACED_FLAG` marks whether the transaction has been picked up by the costing interface; `AUTO_TRANSACT_FLAG` marks system-generated (automatic) resource charges versus manually reported ones. `EQUIPMENT_INSTANCE_ID`, `LABOR_INSTANCE_ID`, and `PERSON_ID` identify the specific equipment or worker the usage was charged against, which is relevant for both discrete manufacturing resource tracking and maintenance work order labor/equipment charges (`REASON_FOR_REPAIR_CODE_ID`, `REPAIR_TXN_CODE_ID`, `WORK_ACCOMPLISHED_CODE_ID`, `ASSEMBLY_ASSET_ID` are maintenance-specific). This table is the resource/labor/equipment counterpart to `WIE_OPERATION_TRANSACTIONS` (which records the material/operation completion moves themselves).

## Primary Key
| Name | Columns |
| --- | --- |
| WIE_RESOURCE_TXNS_PK | WO_RESOURCE_TRANSACTION_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| WO_RESOURCE_TRANSACTION_ID | NUMBER | | 18 | Yes | The unique identifier of a resource transaction record. Its value is an application generated unique id. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. |
| ORGANIZATION_ID | NUMBER | | 18 | Yes | The organization identifier that represents the manufacturing plant to which this resource transaction is performed. |
| WORK_CENTER_ID | NUMBER | | 18 | | The work center where the resource is charged. |
| WORK_ORDER_ID | NUMBER | | 18 | Yes | Represents the internal identifier of the work order. Resource transactions are always performed in the context of a work order. |
| INVENTORY_ITEM_ID | NUMBER | | 18 | Yes | The primary product identifier defined in the work order. This is an internal column and is de-normalized. |
| WO_OPERATION_ID | NUMBER | | 18 | Yes | The operation from which the primary product quantity is transacted. |
| OPERATION_SEQ_NUMBER | NUMBER | | | | The operation sequence number. Along with the work order number, will be the unique user key to the work order operation entity. |
| WO_OPERATION_RESOURCE_ID | NUMBER | | 18 | | The operation resource reference from the work order. |
| RESOURCE_SEQ_NUMBER | NUMBER | | | | The resource sequence number. We need this column in a denormalized form here to be able to capture resource transactions which are adhoc in nature and can then result in the creation of a work order operation resource record. |
| RESOURCE_TYPE | VARCHAR2 | 30 | | | Represents the charged resource type. Valid values exist in the lookup with lookup type = ORA_WIS_RESOURCE_TYPE. De-Normalized for Costing. |
| RESOURCE_ID | NUMBER | | 18 | Yes | Represents the internal identifier of the resource. |
| RESOURCE_CODE | VARCHAR2 | 30 | | | Represents the user key for the resource. |
| RESOURCE_ACTIVITY_CODE | VARCHAR2 | 30 | | | Activity is used to define any intra operation steps + any other custom run steps that the customer would like to track at the resource level. Valid values exist in the lookup with lookup type = ORA_WIS_RESOURCE_ACTIVITY. |
| AUTO_TRANSACT_FLAG | VARCHAR2 | 1 | | | Flag that identifies that this is a system generated transaction. |
| BASIS_TYPE | VARCHAR2 | 30 | | Yes | Indicates whether the resource quantity is fixed (i.e. usage per lot produced) or variable (i.e. usage per item produced). Valid values exist in the lookup with lookup type = EGP_BOM_BASIS_TYPE. De-Normalized for Costing. |
| CHARGE_TYPE | VARCHAR2 | 30 | | | Whether resource transactions were automatically generated and at what stage. Valid values exist in the lookup with lookup type = ORA_WIS_CHARGE_TYPE. De-Normalized for Costing. |
| USAGE_RATE | NUMBER | | | | The predefined resource rate that is required to perform operation/activity for one unit of the assembly. The usage rate is the value that we will inherit as is from the work definition. For example: Number of hours it takes to spray paint one pedestal. De-Normalized for Costing. |
| REQUIRED_USAGE | NUMBER | | | | Represents the required usage for the resource. Based on the basis type it would be the usage per assembly unit [variable] or the usage per work order [fixed]. The planned resource usage is the value applied based on the work order quantity depending on the 'Basis'. For example: Usage rate: 1 hour, Basis: Variable, WO Qty = 10, so planned resource usage = 1 * 10 = 10 hours. De-Normalized for Costing. |
| TRANSACTION_TYPE_CODE | VARCHAR2 | 30 | | Yes | Identifies the type of the resource transaction. Valid values exist in the lookup with lookup type = ORA_WIE_TRANSACTION_TYPE. |
| TRANSACTION_DATE | TIMESTAMP | | | Yes | Date when the resource transaction is performed. |
| TRANSACTION_QUANTITY | NUMBER | | | Yes | Represents the quantity of the resource transaction. |
| TRANSACTION_UOM_CODE | VARCHAR2 | 3 | | Yes | Unit of measure code of the resource quantity that is transacted. |
| PRIMARY_QUANTITY | NUMBER | | | Yes | This is a calculated field. If the transaction is not done in the primary quantity (Transaction UOM <> Primary UOM) this will have a different value. Onhand is recorded in the primary quantity, hence it is useful to convert and store this against the transaction. |
| PRIMARY_UOM_CODE | VARCHAR2 | 3 | | Yes | Represents the unit of measure code for the primary quantity. This is denormalized from the item master for ease of driving analytics. |
| SOURCE_SYSTEM_TYPE | VARCHAR2 | 30 | | | Indicates the type of source system (i.e. internal or external) from which data is being imported. Valid values exist in the lookup with lookup type = ORA_WIE_SOURCE_SYSTEM_TYPE. |
| SOURCE_SYSTEM_ID | NUMBER | | | | Represents the identifier of the source system. If the source system type = "INTERNAL" this value equates to the application id. If "EXTERNAL", then it is the source system as defined in the trading community (TCA) source systems table. |
| SOURCE_SYSTEM_CODE | VARCHAR2 | 30 | | | A code used to indicate the source system from which data is being imported. Depending on the source system type, this value could represent an internal Fusion product code or the actual trading community (TCA) source system reference. |
| SOURCE_HEADER_REF | VARCHAR2 | 240 | | | Represents the source system's user-facing header reference identifier. |
| SOURCE_HEADER_REF_ID | NUMBER | | 18 | | Represents the source system's internal header reference identifier. |
| SOURCE_LINE_REF | VARCHAR2 | 240 | | | Represents the source system's user-facing line reference identifier. |
| SOURCE_LINE_REF_ID | NUMBER | | 18 | | Represents the source system's internal line reference identifier. |
| WO_OPERATION_TRANSACTION_ID | NUMBER | | 18 | | When the auto-transact flag is checked at the operation level, the operation completion that moves the primary product quantity out of the operation triggers the creation of resource transactions. In such cases, we will have the operation transaction id that triggered this resource transaction. |
| CST_INTERFACED_FLAG | VARCHAR2 | 1 | | Yes | Flag to indicate whether the resource transaction is interfaced to costing or not. The not yet interfaced transaction will become candidates for the ESS job that pushes the transaction to the Fusion Costing system. |
| INTERFACE_BATCH_ID | NUMBER | | 18 | | Represents the interface batch identifier. |
| INTERFACE_ROW_ID | NUMBER | | 18 | | Represents the interface row identifier for resource transactions. |
| TXN_HEADER_ID | NUMBER | | 18 | | This is an internal column. Used by the resource transaction processor. |
| EQUIPMENT_INSTANCE_ID | NUMBER | | 18 | | Represents the foreign key to the equipment instance record. |
| LABOR_INSTANCE_ID | NUMBER | | 18 | | Represents the foreign key to the labor instance record. |
| PERSON_ID | NUMBER | | 18 | | The person identifier of the worker charged in the resource transaction. |
| PJC_PROJECT_ID | NUMBER | | 18 | | Identifier of the project used to build the transaction descriptive flexfield for project-related transaction distributions. Foreign key to PJF_PROJECTS_ALL_B.PROJECT_ID. |
| PJC_TASK_ID | NUMBER | | 18 | | Identifier of the task used to build the transaction descriptive flexfield for project-related transaction distributions. Foreign key to PJF_PROJ_ELEMENTS_B.PROJ_ELEMENT_ID (however uses an alias of TASK_ID). |
| REASON_FOR_REPAIR_CODE_ID | NUMBER | | 18 | | Represents the reason for which this repair operation is performed. Foreign key to cse_condition_event_codes_b table. |
| REPAIR_TXN_CODE_ID | NUMBER | | 18 | | Represents the code to which this repair transaction is applicable. Foreign key to cse_condition_event_codes_b table. |
| WORK_ACCOMPLISHED_CODE_ID | NUMBER | | 18 | | Represents the accomplishment code recorded at resource transaction. Foreign key to cse_condition_event_codes_b table. |
| WORKSTATION_ID | NUMBER | | 18 | | Foreign key to the workstation used when performing this transaction. |
| ASSEMBLY_ASSET_ID | NUMBER | | 18 | | The work order asset for which the resource transactions are performed. |
| SERVICE_WIP_FLAG | VARCHAR2 | 1 | | | Flag indicating whether service wip accounting is enabled for the transaction. This is used in Field Service work orders. |
| EXECUTION_RUN_NUMBER | NUMBER | | | | A number that uniquely identifies an execution run within a work order. Indicates the execution run number against which the resource transaction is reported. |
| REWORK_FLAG | VARCHAR2 | 1 | | | Flag indicating whether the resource transaction needs to be considered for rework as part of the operation where it is being reported. Valid values: Y, N, or NULL (treated as N). |
| CREATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |

Note: this table has approximately 129 columns in Oracle's documentation. The 54 columns above (identifiers linking to the work order/operation/resource, resource type/basis/usage-rate/charge-type costing attributes, transaction type/date/quantity/UOM, source-system traceability, costing-interface status, equipment/labor/person charge references, a minimal set of project (PJC_) references, the maintenance-specific repair/workstation/asset columns, and the standard who columns) were retained for brevity. Roughly 75 columns were omitted, covering: the remaining PJC_ (Project Costing) segments beyond the two retained (PJC_CONTEXT_CATEGORY, PJC_EXPENDITURE_TYPE_ID, PJC_EXPENDITURE_ITEM_DATE, PJC_ORGANIZATION_ID, PJC_BILLABLE_FLAG, PJC_CAPITALIZABLE_FLAG, PJC_WORK_TYPE_ID, PJC_CONTRACT_ID, PJC_CONTRACT_LINE_ID, PJC_FUNDING_ALLOCATION_ID, and the ten PJC_RESERVED_ATTRIBUTE and ten PJC_USER_DEF_ATTRIBUTE segments); LAST_UPDATE_LOGIN; the descriptive flexfield segment sets (ATTRIBUTE_CATEGORY, ATTRIBUTE_CHAR1–20, ATTRIBUTE_NUMBER1–10, ATTRIBUTE_DATE1–5, ATTRIBUTE_TIMESTAMP1–5); and the Enterprise Service Scheduler columns (REQUEST_ID, JOB_DEFINITION_NAME, JOB_DEFINITION_PACKAGE).
