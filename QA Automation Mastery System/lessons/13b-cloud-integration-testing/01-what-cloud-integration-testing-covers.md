# What cloud integration testing covers

[13b · Module topics](../../modules/13b-cloud-integration-testing.md) · [Curriculum index](../../README.md)

**Category** · CLOUD TEST FOUNDATIONS

Cloud integration testing checks that your code and the managed services it relies on work together: events trigger the right functions, messages reach the right queues, data lands in the right tables, and failures are retried, parked or reported as designed. Unit tests with mocks cannot show this, because the behaviour lives in configuration: triggers, permissions, retry settings, timeouts. Run most tests against an emulator such as LocalStack (fast, free, repeatable), keep a small set for a real cloud account (IAM enforcement, X-Ray traces, true latency and limits), and be explicit about which is which.

## Worked reference

````text
WHERE EACH KIND OF TEST RUNS

  offline (no cloud)       handler logic, throttling via
                           botocore Stubber, static IAM and
                           template checks
  emulator (LocalStack)    real AWS APIs locally: S3 events,
                           SQS, Lambda, DynamoDB, SNS, DLQ,
                           EventBridge, API Gateway, Secrets
  real AWS (small set)     IAM enforcement, X-Ray, quotas,
                           real latency, cost

  EMULATOR LIMITS TO STATE OPENLY (LocalStack community image)
  - does not enforce IAM → least privilege is checked statically
  - no X-Ray            → tracing via correlation ids in logs
  - free image pinned (4.14.0, last without an auth token):
    no security updates, so local and throwaway CI only
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/cloud-integration-testing-aws · tutorial 00 (fundamentals) and tutorial 01 (LocalStack set-up and its limits).

## Exercise

For a serverless feature you know, sort ten checks into offline, emulator and real-cloud. Write one sentence on what each real-cloud check proves that the emulator cannot.
