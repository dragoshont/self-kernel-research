# Phase 2 experimental protocol — frozen v1

Status: protocol frozen before scored Phase 2 runs. Date: 2026-12-03.
Assignment: `Self_Kernel_Phase_2_OpenCode_Execution_Prompt_2026-12-03_v2_AUTONOMOUS.md`.
Assignment SHA-256: `014a3560a7b6f896bddc8aa3e1c967814d84d8d5f00a4a812ed7982d0e251479`.

## Authority and immutable baseline

Revision 2 supersedes the earlier PLAN_ONLY brief. Execute safe local work; no additional paid dispatch, remote-host access, public push, submission, credential extraction, global configuration change, or destructive operation outside owned disposable fixtures. Unavailable optional briefs and denied public-web access are not global blockers.

- Implementation baseline: `4f2e40aebf4d5b7a3b1d32da96f8c662acef49b6`.
- Research baseline: `2e10a5c27abe2810a86dded928bc15c757b9b7bf`.
- Baseline runtime source: `c514ae24e18bf5bdd40580435ad44a9e1ade5b14`.
- Baseline canonical digest: `8568929193fc6dc1dcbe960670cff1b7025da21859f0ffc7aa7f7be1d84fc374`.
- Worktrees: sibling `self-kernel-phase2`, branch `phase2/2026-12-03-runtime`; sibling `self-kernel-research-phase2`, branch `phase2/2026-12-03-research`.
- Preserve the separate `bench/model-lane` worktree. Never alter baseline evidence or validators to make changed code current.
- New code: `experiments/phase2/`. New primary records: `evidence/phase2/2026-12-03/`. Record both the unchanged baseline digest and a separate canonical Phase 2 source digest; the baseline digest alone does not cover experimental additions.
- Existing dependency trees may be used read-only. Worktree symlinks are convenience links, not copied/independent dependency installations. Do not install into a symlinked dependency tree.

## Research question and prior-evidence reuse

Can a practitioner retain an existing harness while adopting one independently maintained component, and does an extra common contract reduce measured integration/change burden compared with its strongest native alternative? A new kernel is not the desired answer.

Reuse A3/A4/A5/B/B3/B4/B5/B6/C and publisher records at their own revisions. Read-only preflight rechecked B6 file hashes, 156 readbacks/cleanups, 12 distinct installed transitions, $0.2617115 arithmetic and 61.032 s cumulative trigger time; B3 34/34 reported cases and source bindings; publisher 114 passes/one skip and recorded zero kernel imports; A5 retains nine host-proved scenarios and missing unauthorized invocation. These are audits of retained evidence, not fresh execution. No new B6 or platform campaign.

## Candidates and selection

Official repository declared by installed packages: `https://github.com/earendil-works/pi`, version 1.7.0, declared MIT. Use locally installed artifacts and lockfile integrity. Preserve upstream bytes and license/provenance; do not claim current upstream release verification because public-web fetch is denied.

1. Primary: actual Pi context compaction (`dist/core/compaction/compaction.js`, SHA-256 `8a2fe48e5d783b1e3f679cf625d1b691db3a17f7c3df3bbd537888b07df08feb`). Supporting utilities: `68409c9ac824176e86be7a3a922dbc77dae77da8b612039c235eac7de6c6931d`. It depends on Pi transcript/session projection, model stream and serialization. A requirement to load the entire donor host is a negative result, not a reason to disguise a bridge as a transplant.
2. One bounded alternative: upstream `examples/extensions/jev-router.ts`, SHA-256 `cf2c9ef4baf9233faa133e99255786b00518cb4977d068c811a11b3c96f0a2d6`. This is an upstream example router, not a production routing-quality result. Preserve its provider/model constants and declare fixture-only provider identities if used.
3. Inventory only unless uniquely appropriate: `pi-agent-core` agent loop, SHA-256 `804c6b15e67f265cb1fe5f09b4e0c7a3fd502e3e5f086ae0378ca6864436b75e`. Nested execution is not native host-loop replacement.

Target: unmodified installed OpenCode 2.0.31, or separately pinned native SDK 2.4.3 when the installed boundary cannot be exercised. An SDK result is not installed-CLI proof. Candidate hooks: `session.compaction` replacement result and `session.experimental.model.resolve` (same-provider only). Source-inspected types do not prove observed enforcement.

## Profiles, threat model and observations

C0: typed composition with explicit principal and capability. C1: operation admission; allow/deny/defer and no effect without valid authority. C2: lifecycle, cancellation, correlation, stale binding and replay. C3: optional durable restart under explicitly tested process failures. These are local research profiles, not standards.

