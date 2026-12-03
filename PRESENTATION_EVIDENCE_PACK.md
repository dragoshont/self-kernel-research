# Phase 2 presentation evidence pack

Talk: *Making an Agent Harness Your Own: A Perspective on Extensibility and Its Limits*. This is a recording-friendly evidence package, not a final deck/video or product pitch.

## Audience promise

**We shouldn't have to replace an entire harness to benefit from an innovation in one of its parts.** The experiment does not require a new kernel to win. Native extension seams, direct shared libraries and existing modular systems are positive alternatives.

## Three-to-five-minute offline demonstration

Run the saved-record replay from the implementation worktree:

```sh
TSX_DISABLE_CACHE=1 node --import tsx experiments/phase2/replay.ts
```

No provider, inference, credentials, network or file mutation is required. Do not run live host/model trial scripts merely to record the talk. Primary transplant replay can be run with a fresh suffix for additional saved-record checks; it retains two semantic failures rather than manufacturing a green tally.

1. **0:00–0:35 — Keep the user's harness.** Describe one desired capability (better context compaction), not a new assistant product. Note that native configuration/plugins may already suffice. DeepSeek/Cordis is positive prior art; its current source details were not verified in this environment.
2. **0:35–1:35 — Show actual foreign implementation reuse.** Display the original Pi source hash, native Pi and native OpenCode SDK hook receipts, committed donor summary, and next actual provider request. Say SDK 2.4.3 explicitly. The installed CLI 2.0.31 arm ended HTTP400 after two bounded attempts; it is not shown as a pass or as proof no hook exists.
3. **1:35–2:25 — Show where meaning changes.** Put short-history mismatch, prior-summary protocol and cancellation side by side. Actual target interrupt prevented commit but did not propagate a donor signal. Empty summaries can commit. These are stronger architectural teaching points than saying the plugin loaded.
4. **2:25–3:10 — Let the simplest comparator win.** Direct wiring 8 lines/565 bytes versus contract runtime 36 lines/1551 bytes, with shared setup separately counted. One frozen synthetic update changed both hosts/arms with zero consumer adapter edits either way. No economic advantage or lifetime claim.
5. **3:10–4:05 — Separate a model-free core from an agent loop.** Show bare import graph excluding model/CLI packages, a deterministic marker, exact local chat response, and the coding artifact's strict 8/8 regrade. Explain mandatory SQLite, caller-supplied identity and external model-adapter boundary; original live build-closure attestation is partial.
6. **4:05–4:40 — Close with a practical decision.** Use the least invasive native path that preserves the required behavior. Ask architects to expose lifecycle, failure, cancellation, versioning and authority—not just callbacks. A shared behavioral contract can span runtimes without mandating ours.

## Observed diagram

```mermaid
flowchart LR
  Donor[Pi AgentSession native hook] --> Direct[Direct Pi summary implementation]
  Target[OpenCode native SDK compaction hook] --> Direct
  Donor --> Contract[Optional SummaryService adapter]
  Target --> Contract
  Contract --> Direct
  Direct --> Stream[Scripted summary stream]
  Stream --> State[Host commits summary]
  State --> Next[Next actual provider request]
```

The arrows above are observed in saved fixtures. Full Pi planner/tree replacement is NOT an observed arrow. Installed-CLI compaction is BLOCKED. Future runtime/standards arrows must be labeled proposed/unverified, not drawn as implemented.

## Slide-ready results

| Question | Result |
|---|---|
| Same upstream summary logic used by actual existing hosts? | Scoped yes; full transplant H1 PARTIAL |
| Equivalent all semantics? | No: 16 families = 7 PASS, 8 PARTIAL, 1 FAIL |
| Better adoption/maintenance than direct native use? | Not observed; H2 criterion FAIL for this case |
| Need Self-Kernel for this summary integration? | No demonstrated need; native direct route works |
| Model-free reference import path? | Yes within the observed graph; no model/agent/CLI packages |
| Three functional compositions? | Yes; three local Qwen requests, one generated file, strict 8/8 retained-artifact checks |
| Globally minimal/sandboxed/production-ready? | Not claimed |

Corrected descriptive warm invocation medians are 0.0244585/0.0260415 ms (direct/contract, n=20). Prefer showing additional calls/source surfaces/change propagation over these tiny numbers. They are not whole-host latency or evidence of significance.

## Speaking caveats

- Say unchanged **summary-generation implementation**, not complete agent/harness portability.
- Separate actual native host use from fixture providers and semantic model quality.
- Keep direct and contract paths equally scoped; do not equate lines with maintenance cost.
- Preserve failed/partial cases and the blocked installed integration visibly.
- The new core replay/observer follow-up is clean reopen with append-only effects, not crash recovery.
- Original B6/B5/A5/B3 examples remain supporting historical evidence at their own revisions; do not pool their counts with Phase 2.
- Separate model-assisted construction/review and subscription credit use from model-free application runtime. Unknown token/credit accounting is not zero.

## Practitioner and architect takeaways

Practitioners: name one capability; inspect native hooks first; pin reused code/dependencies; verify actual effects and failure paths; avoid owning a fork unless the boundary really requires it.

Architects: expose typed, meaningful pre-effect and state-commit seams with current principal/correlation/version/cancellation semantics. Distinguish required from optional behavior. Consider interoperable contract profiles and conformance tests rather than requiring one universal runtime.

Closing: **We shouldn't have to replace an entire harness to benefit from an innovation in one of its parts—but we must verify which guarantees cross the boundary.**
