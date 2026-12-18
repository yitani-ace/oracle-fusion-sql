# DOO_FULFILL_LINE_DETAILS

**Module:** Order Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** DOO
**Source:** Oracle Fusion Cloud SCM 25C — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25c/oedsc/doofulfilllinedetails-10237.html

## Description
This table contains information on details of the fulfillment line with respect to billing, shipment, and receiving milestones (waybill/tracking numbers, RMA receipt references, trade compliance results).

## Primary Key
| Name | Columns |
| --- | --- |
| DOO_FULFILL_LINE_DETAILS_PK | FULFILL_LINE_DETAIL_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| FULFILL_LINE_DETAIL_ID | NUMBER |  | 18 | Yes | Unique identifier of the fulfillment line detail record. |
| FULFILL_LINE_ID | NUMBER |  | 18 |  | Reference to the unique identifier of a fulfillment line |
| TASK_TYPE | VARCHAR2 | 50 |  |  | A task classification that assigns default attributes to tasks and controls task processing. |
| STATUS | VARCHAR2 | 30 |  |  | State or condition of a fulfillment line. |
| STATUS_ASOF_DATE | DATE |  |  |  | The date the transaction occurred. |
| QUANTITY | NUMBER |  |  |  | Quantity of goods/services that was fulfilled by supplier. |
| SHIPMENT_REQUESTED_QUANTITY | NUMBER |  |  |  | Requested quantity for the shipment in the shipment advice that inventory management sends to order management; used to split the fulfillment line according to shipment tolerance. |
| SECONDARY_QUANTITY | NUMBER |  |  |  | Shipped, received, or delivered quantity on the fulfillment line in the secondary unit of measure. |
| PENDING_SHIPMENT_QUANTITY | NUMBER |  |  |  | OBSOLETE — pending/unshipped quantity that shipping sends to order management after it ships the line; used to determine whether to split the fulfillment line. |
| BILLING_TRANSACTION_NUMBER | VARCHAR2 | 30 |  |  | Unique number for supplier invoice. |
| BILLING_TRANSACTION_DATE | DATE |  |  |  | The date that appears on a customer invoice; used to calculate the invoice due date per customer payment terms. |
| BILLING_TRANSACTION_AMOUNT | NUMBER |  |  |  | Bank charge amount. |
| CUSTOMER_TRX_LINE_ID | NUMBER |  | 18 |  | Unique identifier for the Billing Line |
| WAYBILL_NUMBER | VARCHAR2 | 30 |  |  | Waybill or airbill number for the shipment. |
| BILL_OF_LADING_NUMBER | VARCHAR2 | 120 |  |  | Carrier's contract and receipt for goods being transported from origin to destination. |
| TRACKING_NUMBER | VARCHAR2 | 120 |  |  | Unique identification provided by carriers to track the shipment during transportation. |
| DELIVERY_NAME | VARCHAR2 | 120 |  |  | A separately identifiable collection of goods or materials carried under a single bill of lading. |
| ACTUAL_DELIVERY_DATE | TIMESTAMP |  |  |  | The actual date when the item is delivered. |
| AVAILABILITY_SHIP_DATE | TIMESTAMP |  |  |  | Available-to-ship date for a supply detail line sent to DOO (populated on exception). |
| EXCEPTION_FLAG | VARCHAR2 | 1 |  |  | Set when the available-to-ship date is past the need-by date or supply is unavailable for the fulfillment line. |
| RMA_RECEIPT_NUMBER | VARCHAR2 | 50 |  |  | Receipt header number sent by the receiving system. |
| RMA_RECEIPT_LINE_NUMBER | VARCHAR2 | 50 |  |  | Line number of the receipt sent by the receiving system. |
| RMA_RECEIPT_DATE | DATE |  |  |  | Actual receipt date sent by the receiving fulfillment system. |
| RMA_RECEIPT_TRANSACTION_ID | NUMBER |  | 18 |  | Unique transaction identifier in Receiving |
| TRADE_COMPLIANCE_TYPE_CODE | VARCHAR2 | 30 |  |  | Native type code from Global Trade Management |
| TRADE_COMPLIANCE_RESULT_CODE | VARCHAR2 | 30 |  |  | Result of trade compliance screening |
| TRADE_COMPLIANCE_CODE | VARCHAR2 | 30 |  |  | Trade compliance code for screening result |
| TRADE_COMPLIANCE_EXPLANATION | VARCHAR2 | 1000 |  |  | Explanation for trade compliance screening result |
| REFERENCE_FLINE_DETAIL_ID | NUMBER |  | 18 |  | Used by change management to associate the change order's fline-details ID with the original order's fline-details ID. |
| DELTA_TYPE | NUMBER |  | 18 |  | Internal column used by change processing framework for tracking type of change (update, cancel, etc). |
| MODIFIED_FLAG | VARCHAR2 | 1 |  |  | Indicates that the row has been modified in the version currently submitted |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 |  |  | Who column: indicates the session login associated to the user who last updated the row. |

Note: Oracle's source page flags `PENDING_SHIPMENT_QUANTITY` as Obsolete via an extra "Status" column.
