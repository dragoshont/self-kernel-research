# Self-Kernel Phase 2 — self-contained handover

Date: 2026-12-03. Assignment: `Self_Kernel_Phase_2_OpenCode_Execution_Prompt_2026-12-03_v2_AUTONOMOUS.md`, SHA-256 `014a3560a7b6f896bddc8aa3e1c967814d84d8d5f00a4a812ed7982d0e251479`.

## 1. Delivery and central conclusion

The prioritized investigative package has been executed, independently reviewed in a separate model context, corrected/adjudicated, and preserved in experimental branches. **Scientific outcome is mixed/partial, not an all-pass portability or product result.** The experiment round was completed locally under the original no-push instruction. The operator subsequently authorized committing and pushing both Phase 2 branches; publication links are below. No main-branch merge, paper/deck submission, or remote-host experiment was authorized or performed.

> For the tested summary-generation component, existing native hooks and direct shared implementation reuse suffice. The extra contract layer showed no incremental adoption/change advantage in this case. Real source reuse still encountered host semantic differences. A model-free useful core is feasible in the recorded reference path, but neither a globally minimal core nor complete cross-host authority/lifecycle interoperability was demonstrated.

This document includes results so the receiving architect/agent need not access GitHub or the prior conversation. **Upload this file as the primary Phase 2 handover**, not the earlier original A/B/C handover. Sanitized records/source are available in the runtime Phase 2 branch and adjacent local worktree; baseline main-branch links remain historical context.

## 2. Repositories, worktrees and exact source references

| Item | Reference |
|---|---|
| Published implementation repository/baseline | https://github.com/dragoshont/self-kernel at `4f2e40aebf4d5b7a3b1d32da96f8c662acef49b6` |
| Published research repository/baseline | https://github.com/dragoshont/self-kernel-research at `2e10a5c27abe2810a86dded928bc15c757b9b7bf` |
| Original runtime source | `c514ae24e18bf5bdd40580435ad44a9e1ade5b14` |
| Original canonical runtime digest | `8568929193fc6dc1dcbe960670cff1b7025da21859f0ffc7aa7f7be1d84fc374` |
| Phase 2 runtime worktree/branch | sibling `self-kernel-phase2`, `phase2/2026-12-03-runtime` |
| Phase 2 research worktree/branch | sibling `self-kernel-research-phase2`, `phase2/2026-12-03-research` |
| Phase 2 runtime on GitHub | https://github.com/dragoshont/self-kernel/tree/phase2/2026-12-03-runtime |
| Phase 2 research on GitHub | https://github.com/dragoshont/self-kernel-research/tree/phase2/2026-12-03-research |
| Final experimental code/review-correction payload | `6e45d9ade93860d62dbfdc30cf8ec8e3fa490954` |
| Published runtime/evidence tip | `6b59b835f36288a84dbfbfcf561312fd6537d6d8` |
| Reviewed research/results payload before publication-link update | `0a10c1cca27d26b01ae8204c12b3f1f7bab63720` |
| Final experiment-tree source digest | `9443270affc187aac23d5dedb10222f3da6ebd4618cfb387ff227234443877f5` |
| Scored transplant source snapshot | `b92793e`; scoped digest `1e0dc76d2cd8e673b0e7e8fe9869a4f2bb8b1779e19f8c336b73abda2708b5ea` |
| Original core-fixture source snapshot before privacy/scope correction | `f4af536` |
| Functional application02 source snapshot before stricter grader/provenance collection | `0ffecef` |
| Original application draft/source checkpoints | `0d2acdf`, `8e1e6e6` |

The final artifact inventory and publication gate are evidence-only additions after the code payload. Their local commit and record digests are recorded in the finalization note at the end of this file. Research documents cannot embed their own self-referential final commit hash; use the local research `git log -1` or delivery message for that tip.

Both published main checkouts remain untouched, and the separate clean `bench/model-lane` worktree was not used or modified. Existing locked dependency installations were consumed read-only through ignored worktree symlinks. No install or shared node_modules modification occurred.

The baseline digest does not cover new experimental additions. The final experiment digest uses 8-byte big-endian path length + UTF8 relative path + NUL + raw bytes, sorted by UTF8 path bytes, over `experiments/phase2`. Evidence has a separate SHA-256 inventory. Do not equate any old scoped digest with this newer complete experimental tree.

## 3. Hypothesis and task status

