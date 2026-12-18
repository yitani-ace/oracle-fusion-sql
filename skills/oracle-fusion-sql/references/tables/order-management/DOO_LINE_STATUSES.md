# DOO_LINE_STATUSES

**Module:** Order Management
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** DOO
**Source:** Oracle Fusion Cloud SCM 26A — https://docs.oracle.com/en/cloud/saas/supply-chain-and-manufacturing/26a/oedsc/doolinestatuses-22483.html

## Description
Defines the list of all statuses that are eligible for assignment to a fulfillment line.

## Primary Key
| Name | Columns |
| --- | --- |
| DOO_LINE_STATUSES_PK | LINE_STATUS_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| LINE_STATUS_ID | NUMBER |  | 18 | Yes | Unique identifier for the status code that is eligible to be used for fulfillment line status. |
| STATUS_CODE | VARCHAR2 | 30 |  | Yes | The status code that is eligible to be used on a fulfillment line. |
| DEFAULT_FLAG | VARCHAR2 | 1 |  |  | Indicates the starting value of a fulfillment line status. |
| ORCHESTRATION_APPLICATION_ID | NUMBER |  | 18 |  | Reference to the unique identifier of the Orchestration Application. |
| OBJECT_VERSION_NUMBER | NUMBER |  | 9 | Yes | Used to implement optimistic locking. |
| CREATION_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP |  |  | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 |  | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 |  |  | Who column: indicates the session login associated to the user who last updated the row. |

Note: this table also carries a large block of `ATTRIBUTE_CHAR1-20` / `ATTRIBUTE_NUMBER1-10` / `ATTRIBUTE_DATE1-5` / `ATTRIBUTE_TIMESTAMP1-5` descriptive-flexfield segment columns plus internal seed-data tracking columns (`SEED_DATA_SOURCE`, `ORA_SEED_SET1/2`), omitted here since they're rarely used in reporting — see the source URL for the complete list.
