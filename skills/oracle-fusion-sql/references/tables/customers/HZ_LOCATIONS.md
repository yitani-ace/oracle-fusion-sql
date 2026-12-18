# HZ_LOCATIONS

**Module:** Sales, Fusion Service, and Field Service (Trading Community Architecture)
**Object type:** TABLE
**Schema:** FUSION
**Object owner:** HZ
**Source:** Oracle Fusion Cloud Sales, Fusion Service, and Field Service (Release: FA Latest — this guide's URLs are evergreen/not release-versioned) — https://docs.oracle.com/en/cloud/saas/sales/oedms/hzlocations-15553.html

## Description
Stores delivery/postal address information — building number, street address, postal code, and directions to a location — providing physical location detail for parties (organizations and people) and customer accounts. Also stores latitude/longitude, and is used to determine appropriate sales tax and VAT rates. `HZ_PARTY_SITES.LOCATION_ID` foreign-keys to this table; a location can be shared across multiple party sites (the same physical address reused for different parties).

## Primary Key
| Name | Columns |
| --- | --- |
| HZ_LOCATIONS_PK_ | LOCATION_ID |

## Columns
| Name | Datatype | Length | Precision | Not-null | Comments |
| --- | --- | --- | --- | --- | --- |
| LOCATION_ID | NUMBER | | 18 | Yes | Unique identifier for this location. |
| COUNTRY | VARCHAR2 | 2 | | | Country code, from FND_TERRITORY.TERRITORY_CODE. |
| ADDRESS1 | VARCHAR2 | 240 | | | First line of address. |
| ADDRESS2 | VARCHAR2 | 240 | | | Second line of address. |
| ADDRESS3 | VARCHAR2 | 240 | | | Third line of address. |
| ADDRESS4 | VARCHAR2 | 240 | | | Fourth line of address. |
| CITY | VARCHAR2 | 60 | | | City. |
| POSTAL_CODE | VARCHAR2 | 60 | | | Postal code. |
| POSTAL_PLUS4_CODE | VARCHAR2 | 20 | | | Four-digit extension to the US postal ZIP code. |
| STATE | VARCHAR2 | 60 | | | State. |
| PROVINCE | VARCHAR2 | 60 | | | Province. |
| COUNTY | VARCHAR2 | 60 | | | County. |
| ADDRESS_STYLE | VARCHAR2 | 30 | | | Context value for Flexible Address Format DFF. Do not use directly — join FND_TERRITORIES on COUNTRY = TERRITORY_CODE to get the address style. |
| BUILDING | VARCHAR2 | 240 | | | Specific building name or number at the address. |
| FLOOR_NUMBER | VARCHAR2 | 40 | | | Specific floor number at the address/building. |
| TIMEZONE_CODE | VARCHAR2 | 64 | | | Foreign key to FND_TIMEZONES_B.TIMEZONE_CODE. |
| LONGITUDE | NUMBER | | | | Longitude, for spatial proximity/containment purposes. |
| LATITUDE | NUMBER | | | | Latitude, for spatial proximity/containment purposes. |
| SALES_TAX_GEOCODE | VARCHAR2 | 30 | | | US Sales Tax Jurisdiction code (Vertex/Taxware geocode). |
| SALES_TAX_INSIDE_CITY_LIMITS | VARCHAR2 | 1 | | | 1=inside city limits, 0=outside. |
| VALIDATED_FLAG | VARCHAR2 | 1 | | | Y=validated, N=unvalidated. |
| VALIDATION_STATUS_CODE | VARCHAR2 | 30 | | | Standardized status code describing address validation results. |
| DATE_VALIDATED | DATE | | | | Date the address was last validated. |
| DO_NOT_VALIDATE_FLAG | VARCHAR2 | 1 | | | Indicates a location is not eligible for address validation. Default No. |
| ADDRESS_EFFECTIVE_DATE | DATE | | | | Date when the location is valid. |
| ADDRESS_EXPIRATION_DATE | DATE | | | | Date when the location is no longer valid. |
| PERSONAL_ADDRESS_FLAG | VARCHAR2 | 1 | | | Indicates if this is the personal address of the contact. |
| INTERNAL_FLAG | VARCHAR2 | 1 | | | Y identifies internal/legal location. Default N. |
| STATUS_FLAG | VARCHAR2 | 1 | | | Record status used to soft delete: A=active, I=inactive. |
| SHORT_DESCRIPTION | VARCHAR2 | 240 | | | Short description of the location. |
| DESCRIPTION | VARCHAR2 | 2000 | | | Extensive description of the location. |
| COMMENTS | VARCHAR2 | 2000 | | | Description for the location. |
| LOCATION_DIRECTIONS | VARCHAR2 | 640 | | | Directions to the location. |
| ORIG_SYSTEM_REFERENCE | VARCHAR2 | 240 | | | Address identifier from a foreign system. |
| LOCATION_LANGUAGE | VARCHAR2 | 4 | | | Operating language for the location. |
| OBJECT_VERSION_NUMBER | NUMBER | | 9 | | Used to implement optimistic locking. |
| CREATED_BY_MODULE | VARCHAR2 | 30 | | | TCA who column. |
| CREATION_DATE | TIMESTAMP | | | | Who column: indicates the date and time of the creation of the row. |
| CREATED_BY | VARCHAR2 | 64 | | | Who column: indicates the user who created the row. |
| LAST_UPDATE_DATE | TIMESTAMP | | | Yes | Who column: indicates the date and time of the last update of the row. |
| LAST_UPDATED_BY | VARCHAR2 | 64 | | Yes | Who column: indicates the user who last updated the row. |
| LAST_UPDATE_LOGIN | VARCHAR2 | 32 | | | Who column: indicates the session login associated to the user who last updated the row. |

Note: this table also carries a request/job "who" column group (`REQUEST_ID`, `JOB_DEFINITION_NAME`, `JOB_DEFINITION_PACKAGE`), full `ATTRIBUTE1`-`30` (descriptive, plus `ATTRIBUTE_NUMBER1`-`12`/`ATTRIBUTE_DATE1`-`12`) flexfield columns, several obsolete-in-Fusion columns (`TIMEZONE_ID`, `GEOMETRY_STATUS_CODE`), and Cross Pillar Data Replication Framework columns, not reproduced above for brevity. See the source URL for the complete list.