| Hypothesis | Final status | Main reason |
|---|---|---|
| H1 foreign component retains behavior in another host | PARTIAL | Actual unchanged summary generator used in Pi/OpenCode SDK; complete planner/tree/previous-summary/cancellation parity absent; installed CLI blocked. |
| H2 shared contract reduces incremental adoption/change burden | FAIL for tested case | Direct wiring is smaller and both arms need zero consumer edits for the same synthetic source update. No general lifetime/causal claim. |
| H3 useful model-independent same core | PARTIAL | Bare core graph and deterministic/real chat/real coding paths supported; original live compiled implementation closure not fully fingerprinted before dispatch. Model calls remain external optional adapters. |
| H4 profile-specific minimum via removal | PARTIAL | Scoped toy substitutions and real optional-sink removal are useful; joint/weak controls and untested mechanisms prevent minimum-reference-kernel/global claims. |
| H5 established substrate/no-new-kernel route | PARTIAL overall | Actual direct native summary route works without Self-Kernel; governed comparator is narrower than reference C2/C3; external workflow/component runtimes unavailable. |

P0-A targeted local inventory/audit is complete with external-source cells unverified. P0-B/C have actual matched observations, one change event and explicit failed/partial criteria. P0-D/E/F have executed scoped tests and documented limits, not invented full compatibility. P1 loop/routing expansions and P2 quality repetition remain NOT_RUN/deferred per priority. A blocked investigated arm never passes its hypothesis.

## 4. Foreign component and real host use

Donor: installed Pi packages 1.7.0, declared MIT, repository metadata `https://github.com/earendil-works/pi`. Exact original compaction module SHA-256 `8a2fe48e5d783b1e3f679cf625d1b691db3a17f7c3df3bbd537888b07df08feb`; utility SHA-256 `68409c9ac824176e86be7a3a922dbc77dae77da8b612039c235eac7de6c6931d`. Original installed bytes remain unchanged. Current release/license web verification was unavailable; local lockfile and MIT notice/provenance are retained.

The same `generateSummaryWithUsage` implementation ran inside actual native Pi `AgentSession.compact()` hooks and native OpenCode SDK 2.4.3 compaction hooks. Captured summary-provider requests, committed host summaries/usage and the next actual scripted-provider request confirm real usage. All providers here were deterministic fixtures; no semantic model-quality assessment.

Two additional candidates were inspected: the actual upstream stateful Jev router example and public Pi agent loop. They are not claimed as extra target-host transplants. The agent loop is used later as an optional component in the new coding composition, not as replacement of OpenCode's loop.

Results:

- 52 canonical original host cases: **44 PASS / 8 FAIL**.
- 16 frozen families: **7 PASS / 8 PARTIAL / 1 FAIL**.
- Primary independent saved-record replay: **64/66**, with two small-history failures retained.
- Small nonempty history: Pi refuses compaction; target manually compacts.
- Previous summary: target passes prior marker as ordinary text, not Pi's explicit update-tag protocol.
- Empty summaries can commit; injected pre-aborted donor signals alone can commit.
- Actual target `sessions.interrupt` prevents commit but does not automatically abort the donor signal.
- Pi default split-turn/file-operation controls pass, but those planner semantics were not transplanted.

Import closure is meaningful cost/trust context: parent fresh resolve probe observed 273 modules/11 packages; scored closure probe observed 252 dynamically loaded files/6 packages with 10 coding-agent files and ~1.8 MB of file bytes. Scopes differ because of preloaded/cache exclusions. Neither loads Pi's root/AgentSession/interactive UI for the deep component import, but filesystem/session projection and Pi AI remain dependencies. Deep path reuse is version-specific coupling, not a dependency-free stable package seam.

Primary records: `transplant-results-01.json`, `transplant-replay-02.json`, `transplant-import-resolution-01.json`, canonical host files indexed by the results record. Supplemental/maintenance replay tables contain copied summaries; do not extend primary independent-regrade wording to them wholesale.

## 5. Native comparator, costs and one update

Both direct-native and common-contract arms use the identical donor, fixtures and host projection. No artificial fork/reimplementation baseline and no Self-Kernel runtime were required for the summary service.

| Surface at scored snapshot | Files | Bytes | Lines |
|---|---:|---:|---:|
| Direct per-component wiring | 1 | 565 | 8 |
| Contract+donor adapter runtime | 2 | 1551 | 36 |
| Extra contract compile conformance | 1 | 736 | 9 |

