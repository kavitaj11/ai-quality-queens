# Retries, dead-letter queues and idempotency

[13b · Module topics](../../modules/13b-cloud-integration-testing.md) · [Curriculum index](../../README.md)

**Category** · RESILIENCE

Queues deliver at least once, so failures are retried and duplicates are normal. A poison message (one that fails every time) must stop after a set number of attempts and land in a dead-letter queue, leaving no partial data behind. A transient failure must be retried and the data loaded exactly once. The handler must be idempotent: replaying the same event, or uploading the same file twice, must not create duplicates, while a genuine correction must still be applied. Test each case by forcing it: a corrupt file, an injected one-off failure, and a replayed event.

## Worked reference

````text
SQS + LAMBDA RETRY PICTURE
  attempt 1 fails → message reappears after visibility timeout
  attempt 2 fails → ...
  attempt 3 fails → maxReceiveCount=3 → dead-letter queue

TESTS
  poison file     reaches the DLQ after exactly 3 attempts;
                  no rows in the table for that batch
  transient fail  fails once, then succeeds → loaded ONCE
  replay event    same S3 event sent twice → no duplicates
  same file x2    uploaded twice → one batch, one set of rows
  correction      new version of a claim → value updated

  IDEMPOTENCY TOOLS: conditional writes on a natural key,
  a processed-events record, deterministic ids per row
  D01 in the lab: handler not idempotent → duplicates
  D02: no DLQ → poison message retried forever
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/cloud-integration-testing-aws · tutorial 06 (retries, DLQ and idempotency); tests/test_06_idempotency.py and test_07_poison_and_dlq.py; defects D01 and D02.

## Exercise

Design the replay test for your own event-driven flow: how do you capture or build the event, send it twice, and prove no duplicate was written?
