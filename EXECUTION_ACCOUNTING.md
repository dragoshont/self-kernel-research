# Phase 2 execution accounting and authorization notes

This supplements, not replaces, the frozen experiment criteria.

## Authorization sequence

The original Phase 2 attachment required PLAN_ONLY. Its preflight was read-only, with no experiment/model dispatch. The corrected Revision 2 attachment explicitly authorized autonomous local execution and superseded missing-brief/approval gates. It set additional paid dispatch to zero by default while permitting existing allocated resources. The operator then clarified that GitHub Copilot subscription/available credits should be used and explicitly said to proceed using GHC. This authorizes existing normal provider interfaces, not purchases, subscription changes, paid-overage enablement, secret extraction or public pushes.

## Work and model accounting

- Current operator-selected GitHub Copilot session: coordination, integration implementation and reporting. Actual token/credit consumption is harness-managed and not exposed here; do not report zero cost or zero tokens.
- One explicitly requested local Qwen helper context: model-free core/comparator slice. Requested route `local-omlx/Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP`. Exact tool-selected route is known, but independent effective-model readback and usage are not exposed by the subagent tool. Its requested route is not proof of billed usage or a separately audited reviewer.
- One default operator-session-provider worker context: foreign-component/native SDK transplant and comparison slice. This is GitHub Copilot subscription-backed assistance, not a separately purchased API. Effective provider/model/usage of this child must remain unknown unless separately exposed.
- Deterministic host/provider fixtures and import/regression probes themselves perform zero actual model inference. This is per-test-process accounting, not a claim that research/implementation used no models.
- Parent same-core chat/coding runner has a separate bounded local-inference allowance and no cloud fallback. Its actual calls and usage are recorded by its own report, not guessed from model catalog pricing.

The protocol's planning allowance of worker/review requests must not be described as a measured provider-roundtrip hard cap: one agent task can make several model turns, and the tool does not expose their full count. Record additional task dispatches and available usage honestly. Catalog USD estimates are not an invoice or a proof that credit-backed use incurs no cost.

## Shared-worktree and measurement asymmetries

Workers own disjoint experimental directories. No experiment modifies either published main checkout. Existing dependency installations are read-only symlinks, so dependency download/setup time is not fresh installation evidence. The coordinator already inspected both approaches; any recorded implementation/change intervals are descriptive and cannot establish causal productivity or lifetime cost. Upfront contract/design work is not silently omitted. Actual direct-native mechanisms are allowed to be simpler.

## Stops already honored

- No paid B6, original full suite or broad platform campaign was repeated.
- Public web access denied: used local source/package artifacts; unverified external systems not treated as absent.
- Installed-compaction arm stopped after its documented two attempts, preserving HTTP400 as an integration/recorder blocker.
- A pre-execution TypeScript failure exposed the baseline's narrow tool-kind union. The profile was amended before scored application calls rather than cast around the type boundary. Original draft remains in checkpoint `0d2acdf`.
- Remote B3 housekeeping was not retried; remote access is outside this phase.

## End-of-run accounting

Final elapsed intervals, child outcomes, local inference counts and local commit references are consolidated in `PHASE2_HANDOVER.md`. Any unavailable metric remains explicitly unknown; planned ceilings are not reported as measured consumption.

## Subsequent publication authorization

After completion and local review, the operator explicitly requested “commit and push” and asked which Markdown file to upload to the architect. That request authorizes pushing the two sanitized Phase 2 branches, not merging them into the preserved baseline main branches, rerunning experiments, transferring the private raw archive, or submitting a paper/deck. Publication-link edits are research-document metadata only; runtime source, scored records, inventory hashes and scientific outcomes remain unchanged. Collection-time no-push statements in immutable records retain their historical meaning.