Shared projection, setup, donor and research harness costs are separated in `reuse-cost-01.json`. LOC is not maintainability. Existing dependencies and one coordinator's knowledge/order asymmetries prohibit causal development-time/lifetime claims; exact active human time and model tokens/credit use are unknown.

The frozen synthetic 2000→1024-character tool-result cap change reached both hosts and both arms, with regressions, v1 rollback and old-consumer isolation. Staged v1 has placement rewrites; v2 additionally changes one cap literal. Neither is mislabeled original unchanged donor. **Consumer adapter edits: zero in both arms.** No contract maintenance reduction was observed.

Corrected descriptive invocation medians: warm20 direct/contract **0.0244585/0.0260415 ms**; cold5 invocation **1.47125/1.487709 ms**. Raw samples are retained. Even-count arithmetic was corrected through append-only derived analysis, not a timing rerun. These are not whole-host latency/significance or practical speed claims.

## 6. Model-free core and three applications

The bare reference-core fresh probe resolves 31 unique module entries and no listed Pi/OpenCode/provider SDK/CLI packages. Node SQLite/general libraries remain. Reference `Kernel.open` requires a state directory and SQLite; no memory-only unchanged core is claimed. Tool kinds are read/write/shell, not a generic model-call API. `executeTool` relies on trusted run creation/policy; it does not authenticate its API caller independently.

Functional application02:

| Application | Actual result |
|---|---|
| Deterministic | core-mediated marker file; replay outcome; no inference |
| Chat | exact PHASE2_CHAT_OK from local Qwen, core-mediated response publication |
| Coding | actual Pi agent loop, one generated candidate written through core, 8/8 strict retained-artifact checks |

Actual local provider requests: **three**, all with exact response model `Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP`. Reported local usage **788 input / 78 output / 866 total tokens**. This is application usage, not coordinator/helper usage. Model adapters call the fixed loopback provider outside core mediation; actual writes use the core public API. No provider-egress claim.

Application01 failed in setup before any model/effect because it tried switching runs after extension activation. Corrected setup uses fresh kernel sessions for the negative control. There was one actual live round; no candidate repair/favorable model rerun. Entry hash and source inputs were unchanged; full compiled-closure-before-dispatch was NOT_RECORDED. Post-hoc fingerprints cannot retroactively attest it. New deterministic controls hash 24 first-party JS files before/after.

The original artifact grader was too weak. The retained candidate is correct: strict regrade verifies its write hash, exact exported TS signature, strict compilation, eight finite numeric results and independent expected values. Numeric-string/wrong-signature controls are rejected. No model was rerun for this fix.

## 7. Ablations, approvals, effects and review corrections

Canonical core records: executor run2 has 28 pass/one unsupported boundary; durable gate run2 15 pass; comparator run2 22 pass/two unsupported; ablations run2 16 recorded pass; original import probe four pass. **Use `core-review-adjudication-01.json` over the strongest old labels.** Malformed assertion strings invalidate earlier core01/core02 run1 PASS rollups as extra replications.

- A/B/C are scoped direct-composition substitutions, not removal of reference internals.
- D removes cancellation and replay jointly; exclude from isolated count. Two distinct overwritten marker filenames do not independently count duplicate effects. FULL_FLAGS without ledgerPath is not a valid intact durable replay control.
- C's old admission predicate did not test deny/no-effect parity.
- Comparator approval is only an action-ID Set; inputDigest is checked for nonemptiness. It is not snapshot/attempt/principal/expiry/revocation authority. Mark that comparison PARTIAL/different fixture and freshness/rebinding NOT_RUN.
- Old fixed-filename/no-reopen-executor controls do not independently prove non-reexecution. Clean same-process reopen is not process-crash recovery.

New `strong-oracle-01.json` uses append-only actual effects and the same working reference executor before/after clean reopen. Observer present/absent variants each finish with two executor calls/two ledger entries; deny/cancel/replay/reopen-replay add no append; a fresh post-reopen action proves sensitivity. Optional observation sink callbacks are ten versus zero, **not** durable kernel event-log counts. Ledger values match and all 24 first-party JS hashes are unchanged. No arbitrary external exactly-once claim.

A separate non-implementer model context reviewed source/records, identified these limits, and verified the dispositions. Final review reported no blocker to **narrowed** H1 PARTIAL, H2 FAIL and H3–H5 PARTIAL conclusions. This is not external certification. Details: `ADVERSARIAL_REVIEW.md` and the append-only runtime adjudication.

## 8. Privacy, failed records and publication integrity

