# Presentation evidence: one kernel policy boundary

**Claim:** A TypeScript/Node kernel can require a qualifying review before a named durable transition, deny an unauthorized tool action before its effect, and enforce the same decision through an installed agent CLI. The Phase 3 records below are current at source digest `385c09b7083f3c657c4bd21c65990d2957cb1c92b84f26a541e0d66cbfa8a620` (implementation `d73e071`).

Raw records live in `self-kernel/evidence/`. Details and limitations are in the [experiment report §8](experiment-report.md#8-2026-11-30-phase-3-installed-cli-two-machine-effect-and-two-model-routing).

## The three experiments

**A3 — installed OpenCode CLI with a kernel bridge.** `self-kernel/evidence/experiments/experiment-a3.json`.
Installed OpenCode CLI `v2.0.31` loads a git-installed bridge plugin whose `permission.evaluate` hook calls the kernel over a Unix-socket gateway. 14/14 cases pass. A gated allow executed a real `printf` file effect; a gated destructive command was rejected with `permission.rejected` and the sentinel survived; the ungated control removed it. Five shared decisions replayed, a host-native exact-command deny blocked before the plugin, and `exit`, `timeout`, `malformed` and `unavailable` faults each denied with zero effect.

**B3 — two-machine gated advance with an external effect.** `self-kernel/evidence/experiments/experiment-b3.json`.
macOS reviewer and native Linux worker over SSH-forwarded loopback mTLS. 30/30 advance pairs plus a reject control: 20 normal, 5 worker crashes after the durable advance (exit 137) and 5 kills while `awaiting_review` resumed to one advance. A worker-side executor reconciled committed `advanced` transitions into an idempotency-keyed sink on the reviewer machine. Every pair produced exactly one distinct sink key; post-sink executor crashes retried as duplicates. The reject control produced zero advances and zero effects.

**C — two distinct local models.** `self-kernel/evidence/experiments/experiment-c.json`.
Installed OpenCode CLI `v2.0.31`, two declared task classes. The lanes resolved to `local-omlx/Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP` (1,621 ms) and `local-qwen-4b/qwen3-4b-q4` (4,619 ms), and both host-recorded effective metadata pairs matched. Deny-all was verified through `session.get`; 2/2 lanes and 7/7 zero-funded negative controls passed. Gate probes run in-process and separately from generation.

## Demo sequence

1. **A3 — the installed CLI obeys the kernel.** Show the gated allow effect, the denied destructive command with the sentinel intact, the ungated control deleting it, and the four faults denying with zero effect.
2. **B3 — the boundary crosses machines.** Show one normal pair, the executor crash followed by a duplicate retry with one applied effect, one after-advance crash, one pending-kill resume, and the reject control.
3. **C — routing before the request.** Show the two task classes, the two distinct host-recorded local models, the `session.get` deny-all read-back, and 7/7 negative controls.
4. **Historical restart.** Show only as historical context at `d70f4dae…`; it is not a current-digest run.

## Boundaries

- A3 covers one installed CLI version, one plugin, one host and a fixed test policy. It is not a broad harness-compatibility or model-quality claim.
- B3's external effect is derived outside the kernel transaction by a separate executor. It does not establish atomic external exactly-once execution or production partition behavior.
- B3's 30 pairs are raw counts, not a performance or reliability distribution.
- C's lanes both used local models; there is no remote cloud-provider live claim.
- C's gate probes are in-process and separate from generation.
- The physical restart runs remain historical at `d70f4dae…` (restart run 2) and `e04fda57…` (run 1).
- No direct-LAN, Kubernetes, sandbox or external-protocol-conformance claim is made.

See the [analyst report](experiment-report.md), [platform evidence](platform-evidence.md) and [adversarial review](adversarial-review.md) for the supporting records.
