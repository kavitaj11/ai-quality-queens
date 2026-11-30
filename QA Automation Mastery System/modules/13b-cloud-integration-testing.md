# 13b · Cloud Integration Testing

[Curriculum index](../README.md) · [Weekly planner](../planner.md)

**Study window** · 23–24

## What to study

Test applications built from managed cloud services end to end: storage, queues, functions, tables, notifications, schedules and APIs. Wait for asynchronous results without sleeps, verify state and messages, and test retries, dead-letter queues, idempotency, timeouts, throttling, IAM, secrets, PHI in logs and observability, locally with LocalStack and in CI.

## Practice assignment

Clone the K11 lab github.com/K11-Software-Solutions/cloud-integration-testing-aws, start LocalStack, run the clean mode, then switch on one planted defect at a time (--defects D01 … D10). For three defects, record which test failed, the cloud evidence that proves it (log line, queue message or table row), and the production risk.

## Topics and lessons

### CLOUD TEST FOUNDATIONS

- [What cloud integration testing covers](../lessons/13b-cloud-integration-testing/01-what-cloud-integration-testing-covers.md)
- [Architecture-driven test design](../lessons/13b-cloud-integration-testing/02-architecture-driven-test-design.md)

### EVENT-DRIVEN ASSERTIONS

- [Async end to end without sleeps](../lessons/13b-cloud-integration-testing/03-async-end-to-end-without-sleeps.md)
- [Verifying state, messages and APIs](../lessons/13b-cloud-integration-testing/04-verifying-state-messages-and-apis.md)

### RESILIENCE

- [Retries, dead-letter queues and idempotency](../lessons/13b-cloud-integration-testing/05-retries-dlq-and-idempotency.md)
- [Timeouts and throttling](../lessons/13b-cloud-integration-testing/06-timeouts-and-throttling.md)

### SECURITY & OBSERVABILITY

- [IAM least privilege and secrets](../lessons/13b-cloud-integration-testing/07-iam-least-privilege-and-secrets.md)
- [Logs, tracing and PHI in logs](../lessons/13b-cloud-integration-testing/08-logs-tracing-and-phi.md)

### PORTABILITY & CI

- [CI with an emulator, and mapping to Azure and Google Cloud](../lessons/13b-cloud-integration-testing/09-ci-and-multi-cloud-mapping.md)

## Hands-on lab

[cloud-integration-testing-aws](https://github.com/K11-Software-Solutions/cloud-integration-testing-aws) from K11 Software Solutions: a healthcare claims intake on AWS managed services (S3 → SQS → Lambda → DynamoDB, rejects queue, SNS, dead-letter queue, EventBridge, API Gateway, Secrets Manager) with ten planted defects and 88 pytest tests. It runs on a laptop with LocalStack in Docker: no AWS account, no bill. It also has an Azure version and a mapping to Google Cloud.

## Review cards

[Cloud integration flashcards](../flashcards.md#cloud-integration)