Nine original core records leaked local metadata paths/raw entry URLs. Byte-identical originals were retained in an owned private temporary archive; public copies redact only declared metadata/URL locations. Raw/public SHA-256 lineage and deep equality of all scientific observations/assertions/summaries/counts are in `core-sanitization-01.json`. Failed/partial statuses remain unchanged. Do not publish the private originals.

Recorder now sanitizes recursively and writes exclusively. Cleanup rejects unowned prefixes and avoids symlink targets; privacy regression passes. A committed new import runner supplies full relocated module graph/summary. Old core05 remains an aggregate with incomplete original launcher/log retention, not retroactively made fully replayable.

Global Phase 2 no-emit compilation passes after type-only staged declarations/literal narrowing. Historical source snapshots remain available; old record hashes were not edited to match new code. Placement-staged donor JS whitespace is intentionally preserved, not formatted away.

The final publication gate validates data/hash/privacy/type/reproduction structure. It does **not** turn the two replay failures or partial/failed hypotheses into a green conformance suite. Original baseline hosted CI is green at its own published revision. At the scientific collection cutoff no Phase 2 branch CI had run; any CI triggered by the later authorized push is a separate publication check, with current status available in repository Actions. It does not replace the scoped local Phase 2 evidence.

## 9. Resources, permissions and stops

Environment: Darwin arm64, Node 26.10.0, Apple M5 Max 18 CPU cores/128 GiB RAM. Existing Docker/Colima was inventoried, not reconfigured or used for another campaign. Installed CLI 2.0.31 differs from locked SDK/plugin 2.4.3.

The corrected autonomous prompt superseded the earlier PLAN_ONLY file. Missing earlier briefs were optional provenance, not blockers. Official web access remained denied; available local git/package/lock/docs artifacts were used, and unverified systems stayed unverified. No bypass or request to expand access.

Operator clarified existing GitHub Copilot subscription/available credits and explicitly authorized proceeding with GHC. Two GHC-backed worker/review contexts and one explicitly requested local Qwen helper context were used, plus the operator-selected coordinator. Actual effective worker models/tokens/credit amounts were not exposed; unknown is not zero. Catalog USD prices are not invoices. Test-process zero hosted inference is separate from model-assisted construction/review.

During experimental collection, no new subscription/provider purchase, billing change, paid-overage enablement, remote access, public push, network/firewall/production modification or private-artifact transfer occurred. The later operator request authorized publishing the sanitized Phase 2 branches only; historical records' no-push fields retain their original collection-time meaning. No B6/full original suite/broad platform matrix was repeated. The one targeted Darwin regression run had 114 passes/one Linux-only skip/no failures. Execution finished well inside the six-hour maximum planning boundary; final manifest records the file-creation-to-finalization wall interval, not active developer time.

Installed compaction stopped after two bounded attempts: parser defect, then HTTP400; no installed receipt claimed, no hook-absence conclusion. P1 loop/routing expansions, P2 quality, remote cleanup and external runtime campaigns remained deferred/not run. The operator's subsequent publication authorization does not authorize a main-branch merge, additional experiments, or paper/deck submission.

## 10. Artifacts and safe reproduction

Research root contains all eleven required outputs plus accounting and adversarial-review notes. Runtime source is under `experiments/phase2`; primary records under `evidence/phase2/2026-12-03`. Record filenames/source snapshots are versioned, and raw failed attempts are not pooled with corrected results.

Use the existing checked-out dependency trees read-only. In a separate fresh disposable checkout, dependency/build prerequisites follow the pinned root/SDK lockfiles; do not install into the worktree's symlinked node_modules.

Safe offline commands from runtime worktree:

```sh
node node_modules/typescript/bin/tsc -p experiments/phase2/tsconfig.json
TSX_DISABLE_CACHE=1 node --import tsx experiments/phase2/replay.ts
```

Saved-record semantic replay, choosing a new suffix, does not call a model/host but writes a new derived record:

```sh
TSX_DISABLE_CACHE=1 node --import tsx experiments/phase2/transplant/replay.ts 04
```

The publication verifier also creates a new named validation record; choose a fresh name. Do not rerun fixed-name append-only collectors, sanitizer or synthetic staging over their existing outputs. Do not rerun live application/host/maintenance trials just to view the presentation. Historical installed attempt sources reconstruct via `installed/retained-source.ts` without execution.

## 11. Receiving-agent actions

