# Idempotent re-runs and schema drift

[13a · Module topics](../../modules/13a-etl-elt-data-pipeline-testing.md) · [Curriculum index](../../README.md)

**Category** · INCREMENTAL & HISTORY

Jobs are re-run all the time: after a failure, a fix or a late file. An idempotent load leaves the warehouse exactly as it was when you run the same night twice, usually by replacing the partition (delete-then-insert, or MERGE on the business key) instead of appending. Test it by taking a fingerprint of the tables (row counts and sums), re-running, and comparing. Schema drift is a change in the source layout: a column added, renamed, reordered or retyped. A pipeline that reads columns by position absorbs the change silently and loads values into the wrong columns. A data contract (the expected columns and types) checked on every file turns drift into a clear rejection.

## Worked reference

````text
IDEMPOTENCY TEST
  run night 2026-11-05            → fingerprint A (counts, sums)
  run night 2026-11-05 again      → fingerprint B
  assert A == B                   (D08 appends: B has 2x rows)

  safe patterns:  DELETE partition + INSERT · MERGE on claim_id ·
                  INSERT OVERWRITE partition
  remember:       Redshift does NOT enforce PRIMARY KEY / UNIQUE,
                  so duplicates are your test's job, not the DB's

SCHEMA DRIFT
  contract claims_feed_v1: claim_id, member_id, provider_id,
                           service_date, paid_amount, ...
  file arrives with service_date and paid_amount swapped
    read by position → amounts loaded as dates or garbage (D07)
    read by name + contract check → file rejected, alert raised
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/etl-elt-data-pipeline-testing · tutorial 07 (idempotency, D08) and tutorial 08 (schema drift and data contracts, D07; contract in contracts/claims_feed_v1.json).

## Exercise

Write the steps of an idempotency test for a monthly job. Then list three kinds of schema drift and what the pipeline should do for each.
