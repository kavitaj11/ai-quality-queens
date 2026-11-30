# Verifying state, messages and APIs

[13b · Module topics](../../modules/13b-cloud-integration-testing.md) · [Curriculum index](../../README.md)

**Category** · EVENT-DRIVEN ASSERTIONS

An end-to-end check reads back every place the flow writes to. Tables: every field of every loaded claim, compared with exact decimals. Rejects: each invalid row with the right reason code. Notifications: exactly one load-complete message with the right counts. Subscribe a test SQS queue to the SNS topic so the test can read what was published. APIs: status, schema and values, and no fields that should not be exposed. A summary job must reconcile with the table and batch records, just like a warehouse report.

## Worked reference

````text
AFTER UPLOADING ONE FILE (1,000 rows: 994 valid, 6 invalid)

  DynamoDB    994 items, field by field (Decimal, not float)
  rejects     6 messages, each with its reason code
              (INVALID_PAID_AMOUNT, SERVICE_DATE_IN_FUTURE, ...)
  SNS         read via a test SQS subscription:
              exactly ONE "load complete" {received:1000,
              loaded:994, rejected:6}
  batch row   status=COMPLETE, counts match the SNS message
  API         GET /claims/{id} → 200, schema valid, values
              equal the table, no member name or DOB
  nightly     summary totals = SUM over the table for the day

  D08 in the lab: SNS counts wrong while the data is right,
  only a counts check on the message catches it
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/cloud-integration-testing-aws · tutorial 04 (data checks on DynamoDB and the API); tests/test_02_e2e_load.py, test_03_api.py and test_04_rejects_and_sns.py.

## Exercise

List every place a single uploaded file leaves evidence in your system. For each, write the assertion and the exact value you expect for a 1,000-row file with 6 invalid rows.
