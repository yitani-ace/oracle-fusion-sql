# Fusion setup: the FusionSQL dynamic SQL report

Every query runs through one BI Publisher report. Its data model base64-decodes the `query` parameter and opens a REF CURSOR on it. Create it in the Fusion UI with the steps below. `FusionSQL_datamodel.xdm` shows the same PL/SQL block and settings for reference.

## Read this first: security

The dynamic SQL data model lets anyone who can run the report execute any SELECT that the BI Publisher database connection can see. That bypasses Fusion's row-level data security (business-unit and ledger access). Treat it as **restricted to trusted administrator or developer use**.

- Put the data model and report in their own catalog folder. Grant access only to a custom role held by the people who should have it, and remove it from BI Consumer and Authenticated User.
- Build it in a development or test pod first. Production needs your security team's sign-off.
- The bridge accepts only one `SELECT`/`WITH` statement per call, and a REF CURSOR can't run DML. The real control is still who can run the report.

## Create the data model and report (about 10 minutes)

1. Go to **Tools > Reports and Analytics > Browse Catalog**. Under **Shared Folders > Custom**, create a folder named `Claude`. Set its permissions so only your restricted role has Read/Run access.
2. **New > Data Model.**
   - Set the default data source to `ApplicationDB_FSCM`.
   - Add a data set: **SQL Query**, named `FUSION_SQL`, data source `ApplicationDB_FSCM`, **Type of SQL = Procedure Call**. Paste the PL/SQL block from `FusionSQL_datamodel.xdm`, the part inside `CDATA`.
   - Add two **Text** parameters, `query` and `xdo_cursor`. BI Publisher usually creates them when you save the data set.
   - Open **Properties**: turn **Include Empty Tags for Null Elements** on, turn **Include Parameter Tags** off, and set **XML Tag Display** to Upper case.
   - Save the data model as `/Custom/Claude/FusionSQL`.
3. **New > Report** and pick that data model. You don't need a layout: the bridge asks for XML data. If your release requires a layout, add a basic table layout. Save the report as `/Custom/Claude/FusionSQL`.
4. Open the report's **Properties** and turn off **Enable Data Caching** and **Enable Document Cache**.
5. If you use a different path, pass `--report-path` to `fusion-sql profile add`. The default is `/Custom/Claude/FusionSQL.xdo`.

## Check it

```bash
fusion-sql profile add DEV --url https://<pod>.fa.<dc>.oraclecloud.com --user <user>
fusion-sql test
```

The test prints your database user and the database time. Each failure prints Fusion's own message:
- **HTTP 401:** the user or password is wrong, or the account signs in only through SSO.
- **"…not found":** the report path is wrong. Fix it with `--report-path`.
- **An ORA- error:** check the data model's SQL.

## Sample data for the data model

BI Publisher needs sample data before you can build a layout. On the data model's **Data** tab:
1. Paste a base64 value into **query**. Make one with `fusion-sql encode "SELECT ..."`.
2. Leave **xdo_cursor** blank.
3. Click **View**, then **Save As Sample Data**.

This one works in any pod and returns five rows:

```
U0VMRUNUIExFVkVMIEFTIFJPV19OVU0sICdTYW1wbGUgcm93ICcgfHwgTEVWRUwgQVMgTEFCRUwsIExFVkVMICogMTI1LjUgQVMgQU1PVU5ULCBUUlVOQyhTWVNEQVRFKSAtIExFVkVMIEFTIFNBTVBMRV9EQVRFIEZST00gRFVBTCBDT05ORUNUIEJZIExFVkVMIDw9IDU=
```

## Running it from a browser link

`fusion-sql url "SELECT ..."` builds a link like `https://<pod>/xmlpserver/Custom/Claude/FusionSQL.xdo?_xpt=1&_xf=csv&query=<base64>`. The link runs the query under your own Fusion sign-in, so SSO works. CSV output usually needs a simple layout on the report. Very long queries can exceed URL length limits.
