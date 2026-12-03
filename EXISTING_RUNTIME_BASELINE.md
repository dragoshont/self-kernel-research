# Existing native runtime and no-new-kernel comparators

## Decision

**H5: PARTIAL overall; supported for scoped native summary reuse.** An established host's native hook plus a direct shared component import sufficed for the observed summary-generation scope. A separate direct-call governor supported a narrower deterministic admission subset. Neither result proves reference C2/C3 authority equivalence or that every component needs no kernel.

## Actual established-runtime comparator

The strongest feasible comparator used actual Pi 1.7.0 and native OpenCode SDK 2.4.3 compaction hooks with direct calls to the same donor implementation. It did not import Self-Kernel or duplicate a policy. Both direct and contract paths committed native summaries and supplied them in subsequent actual scripted-provider requests; both also retained the same semantic gaps.

At source snapshot `b92793e`, direct per-component wiring had 8 lines/565 bytes; optional contract plus adapter had 36 lines/1551 bytes plus compile conformance. Shared projection/setup/test costs are separately counted. One frozen synthetic update propagated with zero consumer adapter edits in either arm. No need for a new runtime was demonstrated for this capability. These are source/change observations, not causal development-time or lifetime-cost estimates.

## Minimal direct-call governor

The independently implemented governor mediates actual fixture marker writes and does not wrap `@self/kernel`. Canonical comparator run2 has 22 passing assertions and two unsupported boundaries, subject to review adjudication. It supports observed allow/deny, pre-cancel, caller-supplied principal policy, missing-provider denial, and in-process outcome replay for the declared subset.

Important inequivalences:

- `inputDigest` is checked for nonemptiness, not bound to approvals.
- Its action-ID approval Set is not snapshot/attempt/principal/expiry/revocation authority. The current-approval comparison is PARTIAL/different fixture, not EQUIVALENT.
- Pending/defer differs from the reference tool path, which denies tool deferral; reference durable review is a milestone operation.
- No caller authentication or C3 durable restart is established by the memory comparator.
- Fixed filenames in old fixtures do not independently count duplicate executor invocations. New strong-oracle reference controls are a different, explicitly scoped measurement.

Therefore this is a useful no-new-kernel baseline for narrow trusted admission, not a replacement for the reference's reviewed durable milestone barrier.

## Other substrates and bounded feasibility

Temporal/Dapr are appropriate C3 workflow candidates; capability-oriented Wasm/Extism/Wasmtime are appropriate mediated-component candidates; DeepSeek/Cordis is positive prior art for modular harness construction. No current source/docs pin or relevant installed package for those candidates was available in the inspected environment, and public-web fetching was denied. Their matched execution is BLOCKED/NOT_RUN here, not a failed hypothesis about those systems.

No service, container runtime, language runtime, firewall, global configuration or provider account was installed/modified merely to enlarge the comparison. The existing native SDK and minimal library path were real runnable comparators within available resources.

## Recommendation by profile

| Need | Evidence-supported first choice |
|---|---|
| Reuse this summary generator in a host with a suitable native hook | Start with direct native integration and version-pinned dependencies |
| Coordinate multiple independently replaceable components | Consider a behavioral contract/conformance layer; no measured economic win yet from this one case |
| Trusted local allow/deny operation with little lifecycle state | Minimal direct composition may suffice; specify the principal/effect owner |
| Durable snapshot/attempt-bound review and authority lifecycle | Preserve an actual reviewed mechanism; this toy action-ID allowlist does not establish parity |
| Full native loop replacement or cross-provider switching | Verify the actual host seam; nested tools/service bridges are not replacement |
| Strong confinement or production durability | Use and test an appropriate established substrate; this run supplies no comparative result |

The lesson is not that Self-Kernel should be adopted everywhere. Shared behavior can sometimes be standardized above different existing substrates; useful adapter seams and independent failure tests matter more than requiring one runtime.
