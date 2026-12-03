# Reuse economics and one maintenance event

## Outcome

**H2's incremental-benefit criterion was not met in this case.** Direct native wiring and the optional common-contract path achieved the same observed summary-generation scope, including the same limitations. The contract added setup surface and required zero fewer consumer edits during the synthetic update.

This is not proof that contracts never help. It is also not a causal productivity/lifetime-cost result: one coordinator knew both approaches, setup was shared, dependencies already existed and active human/model time was not fully measured.

## Fair comparator and scope

The strongest practical comparator was a direct call to the identical upstream summary generator inside each host's native hook. It was not an artificially large fork or a clean-room rewrite. Both arms share host projection, startup, scripted providers, donor version, fixture requirements and acceptance checks. No extra Self-Kernel runtime was required for either summary arm.

At the scored source snapshot retained in runtime commit `b92793e`, `reuse-cost-01.json` reports:

| Surface | Files | Bytes | Lines |
|---|---:|---:|---:|
| Direct per-component wiring | 1 | 565 | 8 |
| Contract design/types | 1 | 946 | 23 |
| Contract donor adapter | 1 | 605 | 13 |
| Contract runtime total | 2 | 1,551 | 36 |
| Additional contract compile conformance | 1 | 736 | 9 |
| Shared projection | 1 | 1,457 | 27 |
| Shared dispatch research harness | 1 | 462 | 8 |
| Shared combined host setup/hooks/fixtures | 2 | 17,844 | 227 |

The host files mix integration logic and research instrumentation; their full size is not pure production adapter cost. Current final harness includes later type/recorder fixes, so the recorded snapshot's file totals must not be relabeled as the final whole-tree size. LOC is a source-surface observation, not a maintainability score.

Exact coordinator/helper tokens, credit consumption and active human time are unavailable. File creation/modification intervals are retained but are not stopwatch measures of development effort, nor arm-independent observations. Existing dependency symlinks are disclosed rather than charged as fresh downloads.

## Maintenance event

No suitable real upstream release was available for current verification. The protocol froze a **synthetic** tool-result serialization cap change, 2000 to 1024 characters.

- Original installed donor modules remain byte-identical.
- Owned staged v1 has four import-placement rewrites; it is not claimed to be the original unchanged installation.
- Staged v2 additionally changes one behavioral cap literal. The exact same v2 is consumed by both hosts and both arms.
- MIT notice is retained under `transplant/staged/LICENSE`.
- Four host/arm paths check v1 2000-prefix, v2 1024-prefix, error/length/tool-call/prior-summary regressions and v1 rollback.
- Same-process old-consumer isolation after v2 import is checked.
- **Consumer adapter edits: zero in both arms.** Shared source propagation therefore demonstrated no incremental maintenance reduction for the contract.

Upstream serialization preserves its own call-name/argument and ordered-result representation but omits call IDs/result tool names. Do not describe the update as preserving stronger call-ID authority binding.

Record: `reuse-maintenance-01.json`. It is one source-selection/rollback event, not production release distribution, automatic updates, certificate rotation or lifetime maintenance evidence.

## Runtime observations, separately from development effort

Twenty warm and five fresh-process cold summary invocations per arm are retained. The corrected derived statistics in `artifact-regrade-and-statistics-01.json` are:

| Invocation-only measurement | Direct | Contract |
|---|---:|---:|
| Warm median, n=20 | 0.0244585 ms | 0.0260415 ms |
| Cold invocation median, n=5 | 1.47125 ms | 1.487709 ms |

Original warm medians used the upper middle sample; the append-only derived analysis corrects that arithmetic without rerunning timings. Raw import/startup/outer-process samples remain separate. These are tiny deterministic invocation measurements, not whole-host latency, cold hardware caches, significance, or a practical speed advantage.

## Conclusion

For this scoped summary service, direct native integration is the least additional observed implementation surface. Both approaches reuse a shared donor and propagate its compatible change without consumer edits. The evidence favors starting with the host's supported hook and direct package reuse; it does not establish an economic need for an extra contract layer or new kernel here. Other capabilities/profiles require their own comparison.
