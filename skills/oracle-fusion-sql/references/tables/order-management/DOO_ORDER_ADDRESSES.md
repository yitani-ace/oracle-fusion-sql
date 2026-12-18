# DOO_ORDER_ADDRESSES

**Module:** Order Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** DOO
**Source:** Oracle Fusion Cloud SCM 25D — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/25d/oedsc/dooorderaddresses-29596.html

## Description
This table stores the addresses and contact information for orders and fulfillment lines in Distributed Order Orchestration (DOO) — a point-in-time snapshot of the ship-to/bill-to and other address uses captured against a sales order, independent of the underlying Trading Community Architecture (TCA) party/site data that may later change. Each row is tied back to the order header through the direct foreign key `HEADER_ID` → `DOO_HEADERS_ALL.HEADER_ID`. Where the address is specific to a fulfillment line rather than the whole order, it also carries `FULFILL_LINE_ID` → `DOO_FULFILL_LINES_ALL.FULFILL_LINE_ID`; there is no direct foreign key from this table to `DOO_LINES_ALL` — a report that needs the orchestration order *line* (as opposed to the fulfillment line) for an address must join `DOO_ORDER_ADDRESSES.FULFILL_LINE_ID` → `DOO_FULFILL_LINES_ALL.FULFILL_LINE_ID` → `DOO_FULFILL_LINES_ALL.LINE_ID` → `DOO_LINES_ALL.LINE_ID`. Header-level addresses (order-wide ship-to/bill-to that are not tied to a specific fulfillment line) have `FULFILL_LINE_ID` null.

`ADDRESS_USE_TYPE` identifies the role the address plays on the order (for example ship-to, bill-to, and similar uses). The remaining identifiers — `PARTY_ID`, `PARTY_SITE_ID`, `CUST_ACCT_ID`, `CUST_ACCT_SITE_USE_ID`, `CONTACT_ID`, `CUST_ACCOUNT_CONTACT_ID`, and `PREF_CONTACT_POINT_ID` — reference the corresponding customer/party, site, and contact records in the TCA and Receivables customer-account tables at the time the order was placed. `REFERENCE_ADDRESS_ID`, `DELTA_TYPE`, and `MODIFIED_FLAG` are used by DOO's change-management framework to track how an order address changed across a change order relative to the original order.

## Primary Key
| Name | Columns |
| --- | --- |
| DOO_ORDER_ADDRESSES_PK | ADDRESS_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| ADDRESS_ID | NUMBER |  | 18 | Yes | System generated unique identifier. |
| HEADER_ID | NUMBER |  | 18 | Yes | Identifier of the order that uses this address. |
| PARTY_ID | NUMBER |  | 18 |  | Identifier of a party associated with the order. |
| FULFILL_LINE_ID | NUMBER |  | 18 |  | Identifier of an order fulfillment line this address is associated with. |
| CUST_ACCT_ID | NUMBER |  | 18 |  | Identifier of a customer account. |
| PARTY_SITE_ID | NUMBER |  | 18 |  | Identifier of a party site associated with the order. |
| CUST_ACCT_SITE_USE_ID | NUMBER |  | 18 |  | Identifier of a customer account site use. |
| ADDRESS_USE_TYPE | VARCHAR2 | 30 |  | Yes | Identifies the different address types such as ship-to, bill-to, etc. |
| CONTACT_ID | NUMBER |  | 18 |  | Identifier of a 'CONTACT' relationship. |
| CUST_ACCOUNT_CONTACT_ID | NUMBER |  | 18 |  | Identifier of a customer account contact. |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. This number is incremented every time that the row is updated. The number is compared at the start and end of a transaction to detect whether another session has updated the row since it was queried. |
| PREF_CONTACT_POINT_ID | NUMBER |  | 18 |  | Identifier of a contact point of a contact associated with the order. |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 |  |  | Who column: indicates the session login associated to the user who last updated the row. |
| REFERENCE_ADDRESS_ID | NUMBER |  | 18 |  | Used by change management to associate the change order's order address id with the original order's order address id. |
| DELTA_TYPE | NUMBER |  | 18 |  | Internal column used by change processing framework for tracking type of change like update, cancel, etc. |
| MODIFIED_FLAG | VARCHAR2 | 1 |  |  | Indicates that the row has been modified in the version currently submitted. |
