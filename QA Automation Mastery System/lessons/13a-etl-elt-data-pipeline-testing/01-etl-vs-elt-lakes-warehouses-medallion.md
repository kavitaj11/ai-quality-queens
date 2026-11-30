# ETL vs ELT, lakes, warehouses and medallion layers

[13a · Module topics](../../modules/13a-etl-elt-data-pipeline-testing.md) · [Curriculum index](../../README.md)

**Category** · PIPELINE FUNDAMENTALS

ETL transforms data before loading it, so you test the transformation job (for example an AWS Glue script). ELT loads raw data first and transforms it inside the warehouse with SQL (Redshift SQL, dbt), so you test the SQL models layer by layer. A data lake (S3) keeps raw files in any format and reads them with a schema on read; a warehouse (Redshift) holds cleaned, modelled tables with a schema on write. Most modern pipelines use medallion layers: bronze (raw, as received), silver (cleaned, typed, de-duplicated) and gold (business-ready facts, dimensions and report models). Testing follows the layers: every hop must reconcile with the one before it.

## Worked reference

````text
ETL                                   ELT
  source → TRANSFORM → load           source → load RAW → TRANSFORM in SQL
  test the job's code + output        test each SQL layer + raw retention

MEDALLION LAYERS (claims example)
  bronze  lake/claims/2026-11-05/*.csv     as received, never edited
  silver  stg_claims                        typed, de-duplicated,
                                            rejects split out with reasons
  gold    fact_claims, dim_member (SCD2),   modelled for reporting
          dim_provider, report views

WHAT TO TEST AT EACH HOP
  bronze → silver   received = loaded + rejected  (completeness)
                    types, formats, code mappings (validity)
  silver → gold     sums reconcile, keys resolve  (accuracy, RI)
  gold → report     dashboard number = SQL number (what users see)
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/etl-elt-data-pipeline-testing · tutorial 00 (fundamentals) and tutorial 01 (run both paths and look inside the lake and warehouse).

## Exercise

Name one risk that exists only in ETL and one that exists only in ELT. Then list the reconciliation check you would put between bronze and silver, and between silver and gold.
