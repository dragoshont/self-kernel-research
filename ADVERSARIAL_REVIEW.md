# Phase 2 independent-context adversarial review

Date: 2026-12-03. A separate non-implementer general-agent context reviewed source and saved records through the operator's GitHub Copilot subscription-backed environment. It made no edits, launched no agents, and ran no model/host/maintenance scored fixtures. Exact effective model readback and tokens/credit use were not exposed. This is project-level model review, not independent human/organizational validation or external certification.

## First-pass findings and dispositions

| Severity / finding | Consequence | Disposition |
|---|---|---|
| High: core04 D removes cancellation and replay jointly; replay control lacks ledgerPath; fixed filenames do not count duplicate effects | One-at-a-time and duplicate-effect claims exceeded the oracle | Preserve raw data; exclude D from isolated count; narrow A/B replay and C admission statements; future source labels corrected; new actual reference append-ledger/working-executor control recorded separately |
| High: comparator approval Set is keyed only by action ID | No input digest/attempt/principal/expiry/revocation freshness parity with reference review | Current-approval row adjudicated PARTIAL/different fixture; future metadata/header corrected; snapshot freshness/rebinding NOT_RUN |
| Medium: baseline literal described as recomputed; application hashes only re-export entry | Provenance weaker than description | Parent canonical rehash is explicit; future runner wording corrected; original live closure-before-dispatch remains NOT_RECORDED, H3 PARTIAL; later full first-party hashes are not retroactive |
| Medium: replay/reopen oracles use overwriting markers and no reopen executor | Cannot independently establish executor non-reentry or crash recovery | Old labels narrowed; strong-oracle follow-up uses append-only ledger and same working executor before/after clean reopen. No crash/arbitrary exactly-once claim |
| Medium: initial coding grader uses transpilation/coercion, no exact signature | Numeric strings could pass | New exact AST signature + strict TS program + finite-number/length/value checks; retained candidate/write hash regraded 8/8; negative counterexamples rejected; no model rerun |
| Medium: original core05 lacks committed launcher/raw resolver log | Aggregate graph observation not fully replayable | Original limited honestly; committed run-import-probe and fresh portable full graph added |
| Low: warm20 median selects upper middle | Descriptive statistic incorrect | Correct averaging from retained samples; append-only derived record; future function fixed, no timing rerun |
| Scope: earlier assertion strings and copied summary tables | Old PASS rollups/"independent replay" wording too broad | core01/core02 run1 recorder-invalid/incomplete; primary replay separated from copied supplemental/maintenance tables |

An independent parent publication scan also found personal directory metadata in nine core records. Private byte-identical originals were retained outside the public worktree; public redaction copies have raw/public SHA-256 lineage and exact scientific-value equality checks. The writer/raw child URLs and symlink cleanup were corrected, with a privacy-only regression. No scientific failed outcome was normalized into a pass.

## What the reviewer substantiated

- Scored transplant source snapshot, selected record hashes, frozen manifest, replay inputs, and 252 donor-closure file hashes verify.
- Original donor hashes remain unchanged; staged v1/v2 reproduce the declared placement/single-cap change.
- Actual native Pi and OpenCode **SDK** component use is observed; installed CLI remains blocked, not disproved.
- Primary saved-record analysis reproduces 64/66, 52 canonical host cases 44/8, and family disposition 7/8/1.
- Direct/contract equivalent scoped behavior, equal zero consumer edits, and added contract surface support H2's negative result.
- Application02 actually records three local requests/exact response-model IDs, one coding write, the expected chat response, and a conventional numeric candidate passing eight vectors.
- Core rollup arithmetic is correct subject to the narrowed claims; no baseline source drift was found.

## New follow-up artifacts

- `core-review-adjudication-01.json`: authoritative append-only claim disposition, invalid assertion detection, explicit H3/H4/H5 partial status.
- `artifact-regrade-and-statistics-01.json`: strict retained candidate regrade/counterexamples and corrected sample medians.
- `strong-oracle-01.json`: two actual reference observer variants, append-only effect oracle, live executor after clean reopen, 24 before/after first-party JS hashes.
- `core-import-after-redaction-01.json`: committed scrubbed child probe with full portable module list.
- `core-sanitization-01.json`, `privacy-regression-01.json`: private-original/public-copy lineage and failed-status preservation.

Historical source checkpoints retain the pre-correction code: `b92793e` transplant, `f4af536` core, `0ffecef` functional applications. The final experimental source digest covers subsequent corrections separately. All scientific limitations remain visible; a successful artifact-integrity gate does not change H1–H5 outcomes.

## Final review rule

Accept only the bounded claims in `CLAIM_TO_EVIDENCE.md`, never the strongest interpretation of old record labels. Remaining limitations are evidence limits, not concealed passes: narrow summary reuse, no full planner parity, no installed-CLI result, no contract economic advantage, unrecorded original live compiled-closure attestation, missing caller authentication, narrower action-ID comparator, no process-crash ablation, unavailable external runtime comparisons, no production security/standards claim.

## Final follow-up verification

The separate reviewer reported **no unresolved blocker to the narrowed conclusions**: H1 PARTIAL, H2 FAIL, H3–H5 PARTIAL. It verified all nine private/public redaction hashes and scientific deep equality, the stronger executor/24-file fingerprint controls, preserved model/timing/transplant evidence, strict regrade/counterexamples, corrected source scope and the reproducible 31-entry import graph. It performed no new scored host/model trials.

One wording correction was applied: ten versus zero refers to deliveries to the optional observation sink, not the kernel's durable event log, which still records events when the sink is omitted. Final handover/source-manifest publication gates remain separate from this model review.

## Exact historical recorder linkage

`privacy-regression-01.json` and `core-import-after-redaction-01.json` name harness hash `744cdde1f17e4c6cdb6ee59c09e1001e2a23e5ec7f0cec706e6e364a4900add6`. The only subsequent difference in that file is a corrected baseline-provenance comment. This read-only reconstruction, run in the runtime worktree, reproduces the older bytes/hash without executing or overwriting them:

```js
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const historical = readFileSync('experiments/phase2/core/lib/harness.ts', 'utf8')
  .replace('/** Pinned baseline digest; parent audit rehashes it, these runners do not. */',
           '/** Baseline canonical digest reproduced in-run from the frozen protocol value. */');
console.log(createHash('sha256').update(historical).digest('hex'));
```

This is historical source reconstruction only, not endorsement of the old comment. Parent canonical rehash, not those old core runners, verified baseline source identity.
