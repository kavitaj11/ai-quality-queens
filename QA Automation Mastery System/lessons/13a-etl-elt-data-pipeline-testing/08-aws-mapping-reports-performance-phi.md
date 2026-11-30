# AWS mapping, report reconciliation, performance and PHI

[13a · Module topics](../../modules/13a-etl-elt-data-pipeline-testing.md) · [Curriculum index](../../README.md)

**Category** · CLOUD & PRODUCTION

Every local piece has an AWS counterpart. Files land in S3; a Glue crawler records the schema in the Data Catalog; a Glue job transforms them; Redshift loads with COPY and records failed rows in STL_LOAD_ERRORS; EventBridge schedules the job; Lambda sends the load-complete notice; CloudWatch holds logs, metrics and alarms; QuickSight shows the dashboard. Finish every pipeline test at what users see: the dashboard number must equal SQL on the warehouse. Check the job finishes within its window at production volume. In healthcare, use synthetic or properly masked data, and keep PHI out of logs, rejects files, tickets and screenshots.

## Worked reference

````text
LOCAL LAB             AWS                      TEST / EVIDENCE
lake/ folder          S3 (partitioned keys)    file arrival, naming
schema check          Glue crawler + Catalog   schema drift detected
transform (Python)    Glue job                 run history, job metrics
load                  Redshift COPY            STL_LOAD_ERRORS for
                                               rejected rows
schedule              EventBridge rule         fires once per night
notification          Lambda + SNS             counts in the message
logs / alerts         CloudWatch               errors by correlation id
report view           QuickSight               KPI = warehouse SQL

PERFORMANCE: scale the volume (e.g. 10x a normal night), time the
             job, compare with the processing window
PHI:         synthetic data in lower environments; no member names,
             DOB or IDs in logs, rejects files or defect tickets
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/etl-elt-data-pipeline-testing · tutorial 09 (report and performance), tutorial 12 (AWS mapping, with an optional free-tier lab outline marked not run) and tutorial 13 (PHI and HIPAA-aware test data).

## Exercise

A QuickSight total is 3% lower than finance expects. Trace the hops you would check, in order, and the query or log you would use at each one.
