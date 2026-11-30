# CI with an emulator, and mapping to Azure and Google Cloud

[13b · Module topics](../../modules/13b-cloud-integration-testing.md) · [Curriculum index](../../README.md)

**Category** · PORTABILITY & CI

Run the cloud suite in CI on every change: start the emulator as a service container, deploy the stack from the same template, run the clean mode, and keep a job where the defects mode must fail, which proves the tests still catch what they claim to catch. Publish an HTML or Allure report and the cloud evidence (logs, messages, table snapshots) as build artifacts. The patterns carry across providers, so writing tests against small interfaces lets the same test intent run on another cloud. Know the service names, and know that the retry, dead-letter and timeout settings differ in detail.

## Worked reference

````text
CI LAYOUT
  job 1  offline tests (no emulator)
  job 2  LocalStack service container → deploy → clean mode
         must PASS; upload HTML/Allure report + evidence
  job 3  defects mode must FAIL (the suite still has teeth)

SERVICE MAP
  AWS              Azure                      Google Cloud
  S3               Blob Storage               Cloud Storage
  SQS              Service Bus queue          Pub/Sub
  Lambda           Functions                  Cloud Run functions
  DynamoDB         Cosmos DB                  Firestore
  SNS              Event Grid / Service Bus   Pub/Sub topic
                   topic
  EventBridge      Event Grid / timer trigger Cloud Scheduler
  API Gateway      API Management             API Gateway
  Secrets Manager  Key Vault                  Secret Manager
  CloudWatch Logs  Monitor / App Insights     Cloud Logging
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/cloud-integration-testing-aws · tutorial 12 (CI with GitHub Actions), tutorial 13 (Azure and GCP mapping) and the Azure version of the lab in docs/azure/. Interview questions are in tutorial 14.

## Exercise

Sketch the CI pipeline for your own cloud feature, with the three jobs above. Then say which two settings you would re-check first if the same feature moved to Azure.
