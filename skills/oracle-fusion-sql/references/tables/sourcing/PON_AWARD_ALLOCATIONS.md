# PON_AWARD_ALLOCATIONS

**Module:** Sourcing
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** PON
**Source:** Oracle Fusion Cloud Procurement 26C — https://docs.oracle.com/en/cloud/saas/procurement/26c/oedmp/ponawardallocations-12303.html

## Description
PON_AWARD_ALLOCATIONS contains the allocation of each awarded response to the backing requisitions for a particular negotiation line. This table will have rows only if the negotiation line originated from a backing requisition.

## Primary Key
| Constraint Name          | Columns                                       |
| ------------------------ | --------------------------------------------- |
| PON_AWARD_ALLOCATIONS_PK | ORIG_REQ_LINE_ID, BID_LINE_NUMBER, BID_NUMBER |

## Columns
| Name                  | Datatype  | Length | Precision | Not-null | Comments                                                                                                                                                                                                                                      |
| --------------------- | --------- | ------ | --------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AUCTION_HEADER_ID     | NUMBER    |        | 18        | Yes      | Negotiation reference for the allocation                                                                                                                                                                                                      |
| BID_NUMBER            | NUMBER    |        | 18        | Yes      | Bid reference for the allocation                                                                                                                                                                                                              |
| BID_LINE_NUMBER       | NUMBER    |        |           | Yes      | Bid Line reference for the allocation                                                                                                                                                                                                         |
| ORIG_REQ_LINE_ID      | NUMBER    |        | 18        | Yes      | Original requisition line Id allocated to                                                                                                                                                                                                     |
| ORIG_REQ_HEADER_ID    | NUMBER    |        | 18        | Yes      | Original Requisition Header Id allocated to                                                                                                                                                                                                   |
| ALLOCATED_QTY         | NUMBER    |        |           |          | Quantity allocated to Requisition line                                                                                                                                                                                                        |
| SPLIT_REQ_LINE_ID     | NUMBER    |        | 18        |          | New Requisition Line Id after Requisition split                                                                                                                                                                                               |
| AUCTION_LINE_NUMBER   | NUMBER    |        |           | Yes      | Line number of the negotiation line                                                                                                                                                                                                           |
| CREATED_BY            | VARCHAR2  | 64     |           | Yes      | Who column: indicates the user who created the row.                                                                                                                                                                                           |
| CREATION_DATE         | TIMESTAMP |        |           | Yes      | Who column: indicates the date and time of the creation of the row.                                                                                                                                                                           |
| LAST_UPDATED_BY       | VARCHAR2  | 64     |           | Yes      | Who column: indicates the user who last updated the row.                                                                                                                                                                                      |
| LAST_UPDATE_DATE      | TIMESTAMP |        |           | Yes      | Who column: indicates the date and time of the last update of the row.                                                                                                                                                                        |
| LAST_UPDATE_LOGIN     | VARCHAR2  | 32     |           |          | Who column: indicates the session login associated to the user who last updated the row.                                                                                                                                                      |
| OBJECT_VERSION_NUMBER | NUMBER    |        | 9         | Yes      | Used to implement optimistic locking. This number is incremented every time that the row is updated. The number is compared at the start and end of a transaction to detect whether another session has updated the row since it was queried. |
