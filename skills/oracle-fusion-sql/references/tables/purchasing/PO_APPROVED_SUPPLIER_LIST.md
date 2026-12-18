# PO_APPROVED_SUPPLIER_LIST

**Module:** Purchasing
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** PO
**Source:** Oracle Fusion Cloud Procurement 26C — https://docs.oracle.com/en/cloud/saas/procurement/26c/oedmp/poapprovedsupplierlist-8512.html

## Description
PO_APPROVED_SUPPLIER_LIST stores the relationship between an item or commodity; a supplier, distributor, or manufacturer; ship-to organizations; and approval/certification status.

## Primary Key
| Constraint Name | Columns |
| --- | --- |
| PO_APPROVED_SUPPLIER_LIST_PK | ASL_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments | Flexfield-mapping |
| --- | --- | --- | --- | --- | --- | --- |
| ASL_ID | NUMBER |  | 18 | Yes | ASL unique identifier |  |
| PRC_BU_ID | NUMBER |  | 18 |  | ASL's Procurement Business Unit |  |
| USING_ORGANIZATION_ID | NUMBER |  | 18 | Yes | Ship-to organization using this record |  |
| OWNING_ORGANIZATION_ID | NUMBER |  | 18 |  | Stores the Inventory Organization ID which the Item Belongs to. For Category based ASL's this will have a value of NULL. |  |
| VENDOR_BUSINESS_TYPE | VARCHAR2 | 25 |  | Yes | Business type of Distributor, Direct, or Manufacturer |  |
| ASL_STATUS_ID | NUMBER |  | 18 | Yes | Approval/certification status |  |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |  |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |  |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |  |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |  |
| MANUFACTURER_ID | NUMBER |  | 18 |  | Manufacturer |  |
| VENDOR_ID | NUMBER |  | 18 |  | Supplier |  |
| ITEM_ID | NUMBER |  | 18 |  | Item |  |
| CATEGORY_ID | NUMBER |  | 18 |  | Category |  |
| VENDOR_SITE_ID | NUMBER |  | 18 |  | Supplier site |  |
| PRIMARY_VENDOR_ITEM | VARCHAR2 | 300 |  |  | Supplier, Manufacturer, or Distributor item number |  |
| MANUFACTURER_ASL_ID | NUMBER |  | 18 |  | Manufacturer associated with distributor |  |
| REVIEW_BY_DATE | DATE |  |  |  | Review by date |  |
| COMMENTS | VARCHAR2 | 240 |  |  | Comments |  |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 30 |  |  | Descriptive Flexfield: structure definition of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE1 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE2 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE3 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE4 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE5 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE6 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE7 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE8 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE9 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE10 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE11 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE12 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE13 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE14 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE15 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE16 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE17 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE18 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE19 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE20 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_NUMBER1 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_NUMBER2 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_NUMBER3 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_NUMBER4 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_NUMBER5 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_NUMBER6 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_NUMBER7 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_NUMBER8 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_NUMBER9 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_NUMBER10 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_DATE1 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_DATE2 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_DATE3 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_DATE4 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_DATE5 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_DATE6 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_DATE7 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_DATE8 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_DATE9 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_DATE10 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_TIMESTAMP1 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_TIMESTAMP2 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_TIMESTAMP3 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_TIMESTAMP4 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_TIMESTAMP5 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_TIMESTAMP6 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_TIMESTAMP7 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_TIMESTAMP8 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_TIMESTAMP9 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| ATTRIBUTE_TIMESTAMP10 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Approved Supplier List Item (PO_APPROVED_SUPPLIER_LIST) |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 |  |  | Who column: indicates the session login associated to the user who last updated the row. |  |
| REQUEST_ID | NUMBER |  | 18 |  | Enterprise Service Scheduler: indicates the request ID of the job that created or last updated the row. |  |
| JOB_DEFINITION_NAME | VARCHAR2 | 100 |  |  | Enterprise Service Scheduler: indicates the name of the job that created or last updated the row. |  |
| JOB_DEFINITION_PACKAGE | VARCHAR2 | 900 |  |  | Enterprise Service Scheduler: indicates the package name of the job that created or last updated the row. |  |
| PROGRAM_NAME | VARCHAR2 | 30 |  |  | PROGRAM_NAME |  |
| PROGRAM_APP_NAME | VARCHAR2 | 50 |  |  | PROGRAM_APP_NAME |  |
| DISABLE_FLAG | VARCHAR2 | 1 |  |  | Indicator of whether the ASL entry has been disabled |  |
| IP_CATEGORY_ID | NUMBER |  | 18 |  | IP Category identifier |  |
| LAST_UPDATED_PROGRAM | VARCHAR2 | 255 |  |  | Last Updated Program |  |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. The number is compared at the start and end of a transaction to detect whether another session has updated the row since it was queried. |  |
