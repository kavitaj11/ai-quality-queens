# SQL reconciliation patterns

[13a · Module topics](../../modules/13a-etl-elt-data-pipeline-testing.md) · [Curriculum index](../../README.md)

**Category** · RECONCILIATION & QUALITY

Most pipeline defects are found with a handful of SQL patterns. Counts and sums by a grouping key show that something is missing or wrong; set differences (EXCEPT or LEFT JOIN … IS NULL) show exactly which rows. GROUP BY … HAVING COUNT(*) > 1 finds duplicates; ROW_NUMBER() OVER (PARTITION BY key ORDER BY updated_at DESC) picks the latest row per key. Write each check so it returns the bad rows, not just a pass/fail number: an empty result is a pass, and a non-empty result is your evidence in the defect report. Compare money with exact decimals, never floats.

## Worked reference

````text
-- 1. Completeness: received = loaded + rejected (per load date)
SELECT s.load_date, s.received, f.loaded, r.rejected
FROM   (SELECT load_date, COUNT(*) received FROM stg_claims GROUP BY 1) s
JOIN   (SELECT load_date, COUNT(*) loaded FROM fact_claims GROUP BY 1) f USING (load_date)
JOIN   (SELECT load_date, COUNT(*) rejected FROM claims_rejects GROUP BY 1) r USING (load_date)
WHERE  s.received <> f.loaded + r.rejected;

-- 2. Rows in source but missing from target (set difference)
SELECT claim_id FROM stg_claims
EXCEPT
SELECT claim_id FROM fact_claims;

-- 3. Duplicates on the business key
SELECT claim_id, COUNT(*) FROM fact_claims
GROUP BY claim_id HAVING COUNT(*) > 1;

-- 4. Orphans: facts with no matching dimension row
SELECT f.claim_id FROM fact_claims f
LEFT JOIN dim_provider p ON p.provider_key = f.provider_key
WHERE p.provider_key IS NULL;

-- 5. Latest row per key
SELECT * FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY claim_id
                               ORDER BY load_date DESC) rn
  FROM stg_claims) t
WHERE rn = 1;
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/etl-elt-data-pipeline-testing · tutorial 03 shows 14 SQL patterns with their real output, and sql/checks/ holds queries that return the bad rows.

## Exercise

Write the query that proves total paid per provider per month in fact_claims equals the source. Then change it so it returns only the providers where the totals differ.
