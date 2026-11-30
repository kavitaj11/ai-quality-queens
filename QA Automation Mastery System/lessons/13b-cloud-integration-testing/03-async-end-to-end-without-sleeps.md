# Async end to end without sleeps

[13b · Module topics](../../modules/13b-cloud-integration-testing.md) · [Curriculum index](../../README.md)

**Category** · EVENT-DRIVEN ASSERTIONS

Cloud flows are asynchronous: uploading a file returns at once, and the result appears seconds later. A fixed sleep is either too short (flaky) or too long (slow). Instead, poll for the expected state with a deadline: retry a probe with a growing interval until it returns a result or the time runs out, then fail with the last value or error seen. Give every test its own unique data (a unique batch or file id) so parallel tests and earlier runs cannot satisfy the assertion by accident, and assert on content, not just existence.

## Worked reference

````text
def wait_until(probe, timeout=60.0, interval=0.5,
               max_interval=5.0, what="condition"):
    deadline = time.monotonic() + timeout
    while True:
        try:
            last = probe()
            if last:
                return last
        except Exception as e:      # resource not there yet
            error = e
        if time.monotonic() >= deadline:
            raise TimeoutError(f"{what} not met; last: ...")
        time.sleep(interval)
        interval = min(interval * 2, max_interval)

# usage: one unique batch per test
batch = upload_claims_file(rows, batch_id=uuid4().hex)
record = wait_until(lambda: table.get_batch(batch),
                    what=f"batch {batch} recorded")
assert record["loaded"] == 994 and record["rejected"] == 6
````

## Hands-on lab

Lab: https://github.com/K11-Software-Solutions/cloud-integration-testing-aws · tutorial 03 (event-driven end to end and waits); the helper is cloudtest/wait.py.

## Exercise

Rewrite a test that uses sleep(30) to use a deadline-based wait. State the timeout you chose and why, and what the failure message should contain.
