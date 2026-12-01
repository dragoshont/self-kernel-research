# Presentation evidence: one kernel policy boundary

**Claim:** The TypeScript/Node kernel required a qualifying review before the tested durable transition. In an isolated installed-CLI case, the bridge returned the kernel's deny and the sentinel survived. The Phase 3 records below use source digest `ce4249fc42245852bfbbf1eb0f2f1e581a336c2b562f884fe7078ff6d83701b5` (implementation `13018da`).

Raw records live in `self-kernel/evidence/`. Details and limitations are in the [experiment report §8](experiment-report.md#8-2026-12-01-phase-3-installed-cli-two-machine-effect-and-two-model-routing).

## The three experiments

**A3 — installed OpenCode CLI with a kernel bridge.** `self-kernel/evidence/experiments/experiment-a3.json`.
Installed OpenCode CLI `v2.0.31` loads a git-installed bridge plugin whose `permission.evaluate` hook calls the kernel over a Unix-socket gateway. Nine strict cases passed, including a real gated allow, a gated deny that preserved the sentinel, an ungated comparison, a host-native deny and four transport faults. For the other fifteen cases, all kernel ledger decisions matched the matrix. The host tally was 15/15 in this isolated run, based on host tool status with filesystem observations in nine replays.

**B3 — two-machine gated advance with an external effect.** `self-kernel/evidence/experiments/experiment-b3.json`.
macOS reviewer and native Linux worker over SSH-forwarded loopback. Review and artifacts used mTLS; effect delivery to the fixture sink used HTTP. Each of the 30 advance pairs (20 normal, 5 after-advance crashes and 5 pending-kill resumes) produced one distinct sink key. Post-sink executor crashes retried as duplicates. The reject control and three setup-kill negatives produced zero advances and zero sink deliveries.

**C — two distinct local models.** `self-kernel/evidence/experiments/experiment-c.json`.
Installed OpenCode CLI `v2.0.31`, two declared task classes. The lanes resolved to `local-omlx/Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP` (2,645 ms) and `local-qwen-4b/qwen3-4b-q4` (4,388 ms), and both host-recorded effective metadata pairs matched. Deny-all was verified through `session.get`; 2/2 lanes and 7/7 zero-funded negative controls passed. Gate probes run in-process and separately from generation.

## Demo sequence

1. **A3 — kernel and host observations.** Show the gated allow effect, the preserved sentinel, the ungated comparison, the four faults with zero effect, and one matrix replay with its filesystem observation.
2. **B3 — the boundary crosses machines.** Show one normal pair, the executor retry with one applied effect, one after-advance crash, one pending-kill resume, the reject control, and a setup-kill summary with the recorder's signature verification flag.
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
