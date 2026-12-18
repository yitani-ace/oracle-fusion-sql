# PO_DOCUMENT_TYPES_ALL_B

**Module:** Purchasing
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** PO
**Source:** Oracle Fusion Cloud Procurement 26C — https://docs.oracle.com/en/cloud/saas/procurement/26c/oedmp/podocumenttypesallb-10869.html

## Description
PO_DOCUMENT_TYPES_ALL_B contains information about default, control, and option information you provide to customize Oracle Purchasing document management for your company's needs. PO_DOCUMENT_TYPES_ALL_B corresponds to the Document Types window.

## Primary Key
| Constraint Name | Columns |
| --- | --- |
| PO_DOCUMENT_TYPES_ALL_B_PK | DOCUMENT_TYPE_CODE, DOCUMENT_SUBTYPE, PRC_BU_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments | Flexfield-mapping |
| --- | --- | --- | --- | --- | --- | --- |
| DOCUMENT_TYPE_CODE | VARCHAR2 | 25 |  | Yes | Document type |  |
| RESPONSE_TEMPLATE_CODE | VARCHAR2 | 240 |  |  | RESPONSE_TEMPLATE_CODE |  |
| CO_CONT_TERMS_LAYOUT_CODE | VARCHAR2 | 240 |  |  | Contract Terms change order layout |  |
| DOCUMENT_SUBTYPE | VARCHAR2 | 25 |  | Yes | Document subtype |  |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |  |
| CO_LAYOUT_TEMPLATE | VARCHAR2 | 240 |  |  | CO_LAYOUT_TEMPLATE |  |
| CO_TEMPLATE_ID | NUMBER |  | 18 |  | CO_TEMPLATE_ID |  |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |  |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |  |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |  |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 |  |  | Who column: indicates the session login associated to the user who last updated the row. |  |
| ATTRIBUTE_CATEGORY | VARCHAR2 | 30 |  |  | Descriptive Flexfield: structure definition of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE1 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE2 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE3 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE4 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE5 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE6 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE7 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE8 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE9 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE10 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE11 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE12 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE13 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE14 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE15 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE16 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE17 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE18 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE19 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE20 | VARCHAR2 | 150 |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_NUMBER1 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_NUMBER2 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_NUMBER3 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_NUMBER4 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_NUMBER5 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_NUMBER6 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_NUMBER7 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_NUMBER8 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_NUMBER9 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_NUMBER10 | NUMBER |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_DATE1 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_DATE2 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_DATE3 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_DATE4 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_DATE5 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_DATE6 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_DATE7 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_DATE8 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_DATE9 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_DATE10 | DATE |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_TIMESTAMP1 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_TIMESTAMP2 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_TIMESTAMP3 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_TIMESTAMP4 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_TIMESTAMP5 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_TIMESTAMP6 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_TIMESTAMP7 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_TIMESTAMP8 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_TIMESTAMP9 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| ATTRIBUTE_TIMESTAMP10 | TIMESTAMP |  |  |  | Descriptive Flexfield: segment of the user descriptive flexfield. | Purchasing Document Types (PO_DOCUMENT_TYPES) |
| PRC_BU_ID | NUMBER |  | 18 | Yes | Procurement Business Unit Unique Identifier |  |
| DOCUMENT_TEMPLATE_CODE | VARCHAR2 | 240 |  |  | Document Template Indicator |  |
| CONTRACT_TEMPLATE_CODE | VARCHAR2 | 240 |  |  | Contract Template Indicator |  |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. The number is compared at the start and end of a transaction to detect whether another session has updated the row since it was queried. |  |
| TEMPLATE_EXISTS_FLAG | VARCHAR2 | 1 |  |  | Obsolete - A flag to indicate whether the specified template exists in the correct report in BI Publisher |  |
| NEG_BUYER_PDF_LAYOUT_NAME | VARCHAR2 | 240 |  |  | Data Model Based Negotiation Buyer Layout Pdf Template Name (Negotiation Control) |  |
| NEG_SUPPLIER_PDF_LAYOUT_NAME | VARCHAR2 | 240 |  |  | Data Model Based Negotiation Supplier Layout Pdf Template Name (Negotiation Control) |  |
