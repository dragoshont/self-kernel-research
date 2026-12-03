# Phase 2 experimental results

Date: 2026-12-03. Execution assignment: Revision 2 autonomous brief. These artifacts were collected/committed locally; the operator subsequently authorized publishing the sanitized [runtime branch](https://github.com/dragoshont/self-kernel/tree/phase2/2026-12-03-runtime) and [research branch](https://github.com/dragoshont/self-kernel-research/tree/phase2/2026-12-03-research). No main-branch merge or paper/deck submission is included. The published original assignment remains unchanged at implementation `4f2e40a` and research `2e10a5c`.

## Decision memo

**For the tested summary-generation capability, native hooks and direct shared implementation reuse suffice; no incremental contract/kernel advantage was demonstrated.** Useful source reuse coexists with meaningful host semantic differences. The reference core is model-free by observed import closure and serves useful deterministic work, but its API, mandatory SQLite, trust assumptions and available evidence do not establish an absolute or fully generic minimum substrate.

Do not advertise all hypotheses as passed. The investigative package contains actual positive observations, failures, partial equivalence, blocked installed integration and unexecuted external comparisons.

## Hypothesis outcomes

| ID | Outcome | Evidence-supported conclusion |
|---|---|---|
| H1 foreign component | PARTIAL | Unchanged Pi summary logic is used by actual Pi/OpenCode SDK hooks; full compactor/session-tree/lifecycle parity and installed-CLI result are not established. |
| H2 incremental reuse economics | FAIL for this criterion/case | Contract adds source surface and saves zero consumer edits in the synthetic update. No general/lifetime conclusion. |
| H3 model-independent same core | PARTIAL | Bare core has no observed model/agent/CLI dependencies; deterministic, real local chat and real coding compositions work. Original live record fingerprints only the entry barrel, not the complete compiled closure before dispatch; model calls are external optional adapters. |
| H4 profile-specific minimum | PARTIAL | Scoped direct-composition substitutions plus an actual reference observation-removal control are useful; joint/weak controls and untested responsibilities prevent a minimum-reference-kernel claim. |
| H5 no-new-kernel substrate | PARTIAL overall; scoped native route supported | Actual native direct summary use needs no Self-Kernel. Toy governed comparator is narrower than snapshot-bound review; other external runtimes remain unverified/not run. |

## New versus reused evidence

- Reused after audit: A3/A4/A5/B/B3/B4/B5/B6/C, independent publisher, final platform records. No B6, remote-host or broad OS campaign repeated.
- New: source/record arithmetic audit, fresh import graphs, actual donor/target SDK fixtures, direct/contract comparison, synthetic source update/rollback, descriptive invocation samples, deterministic reference/comparator/ablations, three local application requests, stricter artifact regrade, stronger executor oracle, privacy/typecheck/review corrections.
- The targeted Darwin baseline regression run passed **114**, failed **0**, skipped **1** Linux-only test. This is not a new multi-platform result.

## Main quantitative observations

### Foreign summary component

- 52 canonical original host cases: **44 PASS / 8 FAIL**.
- Frozen 16-family disposition: **7 PASS / 8 PARTIAL / 1 FAIL**.
- Parent offline primary replay: **64/66** assertions; two small-history parity failures retained.
- A separate default Pi control covers split-turn/file tracking; its success is not transplanted capability.
- Actual target interrupt prevents commit in both arms, but automatic donor signal propagation is absent in the tested hook.
- Empty text can commit. Prior-summary update protocol, unknown roles, thresholds and planner behavior differ or were not transferred.

These are nested fixture/assertion counts, not independent samples for reliability/statistical superiority. Copied supplemental/maintenance replay tables must not be called a full independent raw regrade.

### Reuse and maintenance

At scored snapshot `b92793e`: direct wiring 1 file/565 bytes/8 lines; contract+adapter 2 files/1551 bytes/36 lines, plus compile conformance 736 bytes/9 lines. Shared projection/setup/research costs are separated. One frozen synthetic cap change (2000 to 1024 characters) propagates to both hosts/arms with **zero consumer adapter edits in either arm**; rollback and old-consumer isolation checked.

Corrected warm invocation medians: direct **0.0244585 ms**, contract **0.0260415 ms** (n=20 each). Cold invocation medians: **1.47125/1.487709 ms** (n=5 each). These are deterministic summary-invocation observations, not whole-host latency or significance. The original upper-middle median arithmetic is retained and corrected through derived analysis, no timing rerun.

### Same-core applications

`same-core-applications-02.json`: all three functional applications PASS. Local route response ID matched `Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP` in all three actual requests. Chat returned PHASE2_CHAT_OK and published through the core. Actual Pi agent loop used two model calls, wrote one candidate through core `write`, and the retained candidate passes **8/8** strict regraded vectors.

Reported local usage: **788 input / 78 output / 866 total** tokens; not total implementation/helper usage. There was one actual live composition round, with no repair/reroll. Initial application01 failed in setup before inference and remains retained.

Original before/after entry hash: `b49c9772510a7e06e8a3e2ec5955ffdb39da479ccbb4283c33feab6a2b8eb9d0`. First-party compiled closure was not hashed before that original live dispatch; newer post-hoc/current and deterministic controls hash 24 first-party JS files. Do not retroattest the live run.

### Core/comparator and corrected effect oracle

Canonical record rollups, before claim adjudication:

| Record | Recorded rollup | Review interpretation |
|---|---|---|
| core01 executor run2 | 28 pass, 1 not supported; PARTIAL | trusted run-principal policy, not facade caller authentication |
| core02 gate run2 | 15 pass | scripted verifier/state boundary, not a new crypto/network test |
| core03 comparator run2 | 22 pass, 2 not supported; PARTIAL | action-ID approval is a different/partial fixture; C2 snapshot freshness not established |
| core04 ablations run2 | 16 pass | raw checks retained; D joint and duplicate oracle weak; C deny-equivalence claim narrowed |
| core05 original import | 4 pass | original aggregate launcher/log reproduction incomplete; new committed probe supplies portable full graph |

Malformed assertion entries make the earlier core01/core02 run1 PASS rollups recorder-invalid/incomplete, not extra passing replications. Other original failed runs remain failed.

New `strong-oracle-01.json` uses append-only effects and the same working executor before/after clean reopen. Observer present/absent variants each finish with exactly two ledger entries and two executor calls; deny/cancel/replay/reopen-replay add no append. The fresh post-reopen action demonstrates executor sensitivity. This is clean reopen, not crash injection or arbitrary external exactly-once.

## Blocked and not-run work

- Installed OpenCode compaction: stopped at two attempts; first void-response parse defect, then HTTP400 at manual API invocation despite active plugin/two scripted turns. No installed donor receipt; not proof a hook is absent.
- A5 unauthorized installed path: not rerun or retroactively passed. Controller faults are not host fault injection.
- Current DeepSeek/Cordis, Temporal/Dapr and component-runtime source/docs verification: inaccessible local source plus denied public fetch. Positive prior-art candidates, not disproved systems.
- Full upstream loop replacement, expanded routing/privacy/budget profile, new quality campaign, extra OS/remote/direct-LAN work and paper/deck publication: NOT_RUN/deferred per priority and authorization.

## Review, corrections and evidence integrity

A separate non-implementer GitHub Copilot-backed model context audited source and retained records. High findings on joint ablation/approval equivalence were addressed by explicit claim narrowing, not rewriting raw outcomes. Recorder privacy, global harness typing, strict numeric/signature grading and median arithmetic were corrected; the retained coding artifact was regraded without a model call. New executor/observer controls use stronger independent effects. Original source checkpoints and private-raw/public-redaction lineage are retained.

Primary adjudication: `core-review-adjudication-01.json`. It is authoritative over overbroad old field names/rollups. Additional files include `artifact-regrade-and-statistics-01.json`, `privacy-regression-01.json`, `core-import-after-redaction-01.json`, and `strong-oracle-01.json`.

No source/record mismatch is silently converted to a pass. Original declared baseline digests are distinguished from parent recomputation, historical scoped source snapshots from final experimental tree digest, and dependency resolution from complete runtime authority/confinement.

## Resource and scope notes

Existing GitHub Copilot subscription/credits were explicitly authorized. No new provider purchase, subscription or paid-overage enablement occurred. Actual coordination/worker tokens/credits were not exposed; unknown is not zero. Scored compaction streams were deterministic; only the application runner made the three local model requests. Worker model-assisted implementation is separate from application runtime independence.

Final local commit/digest references and reproduction commands are in `PHASE2_HANDOVER.md`. Publication safety/typecheck/replay consistency gates can pass while scientific hypotheses remain PARTIAL/FAIL; do not describe the whole Phase 2 conformance suite as green.