All code is trusted native. No OS sandbox or prevention of malicious same-user bypass is claimed. Only synthetic transcripts and harmless marker/artifact operations are permitted. Independent observations are provider request bodies, committed state and fixture artifact bytes, not a policy log alone. Record which direct API/tool/process/network/delegation routes remain outside scope. An old signature is not semantic ground truth.

## H1: foreign transplant

Freeze a 16-case compaction fixture family: empty/short history; ordinary multi-turn; exact threshold; interleaved tool/result; long tool output; split-turn; prior summary; repeated compaction; read/modified tracking; unknown/custom message; provider error; truncated summary; malformed summary; cancel-before; cancel-during; required-service-unavailable. Each executed case has an explicit independent assertion; do not silently reduce the family to cases a target can support.

Run the upstream component through native Pi and actual target invocation. Hash the exact donor/dependency closure and confirm native host usage. Primary component logic remains unchanged. If full profile cannot transfer, report a narrower result as PARTIAL. If a target seam or usable donor closure is absent after at most two exploratory attempts, preserve the blocker and try the one alternative; no target fork or unlimited rewrite. Exploratory probes are not scored passes. All scored outputs are append-only and never rerolled for favorable outcomes.

## H2: adoption and one maintenance event

Compare direct native integration against a common-contract adapter using identical requirements and deterministic acceptance checks. Count shared contract/design/conformance cost separately from host adapter and per-component work. Both arms may import the same shared upstream package; do not construct an expensive rewrite baseline. Keep builder/model/knowledge asymmetries explicit. This operator-selected coordinator has prior knowledge of both arms; resulting build-time comparison is descriptive, not causal or statistically independent.

Measure modified/added files, source/adapter bytes and lines, package closure, public setup steps, elapsed intervals, interventions and exposed model usage/cost (unknown remains unknown). No LOC-only maintainability claim. Measure runtime overhead separately, using 20 warm and 5 cold deterministic invocations if the same scope is executable.

Prefer an already available compatible upstream release event. Otherwise freeze synthetic v2 before implementation: serialized tool-result allowance tightens from 2000 to 1024 characters, with truncation marker and tool/result binding preserved. Apply the same source/version change to both native and contract paths and two consumers where feasible. Label this synthetic, preserve v1, test old consumers and rollback. If a different fallback component is selected, freeze a separate amendment before its change probe; do not adapt the event to favorable results.

H2 is supported only by a measured incremental reduction at equivalent functionality, including setup costs. Equal/lower direct-native cost can falsify the hypothesized benefit. One event cannot establish lifetime cost or break-even empirically.

## H3: unchanged core compositions

Audit baseline imports/calls and run useful deterministic governed work with no model, agent session, CLI dependency, credentials or inference. Test allow, deny, defer, missing/wrong principal, changed snapshot, duplicate authority, cancellation and unavailable mandatory provider, observing effects. Then compose deterministic, chat and coding applications against one frozen reference-core digest. Use deterministic providers first; real local chat/coding only through the available loopback Qwen route, with fixed small prompts and independent artifact tests. Missing live capability is PARTIAL, never relabel scripted as live. Baseline `Kernel.open` requires SQLite/state directory; an in-memory refactor must be a separate variant and cannot pass unchanged-baseline claims.

## H4 and H5: removal/substitution and no-new-kernel comparison

Use the same harmless operation fixtures. Examine dynamic vs static binding, invocation/dispatch, asynchronous vs synchronous mediation, observation removal, in-memory vs SQLite persistence, and externalized identity/authorization. Remove one responsibility per isolated variant; record selected profile, retained/lost invariants, transferred trust and dependency closure. C3 loss outside a C1 profile is not proof persistence is essential to C1. No global/minimality theorem.

Implement a direct-call comparator; use native OpenCode's existing hook/runtime as an established-substrate comparator for equivalent component scope where feasible. Inspect Temporal/Dapr/Wasm only from verifiable local or permitted sources. Their unavailability is not evidence that all runtimes fail. Preserve the independent publisher as a comparator with different effect semantics, not proof about reference-core imports.

## Resources, roles, DAG and stops

Environment: Darwin arm64, Node 26.10.0, 18-core Apple M5 Max, 128 GiB RAM. Existing Docker/Colima 29.5.2 VM is 4 CPU/8 GiB; do not reconfigure it. SDK/plugin 2.4.3 is distinct from CLI 2.0.31.

