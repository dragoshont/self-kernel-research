# Presentation evidence: one kernel policy boundary

**Engineering problem:** A component can load in a different harness and still lose the behavioral guarantee it was written to enforce. This prototype asks whether an adapter can preserve a named decision at the point where a host performs the effect.

**Claim:** The TypeScript/Node kernel required a qualifying review before the tested durable transition. In an isolated installed-CLI case, the bridge returned the kernel's deny and the sentinel survived. The Phase 3 records below use source digest `76085a7084ddc239e901f6cce3348959aa12eac1487bf681db2ad0643b97d9ba` (implementation `fae49f8`).

Raw records live in `self-kernel/evidence/`. Details and limitations are in the [experiment report §8](experiment-report.md#8-2026-12-01-phase-3-installed-cli-two-machine-effect-and-two-model-routing).

## Architecture and prior art

```mermaid
flowchart LR
  Host[Installed CLI shell permission hook] --> Adapter[OpenCode bridge and gateway]
  Adapter --> Policy[Versioned policy.evaluate.v1]
  Kernel[Reference kernel] --> Policy
  Kernel --> Store[SQLite review obligations and transitions]
  Store --> Reviewer[Paired peer reviewer over mTLS]
  Store --> Executor[Separate executor and fixture sink]
```

The [experimental contract](https://github.com/dragoshont/self-kernel/blob/4bfb74b/docs/contract.md) separates policy decisions from effect execution, manifest requests from host grants, and signed review results from durable progression. Kubernetes admission is a precedent for placing a decision before an effect; LSP is a precedent for a reusable protocol seam; VS Code and RPC plugins are precedents for extension boundaries. See the [ADR](adr-0001-extension-boundary.md) and [standards comparison](comparison-existing-standards.md). The installed-CLI experiment exercises permission authority over the named shell call. The reference kernel owns review progression; the diagram does not imply that OpenCode owns the same milestone state.

## The three experiments

**A3 — installed OpenCode CLI with a kernel bridge.** `self-kernel/evidence/experiments/experiment-a3.json`.
Installed OpenCode CLI `v2.0.31` loads a git-installed bridge plugin whose `permission.evaluate` hook calls the kernel over a Unix-socket gateway. Nine strict cases passed, including a real gated allow, a gated deny that preserved the sentinel, an ungated comparison, a host-native deny and four transport faults. For the other fifteen cases, all kernel ledger decisions matched the matrix. The host tally was 15/15 in this isolated run, based on host tool status with filesystem observations in nine replays.

**B3 — two-machine gated advance with an external effect.** `self-kernel/evidence/experiments/experiment-b3.json`.
macOS reviewer and native Linux worker over SSH-forwarded loopback. Review and artifacts used mTLS; effect delivery to the fixture sink used HTTP. Each of the 30 advance pairs (20 normal, 5 after-advance crashes and 5 pending-kill resumes) produced one distinct sink key. Post-sink executor crashes retried as duplicates. The reject control and three setup-kill negatives produced zero advances and zero sink deliveries.

**B4 — live workflow comparison.** [The retained record](../evidence/experiments/experiment-b4.json) covers the prompt-only, reference-ungated and reference-gated arms of one 12-milestone TypeScript task-list workflow. Each reached 12/12 milestones and passed 17/17 independent application checks. No reviewer rejected a candidate in this round; it does not demonstrate a quality advantage or live rejection handling. Both installed-host progression arms were unavailable. See the [experiment report](experiment-report.md#9-original-conference-assignment-boundary-and-experiment-plan) for the substitution and comparison limits.

**C — two distinct local models.** `self-kernel/evidence/experiments/experiment-c.json`.
Installed OpenCode CLI `v2.0.31`, two declared task classes. The lanes resolved to `local-omlx/Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP` (17,012 ms) and `local-qwen-4b/qwen3-4b-q4` (4,191 ms), and both host-recorded effective metadata pairs matched. Both the fixed and task-class routers passed the same pinned TypeScript task on distinct, confirmed local routes. Deny-all was verified through `session.get`; 2/2 route probes and 7/7 zero-funded negative controls passed. Gate probes run in-process and separately from generation.

## Five-minute recording script

Use the [recorded publication](https://github.com/dragoshont/self-kernel/tree/4bfb74b048950e77ae4a2ecf6349878ab7b8ad83/evidence). From an implementation checkout, select the records without changing the branch or starting a model:

```sh
for experiment in a3 b3 b4 c; do
  git show "4bfb74b:evidence/experiments/experiment-$experiment.json" > "phase3-$experiment.json"
done
```

1. **0:00–0:40 — Explain the boundary.** Show the diagram. A policy decision precedes the named effect; a qualifying signed review is consumed at the durable transition.
2. **0:40–1:55 — Show one installed-host veto.** In A3, show `deny-effect` and `ungated-deny-effect` together. Point to terminal status, the bound policy decision where applicable, and sentinel state. This recording stops model continuation after the tool settles.
3. **1:55–3:20 — Show durable recovery and a negative.** In B3, show one `pending` entry resuming to one advance and one distinct sink delivery. Then show one `setup-kill` entry: recorder-verified reject, retained `awaiting_review` state, no advance and no deliveries.
4. **3:20–4:20 — Show the workflow and routing comparisons.** Put the three B4 outcomes side by side; equal checks do not prove equivalence or superiority. Show C's declared and effective metadata and distinguish gate probes from generation.
5. **4:20–5:00 — State the limits and takeaways.** No installed-host review-progression proof, no quality advantage from one matched workflow, and no production durability inference from a fixture sink. Keep the 2026-11-29 physical restart record at its historical digest if showing it as context.

## Three takeaways

1. Put the mandatory decision on a host-owned boundary that can prevent the effect, and verify an observable effect when possible.
2. Bind approval to the reviewer, snapshot and attempt. Make the durable transition and its remote side effect separate, explicit contracts.
3. Name the host feature and the test evidence precisely. A shell veto and a routed prompt do not establish progression portability or coding quality.

## Boundaries

- A3 covers one installed CLI version, one plugin, one host and a fixed test policy. It is not a broad harness-compatibility or model-quality claim.
- B3's external effect is derived outside the kernel transaction by a separate executor. It does not establish atomic external exactly-once execution or production partition behavior.
- B3's 30 pairs are raw counts, not a performance or reliability distribution.
- C's lanes both used local models; there is no remote cloud-provider live claim.
- C's gate probes are in-process and separate from generation.
- The physical restart runs remain historical at `d70f4dae…` (restart run 2) and `e04fda57…` (run 1).
- No direct-LAN, Kubernetes, sandbox or external-protocol-conformance claim is made.

See the [analyst report](experiment-report.md), [platform evidence](platform-evidence.md) and [adversarial review](adversarial-review.md) for the supporting records.
