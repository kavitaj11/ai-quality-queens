# Pipeline test design: source to target

[13a · Module topics](../../modules/13a-etl-elt-data-pipeline-testing.md) · [Curriculum index](../../README.md)

**Category** · PIPELINE FUNDAMENTALS

Design pipeline tests by data-quality dimension, not by tool. Completeness: every received row is either loaded or rejected with a reason. Accuracy: transformations and amounts are right. Uniqueness: no duplicates on the business key. Validity: no unexpected nulls, values within allowed ranges and formats. Referential integrity: every fact row points to an existing dimension row. Timeliness: the job finishes within its window. Add the pipeline-specific risks on top: incremental loads, late data, re-runs, schema changes and the report users actually read. An independent test oracle (expected results computed separately from the pipeline code) keeps the tests from repeating the pipeline's own bugs.

## Worked reference

````text
TEST DESIGN FOR A NIGHTLY CLAIMS PIPELINE

  dimension            example check
  completeness         received 1,000 = loaded 994 + rejected 6
  accuracy             SUM(paid_amount) per client per day matches
                       the source file to the cent
  uniqueness           no claim_id appears twice in fact_claims
  validity             service_date not in the future; amounts >= 0
  referential integr.  every member_key exists in dim_member
  transformation       code mapping table applied as specified
  incremental          only new/changed rows loaded each night
  history (SCD2)       exactly one current row per member
  idempotency          running the same night twice changes nothing
  schema drift         a new/renamed column is detected, not absorbed
  report               dashboard total = SQL on the warehouse
  timeliness           job finishes inside its window at volume

  ORACLE: compute expected results independently (not by calling
  the pipeline's own transform) or the test agrees with the bug.
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/etl-elt-data-pipeline-testing · tutorial 02 (test design). The repo has one pytest file per test type and an independent oracle.

## Exercise

For a feed you know (or the claims example), write one concrete check for each dimension in the table. Mark which ones you would run on every load and which only before a release.
