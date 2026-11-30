# Timeouts and throttling

[13b · Module topics](../../modules/13b-cloud-integration-testing.md) · [Curriculum index](../../README.md)

**Category** · RESILIENCE

Timeouts and retries must fit together. If a Lambda can run longer than the queue's visibility timeout, a second copy of the message becomes visible while the first is still working, and the same file is processed twice. AWS recommends a visibility timeout of at least six times the function timeout for SQS event sources. Throttling (ProvisionedThroughputExceeded, ThrottlingException, or UnprocessedItems in a batch write) must be retried with backoff, not dropped. Throttling is hard to trigger on an emulator, so test the handling offline by stubbing the AWS client responses.

## Worked reference

````text
CONFIGURATION CHECKS (read from the template / deployed stack)
  queue visibility timeout >= 6 x function timeout
  maxReceiveCount set, DLQ attached
  SDK retries explicit: botocore Config(retries={
      "total_max_attempts": 4, "mode": "standard"})
    note: "max_attempts" counts RETRIES,
          "total_max_attempts" counts ALL attempts

BEHAVIOUR CHECKS
  slow attempt times out → retried → loaded once
  batch_write_item returns UnprocessedItems → re-sent until
    empty, nothing lost (offline, botocore Stubber)
  throttling error → backoff + retry, then succeed

  D05 in the lab: retry/timeout settings that do not fit
  D07: UnprocessedItems ignored → claims silently lost
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/cloud-integration-testing-aws · tutorial 07 (timeouts and throttling); tests/test_08_retry_and_timeout.py and test_09_throttling.py; defects D05 and D07.

## Exercise

A Lambda has a 60-second timeout and its SQS queue a 30-second visibility timeout. Describe the failure you expect, the test that proves it, and the fix.
