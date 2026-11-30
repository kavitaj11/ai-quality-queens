# SCD Type 2 testing

[13a · Module topics](../../modules/13a-etl-elt-data-pipeline-testing.md) · [Curriculum index](../../README.md)

**Category** · INCREMENTAL & HISTORY

A slowly changing dimension of Type 2 keeps history: when a member changes plan, the old row is closed with an end date and a new current row is added. Facts must point to the version that was valid on the service date. The tests: exactly one current row per business key; no overlapping or gapped validity ranges; history that matches the source changes; and every fact joined to the version valid at the time. A report that joins to the dimension without filtering on is_current (or the date range) fans out: one claim appears twice and totals double.

## Worked reference

````text
dim_member (SCD Type 2)
  member_key member_id plan       valid_from valid_to   is_current
  101        M0000001  PPO-GOLD   2025-01-01 2026-06-30 false
  245        M0000001  HMO-SILVER 2026-07-01 9999-12-31 true

CHECKS
  -- one current row per member (D09 plants two)
  SELECT member_id FROM dim_member WHERE is_current
  GROUP BY member_id HAVING COUNT(*) <> 1;

  -- no overlapping ranges for the same member
  SELECT a.member_id FROM dim_member a JOIN dim_member b
    ON a.member_id = b.member_id AND a.member_key < b.member_key
   AND a.valid_from <= b.valid_to AND b.valid_from <= a.valid_to;

  -- facts point to the version valid on the service date
  service_date BETWEEN d.valid_from AND d.valid_to

FAN-OUT (D10): a report joins dim_member on member_id only
  → every claim of a member with history is counted twice
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/etl-elt-data-pipeline-testing · tutorial 06, tests/test_08_scd2.py, planted defects D09 (two current rows) and D10 (report fan-out).

## Exercise

A member changes plan on 1 July. List the rows you expect in dim_member and say which version a claim with a 15 June service date should point to.
