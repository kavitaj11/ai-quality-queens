# Incremental loads, CDC and late-arriving data

[13a · Module topics](../../modules/13a-etl-elt-data-pipeline-testing.md) · [Curriculum index](../../README.md)

**Category** · INCREMENTAL & HISTORY

A nightly pipeline usually loads only what is new or changed, using a high-water mark (watermark): the last partition or timestamp it processed. Change data capture (CDC) brings inserts, updates and deletes, not just new rows. The classic defect is a watermark on a business timestamp: a record that arrives late, with an older updated_at than the watermark, is skipped silently. Nothing is loaded, nothing is rejected, and the job reports success. Test that the watermark advances exactly once per run, that updates replace the old values, that deletes are handled, and that a late-arriving record is still loaded.

## Worked reference

````text
WATERMARK OPTIONS
  on partition / arrival  WHERE load_partition > :hwm   safe for late data
  on business timestamp   WHERE updated_at   > :hwm     late rows SKIPPED

THE LATE-ARRIVING DEFECT (D06 in the lab)
  night 3  watermark = 2026-11-03
  night 4  client delivers 6 claims last updated 2026-11-01
           filter updated_at > 2026-11-03  → 6 rows silently dropped
           job status: SUCCESS            → nobody notices

TESTS
  - after N nights, exactly one watermark row, pointing at night N
  - a late-arriving claim is loaded on the night it arrives
  - an updated claim replaces the old amount (no second row)
  - a deleted claim is removed or flagged, per the spec
  - received = loaded + rejected still holds for every night
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/etl-elt-data-pipeline-testing · tutorial 05, tests/test_07_incremental_cdc.py, planted defect D06.

## Exercise

Write the test data for three nights that would expose a watermark on updated_at. State the expected row count in fact_claims after each night.
