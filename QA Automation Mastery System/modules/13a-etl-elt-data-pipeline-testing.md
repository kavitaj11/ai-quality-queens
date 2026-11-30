# 13a · ETL/ELT Data-Pipeline Testing

[Curriculum index](../README.md) · [Weekly planner](../planner.md)

**Study window** · 23

## What to study

Compare ETL and ELT, lakes and warehouses, and medallion layers. Reconcile source to target with SQL counts, sums and set differences. Test incremental loads, late-arriving data, SCD Type 2 history, idempotent re-runs and schema drift, then check the report against the warehouse.

## Practice assignment

Clone the K11 lab github.com/K11-Software-Solutions/etl-elt-data-pipeline-testing, run the clean mode, then switch on one planted defect at a time (--defects D01 … D10). For three defects, write down which test caught it, the SQL that shows the bad rows, and how you would explain the risk in a bug report.

## Topics and lessons

### PIPELINE FUNDAMENTALS

- [ETL vs ELT, lakes, warehouses and medallion layers](../lessons/13a-etl-elt-data-pipeline-testing/01-etl-vs-elt-lakes-warehouses-medallion.md)
- [Pipeline test design: source to target](../lessons/13a-etl-elt-data-pipeline-testing/02-pipeline-test-design-source-to-target.md)

### RECONCILIATION & QUALITY

- [SQL reconciliation patterns](../lessons/13a-etl-elt-data-pipeline-testing/03-sql-reconciliation-patterns.md)
- [Data-quality rules and tools](../lessons/13a-etl-elt-data-pipeline-testing/04-data-quality-rules-and-tools.md)

### INCREMENTAL & HISTORY

- [Incremental loads, CDC and late-arriving data](../lessons/13a-etl-elt-data-pipeline-testing/05-incremental-loads-cdc-late-data.md)
- [SCD Type 2 testing](../lessons/13a-etl-elt-data-pipeline-testing/06-scd-type-2-testing.md)
- [Idempotent re-runs and schema drift](../lessons/13a-etl-elt-data-pipeline-testing/07-idempotent-reruns-and-schema-drift.md)

### CLOUD & PRODUCTION

- [AWS mapping, report reconciliation, performance and PHI](../lessons/13a-etl-elt-data-pipeline-testing/08-aws-mapping-reports-performance-phi.md)

## Hands-on lab

[etl-elt-data-pipeline-testing](https://github.com/K11-Software-Solutions/etl-elt-data-pipeline-testing) from K11 Software Solutions: a local healthcare claims pipeline (lake → staging → warehouse → report) with an ETL path and an ELT path, ten planted defects, 59 pytest tests, dbt tests, SQL reconciliation patterns and an AWS mapping. It runs on a laptop with Python only: no cloud account, no bill, no Docker.

## Review cards

[Data pipelines flashcards](../flashcards.md#data-pipelines)
