# Experiment B3: two-machine gated advance with an external effect

Source digest `76085a7084ddc239e901f6cce3348959aa12eac1487bf681db2ad0643b97d9ba`, recording revision `fae49f8`, recorded 2026-12-01 (UTC). The directory keeps its 2026-11-30 name from the first Phase 3 publication; the record inside is re-stamped on every re-recording. The machine-readable record is [`latest.json`](latest.json); the implementation copy is `self-kernel/evidence/experiments/experiment-b3.json`.

## Topology

- **Reviewer/orchestrator:** macOS arm64, Node 26.10.0.
- **Worker:** native Linux x86-64, Node 22.23.1.
- **Transport:** mTLS for review and artifact traffic; HTTP for the fixture effect sink. All three endpoints used SSH-forwarded loopback: `-L 9443` (artifacts), `-R 9444` (review), and `-R 18080` (effect sink).

## Profiles

| Profile | Pairs | Observed result |
|---|---:|---|
| normal | 20 | one advance; executor `SIGKILL` after the sink write, then a duplicate retry with one applied effect |
| after-advance | 5 | worker exit 137 after the durable advance; executor recovered from committed state |
| pending | 5 | worker killed in `awaiting_review`; `--resume` completed to one advance and one effect |
| reject control | 1 | rejected source; zero advances and zero applied effects |
| setup-kill | 3 | reviewer rejected with a blocking `artifact_unavailable` finding after the worker stopped; the recorder verified the ES256 signature and published the verification flag. The worker remained `awaiting_review` with zero advances and zero sink deliveries |

## Reading the record

`totals.pairs` counts advance pairs only (20 + 5 + 5 = 30). The `pairs` array has 34 entries because it also carries the reject control and the three setup-kill negatives, and `totals.passed` counts all 34 entries; `totals.rejectControls` and `totals.setupKills` separate those two groups from the advance pairs.

## Boundary

The effect is written by a separate executor that reconciles committed `advanced` transitions into an idempotency-keyed sink. It is not part of the kernel transaction. Exactly-once is observed at the sink ledger: the forced post-sink crash makes the retry a duplicate delivery, and the sink records `distinct=1` for each `(runId:milestoneId)`. The counts are raw observations, not a reliability distribution.
