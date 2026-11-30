# Data-quality rules and tools

[13a · Module topics](../../modules/13a-etl-elt-data-pipeline-testing.md) · [Curriculum index](../../README.md)

**Category** · RECONCILIATION & QUALITY

Quality rules are assertions about data: not null, unique, accepted values, relationships, ranges, freshness and row-count expectations. Write them once and run them on every load so a bad file is stopped before it reaches a dashboard. dbt tests (not_null, unique, relationships, accepted_values, plus custom SQL tests) suit ELT in the warehouse. Great Expectations defines expectation suites in Python for any data source. On AWS, Glue Data Quality (built on the open-source Deequ library) runs rules written in its DQDL language inside Glue jobs. The tool matters less than the rules: know what each tool does, and be able to say which rule would have caught a given defect.

## Worked reference

````text
THE SAME RULES IN THREE TOOLS

  dbt (schema.yml, ELT in the warehouse)
    - name: fact_claims
      columns:
        - name: claim_id
          tests: [unique, not_null]
        - name: provider_key
          tests:
            - relationships: {to: ref('dim_provider'),
                              field: provider_key}

  Great Expectations (Python)
    expect_column_values_to_be_unique("claim_id")
    expect_column_values_to_be_between("paid_amount", min_value=0)

  AWS Glue Data Quality (DQDL)
    Rules = [ IsUnique "claim_id",
              IsComplete "member_id",
              ColumnValues "paid_amount" >= 0 ]

  WHERE RULES RUN
  on every load   → block bad data (fail the job / quarantine)
  in CI           → block bad SQL model changes before merge
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/etl-elt-data-pipeline-testing · tutorial 04 (quality tests) and tutorial 11 (data-quality tools). The optional dbt project runs generic and singular tests on the same warehouse.

## Exercise

Pick five rules for fact_claims. For each one, name the defect it would catch and say whether it should fail the load or only raise a warning.
