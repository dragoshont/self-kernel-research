# Presentation evidence: one kernel policy boundary

**Claim:** A TypeScript/Node kernel can require a qualifying review before a named durable transition and deny an unauthorized tool action before its effect; the A/B/C records below are the current evidence at source digest `939f0fa43516fe02cf90ff0c8631d9a2162b3d3534fad8ef1d002d4337f49250`.

Raw records live in `self-kernel/evidence/`. Details and limitations are in the [experiment report §7](experiment-report.md#7-2026-11-30-abc-evidence-refresh).

## The three experiments

**A — native OpenCode permission and fault behavior.** `self-kernel/evidence/opencode-native/latest.json`.
Real `@opencode/sdk` 2.4.3 in-process host whose native custom tool writes an in-memory marker only. Five standalone decision cases and five kernel-bridged cases agree. A configured deny is final, with SDK text `Permission denied: self_fixture_marker`. Worker exit, timeout and malformed-reply faults each fail closed with `Kernel authorization unavailable` and zero markers. The same-provider `experimental.model.resolve` control resolves `route-entry` → `scripted`, and the request carries `scripted`.

**B — gated versus ungated procedure.** `self-kernel/evidence/experiments/experiment-b.json`.
Three matched pairs, one machine, real SQLite saga. The protected effect is the durable milestone transition only; there is no tool executor. Review transport is in-process ES256, and a restart is `Kernel.close()` + `open()` over the same store. Totals: 6 runs, 12 restarts, 30 advance probes, 9 protected transitions. Gated premature/post-rejection effects: 0/0. Ungated control: 3 premature and 3 post-rejection unbound advances. Three approved advances, each exactly once. 14/14 invariants passed.

**C — live pre-request routing.** `self-kernel/evidence/experiments/experiment-c.json`.
Installed OpenCode CLI v2.0.31, two declared task classes. At record time only `local-omlx/Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP` was served, so both lanes resolved to it. Deny-all was verified through `session.get` before any prompt. 2/2 lanes pass against the host-recorded effective model; 7/7 zero-funded negative controls pass. Gate probes run in-process and separately from generation.

## Demo sequence

1. **B — gate on versus off.** Show the matched input and verdict, the blocked state across `close()`/`open()`, zero gated premature and post-rejection effects, the ungated 3 + 3 unbound advances, and the three approved advances each exactly once.
2. **A — same decisions through a native harness.** Show the custom-tool marker, the five standalone/bridged agreements, the final configured deny, and zero markers on exit, timeout and malformed reply.
3. **C — route before the request.** Show the two task classes, the host-recorded effective model in both lanes, the `session.get` deny-all read-back, and the 7/7 negative controls.
4. **Historical physical restart.** Show only as historical context at its own digest; it is not a current-digest run.

## Boundaries

- Experiment B is single-machine; restarts are `Kernel.close()` + `open()` over the same store, not a second machine.
- Experiment B protects the durable milestone transition only and has no tool executor; it does not establish arbitrary external-effect exactly-once semantics.
- Experiment C's live run used one served model; there is no cross-provider or second-model live claim. Both fixture lanes also declare that model; distinct-model rejection is exercised only by the synthetic routing tests.
- Experiment C's gate probes are in-process and separate from generation; they are not native host-to-kernel enforcement of generation.
- Experiment A covers a native custom tool on SDK 2.4.3 only; built-in tools and the installed CLI are outside the claim.
- B's results are raw single runs: no statistics and no model-quality claim.
- The physical Mac–Linux runs are historical at `d70f4dae…` (restart run 2) and `e04fda57…` (run 1); they were not re-run at the current digest.
- No direct-LAN, Kubernetes, broad native-compatibility, sandbox, or external-protocol-conformance claim is made.

See the [analyst report](experiment-report.md), [platform evidence](platform-evidence.md) and [adversarial review](adversarial-review.md) for the supporting records.
