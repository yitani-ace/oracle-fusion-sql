# INV_ORG_PARAMETERS

**Module:** Inventory Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** INV
**Source:** Oracle Fusion Cloud SCM 25D — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/oedsc/invorgparameters-27266.html

## Description
INV_ORG_PARAMETERS maintains a set of default options like locator, lot, and serial controls; item sourcing etc. for each organization defined in Oracle Inventory. Each organization's item master organization (MASTER_ORGANIZATION_ID) is maintained here. You specify which manufacturing calendar the organization will use (CALENDAR_CODE), as well as the set of exceptions to this calendar (CALENDAR_EXCEPTION_SET_ID). NEGATIVE_INV_RECEIPT_CODE indicates whether this organization will allow negative balances in inventory. It is used in the transaction system to ensure, for example, that you do not over-issue a particular item (if you have indicated that negative balances are not allowed). For lot number and serial number auto-generation, you can specify whether you want the numbers generated from defaults defined at the organization level or the item level (LOT_NUMBER_GENERATION, SERIAL_NUMBER_GENERATION). You can also specify uniqueness constraints for lot numbers (LOT_NUMBER_UNIQUENESS) and serial numbers (SERIAL_NUMBER_TYPE).

## Primary Key
| Name | Columns |
| --- | --- |
| INV_ORG_PARAMETERS_PK | ORGANIZATION_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments | Flexfield-mapping |
| --- | --- | --- | --- | --- | --- | --- |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |  |
| TRACK_COUNTRY_OF_ORIGIN_FLAG | VARCHAR2 | 1 |  |  | If true, tracking by country of origin is enabled on this inventory organization and materials management transactions can gather these details. Default is false. |  |
| FILL_KILL_TRANSFER_ORDERS_FLAG | VARCHAR2 | 1 |  |  | Determines if remaining quantities on transfer order lines will be cancelled during pick release, pick confirm, and ship confirm processing. |  |
| ORGANIZATION_ID | NUMBER |  | 18 | Yes | Organization identifier. |  |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |  |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |  |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |  |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 |  |  | Who column: indicates the session login associated to the user who last updated the row. |  |
| ORGANIZATION_CODE | VARCHAR2 | 18 |  |  | Organization code. |  |
| MASTER_ORGANIZATION_ID | NUMBER |  | 18 |  | Item master organization identifier. |  |
| BUSINESS_UNIT_ID | NUMBER |  | 18 |  | Business Unit of the Organization. |  |
| LEGAL_ENTITY_ID | NUMBER |  | 18 |  | Legal Entity of the Organization. |  |
| SCHEDULE_ID | NUMBER |  | 18 |  | Calendar - referenced from CRM Scheduler. |  |
| DEFAULT_PICKING_RULE_ID | NUMBER |  | 18 |  | Default picking rule code. |  |
| DEFAULT_LOCATOR_ORDER_VALUE | NUMBER |  |  |  | Default picking order of locators. |  |
| DEFAULT_SUBINV_ORDER_VALUE | NUMBER |  |  |  | Default picking order for subinventories. |  |
| NEGATIVE_INV_RECEIPT_CODE | NUMBER |  |  |  | Indicates whether negative balances are allowed. |  |
| STOCK_LOCATOR_CONTROL_CODE | VARCHAR2 | 30 |  |  | Stock locator control code. |  |
| SOURCE_ORGANIZATION_ID | NUMBER |  | 18 |  | Organization to source items from. |  |
| SOURCE_SUBINVENTORY | VARCHAR2 | 10 |  |  | Subinventory to source items from. |  |
| SOURCE_TYPE | VARCHAR2 | 30 |  |  | Inventory or supplier source type. |  |
| SERIAL_NUMBER_TYPE | VARCHAR2 | 30 |  |  | Serial number uniqueness control. |  |
| AUTO_SERIAL_ALPHA_PREFIX | VARCHAR2 | 80 |  |  | Organization-level serial number prefix. |  |
| START_AUTO_SERIAL_NUMBER | VARCHAR2 | 80 |  |  | Organization-level starting serial number. |  |
| AUTO_LOT_ALPHA_PREFIX | VARCHAR2 | 80 |  |  | Organization-level prefix for lot numbers. |  |
| LOT_NUMBER_UNIQUENESS | VARCHAR2 | 30 |  |  | Lot number uniqueness control. |  |
| LOT_NUMBER_GENERATION | VARCHAR2 | 30 |  |  | Lot number generation control. |  |
| LOT_NUMBER_ZERO_PADDING | VARCHAR2 | 30 |  |  | Lot number padding control. |  |
| LOT_NUMBER_LENGTH | NUMBER |  |  |  | Total lot number length. |  |
| STARTING_REVISION | VARCHAR2 | 18 |  |  | Default starting item revision. |  |
| LPN_PREFIX | VARCHAR2 | 10 |  |  | License plate number prefix. |  |
| LPN_SUFFIX | VARCHAR2 | 10 |  |  | License plate number suffix. |  |
| LPN_STARTING_NUMBER | NUMBER |  |  |  | License plate number starting value. |  |
| TOTAL_LPN_LENGTH | NUMBER |  |  |  | Total license plate number length. |  |
| UCC_128_SUFFIX_FLAG | VARCHAR2 | 1 |  |  | UCC-128 suffix flag. |  |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 30 |  |  | Descriptive Flexfield: structure definition of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE1 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE2 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE3 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE4 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE5 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE6 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE7 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE8 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE9 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE10 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE11 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE12 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE13 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE14 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| ATTRIBUTE15 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Organization parameters (INV_ORG_PARAMETERS) |
| SERIAL_NUMBER_GENERATION | VARCHAR2 | 30 |  |  | Serial number generation control. |  |
| GLOBAL_ATTRIBUTE_CATEGORY | VARCHAR2 | 30 |  |  | Global Descriptive Flexfield: structure definition of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE1 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE2 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE3 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE4 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE5 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE6 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE7 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE8 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE9 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE10 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE11 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE12 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE13 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE14 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE15 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE16 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE17 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE18 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE19 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| GLOBAL_ATTRIBUTE20 | VARCHAR2 | 150 |  |  | Global Descriptive Flexfield: segment of the global descriptive flexfield. |  |
| MO_PICK_CONFIRM_REQUIRED | NUMBER |  |  |  | Flag indicating whether pick confirmation is required. |  |
| OVPK_TRANSFER_ORDERS_ENABLED | VARCHAR2 | 1 |  |  | Overpick transfer orders enabled flag. |  |
| ALLOCATE_SERIAL_FLAG | VARCHAR2 | 1 |  |  | Indicates if allocation will happen at serial level for serial controlled items. |  |
| DISTRIBUTED_ORGANIZATION_FLAG | VARCHAR2 | 1 |  |  | Distributed organization flag. |  |
| ALLOW_DIFFERENT_STATUS | NUMBER |  |  |  | Indicates whether a transfer / receipt transaction is allowed where the default or lot status differs from the destination lot status. |  |
| CHILD_LOT_ALPHA_PREFIX | VARCHAR2 | 80 |  |  | Alphanumeric prefix for child lot number. Used where Generation is Parent + Child. |  |
| CHILD_LOT_NUMBER_LENGTH | NUMBER |  |  |  | Total length of the child lot number (including the prefix). |  |
| CHILD_LOT_VALIDATION_FLAG | VARCHAR2 | 1 |  |  | Indicates whether manually entered child lot numbers should be validated against the naming format. |  |
| CHILD_LOT_ZERO_PADDING_FLAG | VARCHAR2 | 1 |  |  | Indicates whether the child lot name should be padded with zeros (up to the total length). |  |
| COPY_LOT_ATTRIBUTE_FLAG | VARCHAR2 | 1 |  |  | Indicates whether lot attributes for the child should be copied from the parent or the item master. |  |
| CREATE_LOT_UOM_CONVERSION | NUMBER |  |  |  | Indicates whether or not lot specific conversions should be created at receipt. |  |
| PARENT_CHILD_GENERATION_FLAG | VARCHAR2 | 1 |  |  | Indicates the sequence used for child lot name generation and the format used. Valid values are Parent and Parent + Child. |  |
| AUTO_DEL_ALLOC_FLAG | VARCHAR2 | 1 |  |  | Delete allocations after source is cancelled. |  |
| ENFORCE_LOCATOR_ALIS_UNQ_FLAG | VARCHAR2 | 1 |  |  | Indicates whether the locators alias should be unique or not in an organization. |  |
| PRE_FILL_PICKED_QTY | VARCHAR2 | 1 |  |  | Indicates if the picked quantities field will be pre-filled or not. |  |
| CAPTURE_PICKING_EXCEPTION | VARCHAR2 | 1 |  |  | Capture picking exceptions. |  |
| INVENTORY_FLAG | VARCHAR2 | 1 |  | Yes | Indicates the organization is inventory enabled. |  |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated, and compared at the start and end of a transaction to detect whether another session has updated the row since it was queried. |  |
| QA_SKIPPING_INSP_FLAG | VARCHAR2 | 1 |  |  | Oracle Quality skipping inspection flag. |  |
| WCS_ENABLED | VARCHAR2 | 1 |  |  | Warehouse Control System enabled. |  |
| EAM_ENABLED_FLAG | VARCHAR2 | 1 |  |  | Organization is EAM enabled. |  |
| WMS_ENABLED_FLAG | VARCHAR2 | 1 |  |  | WMS (Warehouse Management System) organization. |  |
| MAINT_ORGANIZATION_ID | NUMBER |  | 18 |  | Maintenance organization identifier. |  |
| TRADING_PARTNER_ORG_FLAG | VARCHAR2 | 1 |  |  | Indicates if the organization is a trading partner to any original equipment manufacturer. |  |
| PREGEN_PUTAWAY_TASKS_FLAG | NUMBER |  |  |  | Pregenerate putaway tasks flag. |  |
| REGENERATION_INTERVAL | NUMBER |  |  |  | Regeneration interval. |  |
| TIMEZONE_ID | NUMBER |  |  |  | Identifier for timezone. |  |
| DEFAULT_WMS_PICKING_RULE_ID | NUMBER |  | 18 |  | Default WMS picking rule identifier. |  |
| DEFAULT_PUT_AWAY_RULE_ID | NUMBER |  | 18 |  | Default put away rule - used by WMS only. |  |
| DEFAULT_CARTON_RULE_ID | NUMBER |  | 18 |  | Default cartonization rule for this organization - used by WMS only. |  |
| DEFAULT_CYC_COUNT_HEADER_ID | NUMBER |  | 18 |  | Default cycle count header for this organization - used by WMS only. |  |
| CROSSDOCK_FLAG | NUMBER |  |  |  | Flag indicates whether crossdocking occurs by default for this organization - used by WMS only. |  |
| CARTONIZATION_FLAG | NUMBER |  |  |  | Flag indicates whether cartonization occurs by default in this organization - used for WMS only. |  |
| PROJECT_REFERENCE_ENABLED | NUMBER |  |  |  | Project reference enabled flag that indicates whether project references are allowed in the organization or not. |  |
| PROJECT_CONTROL_LEVEL | NUMBER |  |  |  | Project control level that specifies whether project references are being tracked at the project or task level. |  |
| PM_COST_COLLECTION_ENABLED | NUMBER |  |  |  | Project Manufacturing cost collection enabled flag that indicates whether costs will be collected for project references within the organization or not. |  |
| JOB_DEFINITION_NAME | VARCHAR2 | 100 |  |  | Enterprise Service Scheduler: indicates the name of the job that created or last updated the row. |  |
| JOB_DEFINITION_PACKAGE | VARCHAR2 | 900 |  |  | Enterprise Service Scheduler: indicates the package name of the job that created or last updated the row. |  |
| REQUEST_ID | NUMBER |  | 18 |  | Enterprise Service Scheduler: indicates the request ID of the job that created or last updated the row. |  |
| PICK_QTY_DEFAULT_REASON_ID | NUMBER |  | 18 |  | Reason for capture picking exception. |  |
| FIFO_ORIG_RCPT_DATE_FLAG | VARCHAR2 | 1 |  |  | FIFO original receipt date flag. |  |
| ALLOW_NEG_ONHAND_CC_TXNS | VARCHAR2 | 1 |  |  | Allow negative onhand quantities due to cycle count transactions. |  |
| PURCHASING_BY_REVISION | VARCHAR2 | 1 |  |  | Determines if a revision is specified when a purchase order requisition is created for revision controlled items. |  |
| ROUND_REORDER_QTY_FLAG | VARCHAR2 | 1 |  |  | Provides the min-max reporting process with rounding options for reorder quantity. |  |
| REPLNSH_MOVE_ORDER_GROUPING | NUMBER |  | 5 |  | Enables you to create only one move order header per request, with each item having its own item. |  |
| FILL_KILL_MOVE_ORDER_FLAG | VARCHAR2 | 1 |  |  | Determines if user can close a partially allocated and transacted replenishment move order line. |  |
| PICK_SLIP_BATCH_SIZE | NUMBER |  | 10 |  | Determines the number of move order lines allocated during one commit cycle for replenishment move orders, and move order requisitions. |  |
| STANDARD_PACK_ENABLED | NUMBER |  | 5 |  | Determines if the organization has standard pack tracking enabled. |  |
| AUTO_BREAKDOWN_ENABLED | VARCHAR2 | 1 |  |  | If the FULL SP VISIBILITY organization parameter is enabled and this flag is checked, auto-breakdown transactions will happen in this organization. Changing this flag from Yes to No means subsequent transactions will not auto-breakdown. |  |
| ATTRIBUTE_NUMBER1 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_NUMBER2 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_NUMBER3 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_NUMBER4 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_NUMBER5 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_NUMBER6 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_NUMBER7 | NUMBER |  | 1 |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_NUMBER8 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_NUMBER9 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_NUMBER10 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_DATE1 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_DATE2 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_DATE3 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_DATE4 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_DATE5 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_TIMESTAMP1 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_TIMESTAMP2 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_TIMESTAMP3 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_TIMESTAMP4 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| ATTRIBUTE_TIMESTAMP5 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. |  |
| PROFIT_CENTER_BU_ID | NUMBER |  | 18 |  | Business unit that serves as the profit center. This may or may not be the same as the Management Business Unit. |  |
| PROFIT_CENTER_BUSINESS_UNIT_ID | NUMBER |  | 18 |  | Business unit that serves as the profit center. This may or may not be the same as the Management Business Unit. (Obsolete) |  |
| MANUAL_RECEIPT_EXP_AT_DEST | VARCHAR2 | 1 |  |  | Manual receipt at expense destination flag. Allows an inventory organization to indicate how to process internal material transfer orders. Valid values are Y/N. |  |
| MFG_PLANT_FLAG | VARCHAR2 | 1 |  |  | Indicates whether organization is a manufacturing plant or not. |  |
| CONTRACT_MFG_FLAG | VARCHAR2 | 1 |  |  | Indicates that the org will be modeled as a contract manufacturer. |  |
| SUPPLIER_ID | NUMBER |  | 18 |  | Mandatory if the parent field for contract manufacturing indication is selected. No default value. |  |
| SUPPLIER_SITE_ID | NUMBER |  | 18 |  | Mandatory if the parent field for contract manufacturing indication is selected. No default value. |  |
| TIMEZONE_CODE | VARCHAR2 | 50 |  |  | Identifier for timezone. |  |
| INTEGRATED_SYSTEM_CODE | VARCHAR2 | 25 |  |  | Models the choice when the organization is integrated to another system. Optional. |  |
| ITEM_GROUPING_CODE | VARCHAR2 | 20 |  |  | Models the choice of reference organization or definition organization. |  |
| ITEM_DEFINITION_ORG_ID | NUMBER |  | 18 |  | Indicates which organization serves as the definition for all items in this organization. If self-referential, it is a definition organization; if it points to any other organization, it is a reference organization. |  |
| GROUPING_JOB_STATUS | VARCHAR2 | 20 |  |  | Models the status of the last program job to validate or modify the item grouping behavior of this organization. Permitted values are null, SUBMITTED, FAILURE, SUCCESS. |  |
| GROUPING_JOB_ID | NUMBER |  | 18 |  | Identifier of the last program job called to validate or modify the item grouping behavior of this organization. |  |
| INTERNAL_CUSTOMER_FLAG | VARCHAR2 | 1 |  |  | True: the organization represents an internal customer and is associated to an account number and customer name. False: the organization does not represent an internal customer. Default is false. |  |
| CUSTOMER_ACCOUNT_NUMBER | VARCHAR2 | 30 |  |  | The account number of the customer when the organization represents an internal customer. |  |
| PARTY_ID | NUMBER |  | 18 |  | Indicates the identifier of the selected customer when the organization represents an internal customer. |  |
| USE_CUR_ITEM_COST_FLAG | VARCHAR2 | 1 |  |  | If true, the warehouse will default to use the current item cost in the Create Miscellaneous Transaction task. Default is false. |  |
| SPECIAL_HNDLNG_OVRPK_FLAG | VARCHAR2 | 1 |  |  | If Y, the warehouse supports overpicking and staging to accommodate material movements requiring special handling. Default is N. |  |
| FA_BOOK_TYPE_CODE | VARCHAR2 | 30 |  |  | The value that uniquely identifies the fixed asset book to be associated with the assets defined in this organization. |  |
| ALLOW_ITEM_SUBSTITUTIONS | VARCHAR2 | 1 |  |  | If true, the default setting to allow item substitutions is yes. Default is false. |  |
| WMS_WITH_MFG_ALM | VARCHAR2 | 1 |  |  | If true, the plant is integrated to WMS for manufacturing or maintenance. Default is false. |  |
| FILL_KILL_SALES_ORDER_FLAG | VARCHAR2 | 1 |  |  | If true, automatically cancel the remaining quantities on sales order backorder lines during pick release, pick confirm, or ship confirm. Default is false. |  |
| KANBAN_CARD_PREFIX | VARCHAR2 | 20 |  |  | The user supplied value to prefix each Kanban card number. Default value is the organization code followed by a dash, for example "VIND-". |  |
| KANBAN_CARD_START_NUMBER | NUMBER |  | 18 |  | The user supplied value for the first Kanban card number. Default is null, indicating Kanban is not enabled for the organization. |  |
| KANBAN_DOC_SEQ_ID | NUMBER |  | 18 |  | Kanban card document sequence identifier, referencing the FND document sequence. |  |
| KANBAN_DOC_SEQ_CAT_CODE | VARCHAR2 | 30 |  |  | Kanban card document sequence category code, referencing the FND document sequence category. |  |
| MAINT_TECH_WB_ENABLED_FLAG | VARCHAR2 | 1 |  |  | If true, the organization is enabled to be viewed in the maintenance technician workbench. Default is false. |  |
| EXPIRED_LOT_SUBINVENTORY | VARCHAR2 | 10 |  |  | The user selected subinventory where expiring lots will be quarantined. |  |
| EXPIRED_LOT_LOCATOR | NUMBER |  | 18 |  | The user selected locator in the subinventory where expiring lots will be quarantined. |  |

### Related foreign keys (for join reference)
| Foreign Table | Foreign Key Column |
| --- | --- |
| INV_SECONDARY_INVENTORIES | SOURCE_SUBINVENTORY, SOURCE_ORGANIZATION_ID |
