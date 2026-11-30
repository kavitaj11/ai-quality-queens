# Logs, tracing and PHI in logs

[13b · Module topics](../../modules/13b-cloud-integration-testing.md) · [Curriculum index](../../README.md)

**Category** · SECURITY & OBSERVABILITY

When an async flow fails, the logs are your evidence. Every function should write structured JSON lines that carry one correlation id from the moment the file arrives, so a single CloudWatch Logs search shows the whole journey of a batch. Test it: search by the id and assert each step appears. Logs are also a privacy risk. In healthcare, no member name, date of birth or other PHI may appear in any log line, message or API response. Test that with synthetic data containing recognisable fake values, then search every output for them.

## Worked reference

````text
CORRELATION ID TEST
  upload batch B-7f3c → search CloudWatch Logs for "B-7f3c"
  expect, in order:  received → validated → 994 loaded →
                     6 rejected → load complete published
  every line is JSON and carries correlation_id

  CloudWatch Logs Insights
    fields @timestamp, level, step, message
    | filter correlation_id = "B-7f3c"
    | sort @timestamp asc

PHI TEST
  synthetic member_name (e.g. "Avery Testwell") and member_dob
  search logs, rejects, SNS messages, API responses:
    expect ZERO hits for any name or DOB from the test file
  D03 in the lab: PHI written to logs
  D09: API returns PHI · D10: correlation id missing
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/cloud-integration-testing-aws · tutorial 05 (logs, metrics and traces) and tutorial 09 (PHI and PII in logs); defects D03, D09 and D10.

## Exercise

Write the Logs Insights query you would attach to a defect report for a failed batch, and list three outputs besides logs that you would scan for PHI.
