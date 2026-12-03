# Model-free core, same-core compositions and scoped minimality

## Outcome

**H3: PARTIAL, with model-free imports and three functional compositions supported. H4: PARTIAL, not a minimal-kernel theorem.** See `core-review-adjudication-01.json`; retained PASS rollups must be read with its scope corrections.

The reference runtime source remains baseline `c514ae2`, canonical digest `8568929193fc6dc1dcbe960670cff1b7025da21859f0ffc7aa7f7be1d84fc374`. No core implementation was modified to obtain the results.

## Reference dependency and deterministic work

The original bare import probe reported no Pi, OpenCode, provider SDK or CLI dependencies. Its one-off launcher/raw resolver log was not fully retained, so it is an observed aggregate, not a fully replayable graph artifact. The new committed `core/run-import-probe.ts` produces `core-import-after-redaction-01.json`, with a full portable module list/child summary: 31 resolved modules, no forbidden model/agent/CLI packages, and SQLite among Node builtins.

Reference executor run2 has 28 passing assertions plus one unsupported boundary; durable gate run2 has 15 passing assertions. Actual marker writes and state cover allow, deny, pre-cancel, cancelled run, in-process replay outcomes, registered mandatory provider failure, wrong/right policy-bound principal, pending review with no review provider, and stale snapshot/attempt state. The small gate fixture uses a trusted scripted review verifier, not a new cryptographic/mTLS experiment.

The baseline does not provide an in-memory-only open: `Kernel.open` requires a state directory and opens SQLite. It also exposes `ToolActionRequest.kind` as read/write/shell, not a generic model-call subject. Tool defer is denied in contract 0.1; durable pending review belongs to the milestone path. These are API/substrate constraints, not evidence that an LLM or loop is mandatory.

## Three actual applications

`same-core-applications-02.json` records:

| Application | Optional component | Actual output |
|---|---|---|
| Deterministic | native controller/authorization/executor | one marker file; replay does not add another observed marker |
| Chat | application-direct local provider | exact PHASE2_CHAT_OK response published through a core-mediated write |
| Coding | actual Pi agent loop + local provider + fixture write tool | one generated TypeScript file; eight independent vectors pass |

Three actual local Qwen requests were submitted: one chat request and two coding requests. All returned the exact requested model ID `Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP`. Local reported usage totals 788 input, 78 output, 866 total tokens; cached-token detail is retained separately. This count excludes model-assisted implementation/worker usage.

Provider calls are **application-direct and outside the core's tool mediation**. The unchanged core mediates actual marker/response/candidate writes. It does not expose a standardized model service or prove egress control here. Principals are trusted run-creator inputs, not caller authentication established by `executeTool`.

An initial run activated the negative-control policy and then attempted to switch the active host run; it failed before any inference. It remains recorded. The corrected setup isolates the negative control in its own kernel session; there was one actual live chat/coding round, no model repair or favorable reroll.

## Provenance and grader limits

Application02 records identical entry-barrel hashes and unchanged experimental source inputs before/after, but did not fingerprint every compiled implementation file before dispatch. Current first-party closure hashing now covers 24 kernel/contracts JS files. A post-hoc fingerprint is not retroactive attestation; strict full runtime-closure H3 proof remains partial.

Independent review also found coercion and signature weaknesses in the first artifact grader. The saved candidate was not defective. `artifact-regrade-and-statistics-01.json` verifies its write hash, exact exported TypeScript signature, strict TypeScript checking, eight finite numeric results and independent expected values. Numeric-string and wrong-signature counterexamples are rejected. No model was rerun.

## Removal/substitution outcomes

The first four variants operate on an independently written direct-call composition, not removal of reference-kernel internals:

| Variant | What is actually supported | What is not |
|---|---|---|
| A static versus registry | named harmless operation can be dispatched either way in the fixture | reference registry is unnecessary for every profile; intact replay when no ledger was configured |
| B observation removal | illustrative fixture admission/effect need not depend on telemetry | all lifecycle/observability semantics are interchangeable |
| C memory versus configured persistence | in-process replay outcomes; clean object recreation loses memory state; configured ledger retains it | the original predicate proves deny/no-effect parity or injected process failure |
| D joint cancellation/replay removal | cancellation counterexample/returned repeat statuses | isolated one-responsibility ablation or independently counted duplicate effect |

D is excluded from the isolated-variant count. An absent ledgerPath weakens the old FULL_FLAGS replay controls. The original C.admission-unaffected predicate was not a deny/no-effect fixture and is explicitly narrowed.

## Stronger independent effect control

`strong-oracle-01.json` adds one actual reference-core substitution: observer configured versus omitted, with the same append-only executor before and after clean kernel reopen. Each variant:

1. Appends once on allow.
2. Adds nothing on deny, pre-cancel, duplicate action or duplicate after reopen.
3. Successfully appends a fresh action after reopen, proving the executor is live.
4. Ends with exactly two ledger entries and two executor calls.

The configured variant delivered ten callbacks to the optional observation sink; the omitted variant delivered zero callbacks; ledger values matched. This does **not** mean zero durable kernel events: the kernel still appends its own durable event records without that optional sink. Twenty-four first-party compiled JS hashes match before/after. This repairs the oracle sensitivity problem for this new fixture only, not the historical fixed-filename measurements. Clean reopen is not crash injection or arbitrary external exactly-once.

## Smallest tested configuration and trust responsibility

For a narrow trusted, in-process admission profile, static calls, memory state and optional observation can form a smaller useful composition than the full reference mechanism. Durability, stale authority, caller authentication and external effects still need explicit owners. Moving a mechanism to a provider does not remove its trust responsibility. This experiment identifies scoped alternatives/counterexamples, not a globally minimal core or a production replacement.
