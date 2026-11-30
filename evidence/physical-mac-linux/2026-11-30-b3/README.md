# Experiment B3: two-machine gated advance with an external effect

Source digest `84e3fb3249348f93703bd79869b57691d365b17248e7bb0738d3c314a042fc97`, implementation `dec559a`, recorded 2026-11-30. The machine-readable record is [`latest.json`](latest.json); the implementation copy is `self-kernel/evidence/experiments/experiment-b3.json`.

## Topology

- **Reviewer/orchestrator:** macOS arm64, Node 26.10.0.
- **Worker:** native Linux x86-64, Node 22.23.1.
- **Transport:** review and effect over SSH-forwarded loopback mTLS — `-L 9443` (reviewer to worker artifact endpoint), `-R 9444` (worker to reviewer review endpoint), `-R 18080` (worker to reviewer-machine effect sink).

## Profiles

| Profile | Pairs | Observed result |
|---|---:|---|
| normal | 20 | one advance; executor `SIGKILL` after the sink write, then a duplicate retry with one applied effect |
| after-advance | 5 | worker exit 137 after the durable advance; executor recovered from committed state |
| pending | 5 | worker killed in `awaiting_review`; `--resume` completed to one advance and one effect |
| reject control | 1 | rejected source; zero advances and zero applied effects |

## Boundary

The effect is written by a separate executor that reconciles committed `advanced` transitions into an idempotency-keyed sink. It is not part of the kernel transaction. Exactly-once is observed at the sink ledger: the forced post-sink crash makes the retry a duplicate delivery, and the sink records one key per `(runId:milestoneId)`. The counts are raw observations, not a reliability distribution.
