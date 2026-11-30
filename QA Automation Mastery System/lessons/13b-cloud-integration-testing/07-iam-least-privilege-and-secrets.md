# IAM least privilege and secrets

[13b · Module topics](../../modules/13b-cloud-integration-testing.md) · [Curriculum index](../../README.md)

**Category** · SECURITY & OBSERVABILITY

Each function should have only the permissions it needs, on only the resources it uses. Check this statement by statement: no wildcard actions such as s3:* or dynamodb:*, no Resource "*" where a specific ARN is possible, no permissions the code never calls. Be honest about what these checks are. Read from the template and the deployed policies, they are static checks, not proof of enforcement. An emulator that does not enforce IAM cannot prove a denial; that needs a real account. Secrets belong in a secrets manager: never in the template, the code, environment variables, or the logs.

## Worked reference

````text
STATIC LEAST-PRIVILEGE CHECKS (template + deployed policies)
  validator Lambda may:  s3:GetObject   on the landing bucket
                         dynamodb:PutItem on the claims table
                         sqs:SendMessage on the rejects queue
                         sns:Publish     on the load topic
  fail the test on:      Action "*", "s3:*", "dynamodb:*"
                         Resource "*" where an ARN fits
                         permissions the code never uses
  label clearly:         STATIC CHECK, NOT ENFORCEMENT
                         (real denial tests need a real account)

SECRETS
  API key only in Secrets Manager
  scan: template, source code, function environment, logs
  D04 in the lab: over-broad IAM policy
  D06: hard-coded secret
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/cloud-integration-testing-aws · tutorial 08 (IAM and secrets); tests/test_12_iam_least_privilege.py and test_10_secrets.py; defects D04 and D06.

## Exercise

Take one function you test and write its minimal policy. Then list where a leaked secret could appear and how a test would scan each place.