- Original brief default: $0 additional paid dispatch. Operator clarification during execution authorizes use of the existing GitHub Copilot subscription and available credits, not a separate provider purchase or billing change. Use existing `github-copilot` interfaces for bounded integration/review within allocated entitlements; never enable paid overages or treat model-catalog USD estimates as an invoice. Stop those calls at quota/payment/unknown-entitlement gates and continue local work. No B6 or remote execution.
- Current operator-selected session performs coordination/implementation. Its usage is operator/harness-managed and unmeasured unless exposed; never report it as free or zero-token work.
- Optional local Qwen helper/reviewer: `local-omlx/Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP`, available by local model inventory; only one concurrent local inference. Maximum 24 helper/experiment local requests, 16K input/4K output target per request, two-minute request deadline. Record actual metadata/usage; no implicit cloud fallback. Authenticated-only secondary local routes are not required.
- Native deterministic fixtures have zero inference. Local network listeners, if needed, bind loopback and exist only for this run.
- Maximum six hours, with bounded candidate attempts and checkpoints; stop early if useful scope completes or remaining work is blocked.
- DAG: audit/protocol -> H1/H2 primary -> H3 frozen-core compositions -> H4/H5 -> adversarial review/affected regressions -> evidence/documents/local commits.
- Reviewer: separate GitHub Copilot subscription-backed context (or local context) within the operator clarification above; maximum 12 additional subscription-backed worker/review requests, with conservative 600K input/100K generated-token aggregate planning allowance where usage is exposed. Unknown usage stays unknown; this is not a provider-enforced billing cap. Otherwise use a separately recorded adversarial pass plus independent deterministic checks. Model review is not external certification. Keep reviewer and implementation changes non-overlapping.
- No stop solely for missing optional briefs or denied web. Stop affected arm for unavailable source/license, missing required host seam, hidden required credential, a third integration attempt, unsafe ambient effect, unexpected paid dispatch, or source drift. Continue unaffected work.

## Deliverables and completion

Write all required research artifacts at the research worktree root: `PHASE2_EXPERIMENT_PROTOCOL.md`, `HARNESS_CAPABILITY_MATRIX.md`, `FOREIGN_COMPONENT_TRANSPLANT.md`, `REUSE_COST_COMPARISON.md`, `KERNEL_MINIMALITY.md`, `EXISTING_RUNTIME_BASELINE.md`, `PHASE2_EXPERIMENT_RESULTS.md`, `CLAIM_TO_EVIDENCE.md`, `PRESENTATION_EVIDENCE_PACK.md`, `PAPER_EVIDENCE_HANDOFF.md`, `PHASE2_HANDOVER.md`. Commit locally, no push. Include source/record digests, exact commands, raw sanitized records, negative outcomes and offline replay. Outcomes are PASS/PARTIAL/FAIL/BLOCKED/NOT_RUN; an investigated blocker does not pass its hypothesis. Final memo may favor native hooks, a shared contract without a new kernel, or insufficient evidence.

## Explicit execution amendments

1. Operator clarified and authorized existing GitHub Copilot subscription/credit use; no new API purchase or billing/overage change. See `EXECUTION_ACCOUNTING.md`. Agent task requests are not a measured provider-roundtrip hard cap, and unexposed token/credit usage stays unknown.
2. Before any scored same-core application inference, TypeScript rejected generic fixture/model tool kinds: the baseline public union is `read | write | shell`. Original draft is preserved in runtime checkpoint `0d2acdf`; `applications/TYPECHECK-01.md` records the amendment. Optional model adapters call the fixed loopback provider outside the core, while actual marker/chat-response/candidate file writes use the public `write` kind and are mediated by unchanged core. No provider-egress-mediation claim is made. The core hash, task, model and independent coding checks are unchanged.
3. Installed compaction target probe stopped at its two-attempt cap. The first record retains an empty-response parse defect; the corrected attempt retains active plugin/two scripted turns but HTTP400 at manual compaction invocation. No native installed receipt is inferred from SDK success, and no absence-of-hook conclusion is drawn from a recorder/API-shape blocker.

## Post-experiment publication authorization

The operator subsequently requested committing and pushing the completed work. Publish only the sanitized Phase 2 runtime/research branches; preserve both baseline main branches and private raw artifacts. This later authorization changes publication permission, not frozen experiment criteria, failed/partial outcomes, source/record digests, or the absence of paper/deck submission authorization. `PHASE2_HANDOVER.md` is the primary architect upload and carries the current branch links.
