# Architecture-driven test design

[13b · Module topics](../../modules/13b-cloud-integration-testing.md) · [Curriculum index](../../README.md)

**Category** · CLOUD TEST FOUNDATIONS

Start from the architecture diagram, not the code. For every arrow (an event, a message, a call), ask: what proves it happened, with the right content, exactly once? For every box, ask: what happens on bad input, on a transient failure, on a permanent failure, when it is slow, and when it is called twice? Then add the cross-cutting checks: secrets, IAM, PHI and correlation ids. Wrap each cloud service behind a small test interface (storage, queue, table, logs, notifications) so tests read like the business flow and can run against AWS, an emulator or another cloud.

## Worked reference

````text
CLAIMS INTAKE (the lab's system)

  client file ─▶ S3 ─event─▶ SQS ─▶ Lambda validator
                                     │        │
                         valid rows  ▼        ▼ invalid rows
                               DynamoDB    rejects queue (reasons)
                                     │
                                     ▼
                               SNS "load complete" (counts)
  3 failed attempts ─▶ dead-letter queue
  EventBridge nightly ─▶ summary Lambda
  API Gateway ─▶ claims API (key in Secrets Manager)
  every function ─▶ CloudWatch Logs, JSON + correlation id

  PER ARROW:  happened? right content? exactly once?
  PER BOX:    bad input · transient fail · permanent fail ·
              slow · duplicate
  ACROSS:     secrets · IAM · PHI · correlation id
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/cloud-integration-testing-aws · tutorial 02 (architecture and test design). The cloudtest/ package holds the small interfaces and the AWS and Azure adapters.

## Exercise

Draw the arrows for a feature you test. For each arrow, write the observable evidence a test can read back (an object, a message, a row, a log line).
