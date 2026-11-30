# Presentation evidence: one kernel policy boundary

**Claim:** A TypeScript/Node kernel can require a qualifying review before a named durable transition, deny an unauthorized tool action before its effect, and enforce the same decision through an installed agent CLI. The Phase 3 records below are current at source digest `dfa1a147cf5ef589b1be89b55991daaef1e6ba1be0b27a2c1f67cca1fafd7a44` (implementation `1365596`).

Raw records live in `self-kernel/evidence/`. Details and limitations are in the [experiment report §8](experiment-report.md#8-2026-11-30-phase-3-installed-cli-two-machine-effect-and-two-model-routing).

## The three experiments

**A3 — installed OpenCode CLI with a kernel bridge.** `self-kernel/evidence/experiments/experiment-a3.json`.
Installed OpenCode CLI `v2.0.31` loads a git-installed bridge plugin whose `permission.evaluate` hook calls the kernel over a Unix-socket gateway. 24/24 cases pass. Nine strict cases assert host and kernel together: a gated allow executed a real `printf` file effect; a gated destructive command was rejected with `permission.rejected` and the sentinel survived; the ungated control removed it; a host-native exact-command deny blocked before the plugin; and `exit`, `timeout`, `malformed` and `unavailable` faults each denied with zero effect. The other fifteen cases replay five shared decisions three times each and record the kernel ledger decision and the measured host outcome separately — ledger 15/15 and host enforcement 15/15 in this run.

**B3 — two-machine gated advance with an external effect.** `self-kernel/evidence/experiments/experiment-b3.json`.
macOS reviewer and native Linux worker over SSH-forwarded loopback mTLS. 30/30 advance pairs plus a reject control: 20 normal, 5 worker crashes after the durable advance (exit 137) and 5 kills while `awaiting_review` resumed to one advance. A worker-side executor reconciled committed `advanced` transitions into an idempotency-keyed sink on the reviewer machine. Every pair produced exactly one distinct sink key; post-sink executor crashes retried as duplicates. The reject control produced zero advances and zero effects.

**C — two distinct local models.** `self-kernel/evidence/experiments/experiment-c.json`.
Installed OpenCode CLI `v2.0.31`, two declared task classes. The lanes resolved to `local-omlx/Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP` (9,363 ms) and `local-qwen-4b/qwen3-4b-q4` (3,703 ms), and both host-recorded effective metadata pairs matched. Deny-all was verified through `session.get`; 2/2 lanes and 7/7 zero-funded negative controls passed. Gate probes run in-process and separately from generation.

## Demo sequence

1. **A3 — the installed CLI obeys the kernel.** Show the gated allow effect, the denied destructive command with the sentinel intact, the ungated control deleting it, the four faults denying with zero effect, and one matrix replay with its filesystem probe and per-replay host-enforcement field.
2. **B3 — the boundary crosses machines.** Show one normal pair, the executor crash followed by a duplicate retry with one applied effect, one after-advance crash, one pending-kill resume, the reject control, and a setup-kill negative where the reviewer's own durable record shows a verified signed reject after its artifact fetch failed.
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