1. Use results/claims/adjudication, not raw PASS field names, to finish the conference-builder narrative or paper evidence analysis.
2. Keep the talk educational: identify a capability, inspect native seams first, pin reused code, test actual failure/effects, choose the least invasive route. Invite architects to expose lifecycle/cancellation/version/authority contracts without mandating one runtime.
3. If future experiments are scoped, repair installed API request shape with a new protocol, expose a stable compaction package seam, test required cancellation propagation/nonempty summary rules, and build a genuinely snapshot-bound comparator only if that profile matters.
4. Fingerprint full consumed runtime closure before future scored dispatch; do not attempt to reconstruct that past fact from a later hash.
5. Verify DeepSeek/Cordis and workflow/component-runtime related work before novelty/standards or comparative absence claims.
6. Preserve all old evidence and private/raw redaction lineage. Never weaken baseline validators to relabel changed source as current.

No general interoperability, mathematical minimum, coding-quality advantage, lower lifetime cost, production security or standards status is supported. A documented blocker completes only its investigative arm; it never passes the hypothesis.

## Finalization note

Final runtime/evidence commit: **`6b59b835f36288a84dbfbfcf561312fd6537d6d8`**. Code payload remains `6e45d9ade93860d62dbfdc30cf8ec8e3fa490954`; subsequent runtime commit adds only the final validation/inventory records.

- `artifact-manifest-01.json` SHA-256: `25561a40e43a54e4dea3aa8d4f609be7d7868f8c3099732ce4da279822a06044`.
- `publication-validation-01.json` SHA-256: `e585279215ffe74e462543f09158a9523c5c2484e140a45e82b788f1b3c0b7a5`.
- Final experiment source: **73 files**, digest `9443270affc187aac23d5dedb10222f3da6ebd4618cfb387ff227234443877f5`.
- Inventory: **64 record hashes** plus the manifest itself (**65 JSON files**). The inventory excludes its own bytes to avoid self-reference. Inventoried records total 29,045,497 bytes before adding the manifest.
- Publication integrity: **15 checks passed, zero failed**; this does not change scientific H1–H5 statuses.
- Protocol-file creation `2026-12-03T14:22:51.784Z` to manifest finalization `2026-12-03T15:36:12.199Z` is about 73 minutes, not active developer time or total preceding read-only preflight time.
- Original hosted CI remains `46953768677` on the published baseline; later branch CI and push status must be distinguished from the experiment collection cutoff.

Two privacy/import records reference recorder hash `744cdde1f17e4c6cdb6ee59c09e1001e2a23e5ec7f0cec706e6e364a4900add6`, before a provenance-comment correction. Exact historical reconstruction is documented in `ADVERSARIAL_REVIEW.md`; do not relabel it as current source. Source code changes after scoring are otherwise pinned above and in the final manifest.

The final research tip is recorded by `git log -1`, the GitHub Phase 2 branch and the delivery message; this file is part of that commit and cannot contain its own self-referential commit hash. Both experimental branches are recoverable locally and on the authorized GitHub remotes. The next agent should read this handover and the claim/adjudication records, not repeat the experiments by default.

## Architect upload and supporting links

Upload **`PHASE2_HANDOVER.md`** first: it contains the conclusions, failures, scope, provenance, resource notes and reproduction instructions without requiring GitHub access. If more attachments are useful, add `PHASE2_EXPERIMENT_RESULTS.md` and `REUSE_COST_COMPARISON.md`. The architect does not need the private raw archive; do not upload it.

- [Research/results branch](https://github.com/dragoshont/self-kernel-research/tree/phase2/2026-12-03-research)
- [Pinned runtime/source](https://github.com/dragoshont/self-kernel/tree/6b59b835f36288a84dbfbfcf561312fd6537d6d8/experiments/phase2)
- [Pinned sanitized evidence](https://github.com/dragoshont/self-kernel/tree/6b59b835f36288a84dbfbfcf561312fd6537d6d8/evidence/phase2/2026-12-03)
- [Artifact inventory](https://github.com/dragoshont/self-kernel/blob/6b59b835f36288a84dbfbfcf561312fd6537d6d8/evidence/phase2/2026-12-03/artifact-manifest-01.json)

Suggested receiving instruction: “Evaluate the Phase 2 findings and what they justify architecturally. Preserve H1 PARTIAL, H2 FAIL for the tested case, and H3–H5 PARTIAL; do not interpret artifact-integrity success as every hypothesis passing. Recommend the next useful scope rather than repeating completed experiments or assuming a new kernel must win.”
