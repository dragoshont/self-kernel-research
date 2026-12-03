# Foreign component transplant — actual reuse with semantic limits

## Decision

**H1: PARTIAL.** The unchanged Pi 1.7.0 summary-generation implementation was invoked through actual native Pi and OpenCode SDK compaction hooks. The output was committed to native session state and consumed by the next actual scripted-provider request. This is a meaningful non-policy component reuse result, not a complete Pi compactor/session-tree transplant, installed-CLI success, or universal interoperability.

## Donor, target and source identity

- Donor package: `@earendil-works/pi-coding-agent` 1.7.0; repository declared in installed metadata: `https://github.com/earendil-works/pi`; declared MIT. Lockfile integrity and the retained Earendil MIT notice are recorded locally; current upstream release/docs could not be web-verified.
- Original `dist/core/compaction/compaction.js`: SHA-256 `8a2fe48e5d783b1e3f679cf625d1b691db3a17f7c3df3bbd537888b07df08feb`.
- Original `dist/core/compaction/utils.js`: SHA-256 `68409c9ac824176e86be7a3a922dbc77dae77da8b612039c235eac7de6c6931d`.
- Target actually exercised: locked native OpenCode SDK/plugin 2.4.3. Installed CLI 2.0.31 is a separate, blocked arm.
- Primary implementation reuse imports existing donor bytes unchanged. The deep file path is an internal/version-specific dependency even though several compaction functions are public root exports. It avoids loading the entire donor host into the target, but does not create a stable package subpath guarantee.
- The scored transplant snapshot is retained in runtime commit `b92793e`; its scoped source digest is `1e0dc76d2cd8e673b0e7e8fe9869a4f2bb8b1779e19f8c336b73abda2708b5ea`. Subsequent type-only/statistics corrections have separate source provenance; old record hashes are not edited.

Two additional candidates were inspected: the upstream stateful `jev-router.ts` example and public `pi-agent-core` loop. They are not falsely counted as additional successful transplants. No donor/target fork, whole-donor service bridge, extra model inference, package installation, or baseline source change was used for scored compaction tests.

## Actual execution boundary

```mermaid
flowchart LR
  Pi[Pi 1.7 AgentSession.compact] --> PH[Native Pi hook]
  OC[OpenCode SDK 2.4.3 manual compaction] --> OH[Native compaction hook]
  PH --> Direct[Direct donor invocation]
  PH --> Contract[Optional typed SummaryService adapter]
  OH --> Direct
  OH --> Contract
  Direct --> Donor[Unchanged Pi summary generator]
  Contract --> Donor
  Donor --> Scripted[Instrumented scripted summary stream]
  Scripted --> Commit[Native host compaction commit]
  Commit --> Next[Next actual provider request]
```

These arrows are observed in saved fixture requests/state. The full Pi default compactor's cut-point/file-tracking control is separate; its success does not turn the summary-only arrows into full planner reuse. All `.invalid` provider URLs were intercepted in-process. No live model or semantic summary-quality evaluation occurred.

## Frozen family outcomes

Primary record: runtime `evidence/phase2/2026-12-03/transplant-results-01.json`.

| Family | Status | Important observation |
|---|---|---|
| Empty/short history | FAIL | Small nonempty Pi history refuses compaction; target manually compacts. Both target-arm parity failures retained. |
| Ordinary multi-turn | PASS | Donor input, committed marker/usage and next actual request verified in both arms. |
| Exact threshold | PARTIAL | Pi pure boundary tested; target threshold/cut policy not replaced. |
| Interleaved tool/result | PASS | Actual harmless tool loop and donor serialized representation observed. |
| Long tool output | PASS | Original 2000-character and synthetic 1024-character behavior checked. |
| Split turn | PARTIAL | Pi default control merges summaries; that planner behavior was not transplanted. |
| Prior summary | PARTIAL | Target carries previous marker as ordinary text, not Pi's update-tag protocol. |
| Repeated compaction | PASS | Subsequent actual compaction and next request checked; immediate-no-op parity not claimed. |
| Read/modified tracking | PARTIAL | Native default Pi control passes; summary-only target does not transfer it. |
| Unknown/custom message | PARTIAL | Known native custom control; no equivalent arbitrary target-role injection claimed. |
| Provider error | PASS | Failed summary yields no completed compaction, no fallback. |
| Truncated summary | PASS | Length-stop rejected, no completed compaction. |
| Malformed summary | PARTIAL | Tool-call response rejected; empty text still commits in both hosts. |
| Cancel before | PARTIAL | Native host cancel hook works; injected pre-aborted donor signal alone can commit. |
| Cancel during | PARTIAL | Actual target interrupt prevents commit, but does not propagate a donor AbortSignal automatically. |
| Required service unavailable | PASS | Missing required scripted summary service rejects; no fallback. |

Totals: **7 PASS / 8 PARTIAL / 1 FAIL**. Canonical original host cases: **44 PASS / 8 FAIL out of 52**. These are fixture counts, not statistical replication.

The saved-record primary replay reproduces **64/66** assertions; the two failed assertions are retained small-history mismatches. Supplemental/maintenance summary tables are not a complete independent regrade merely because replay prints them. See review adjudication for this wording limit.

## Dependency closure and authority

Two probes have different scopes, not conflicting results:

- Parent fresh resolve probe: 273 modules/11 packages, zero trapped fetch calls, no Pi AgentSession/interactive UI imported.
- Scored donor-closure probe: 252 dynamically observed files/6 packages, including ten coding-agent files; 1,785,407 disk bytes. Preloaded helpers/builtins and future paths are excluded and disclosed.

The compaction entry reaches Pi session projection, filesystem utilities and Pi AI; it is not dependency-free. The summary service does not mediate arbitrary tools/process/network/API callers and establishes no hostile-code confinement or generic C1/C3 authorization guarantee.

## Installed-CLI arm

`installed-compaction-01.json` retains a void-response JSON parser defect. Corrected `installed-compaction-02.json` observed active plugin/two scripted provider turns but received HTTP400 at the manual compaction API call. No donor hook receipt was claimed. The two-attempt cap was honored. This is an investigated recorder/API-shape blocker, not proof the CLI lacks compaction. Exact historical runner versions are reconstructible by the retained-source helper.

## What this teaches

A supported summary hook can reuse substantive upstream logic without replacing a harness. But session state ownership, cut points, prior-summary protocol, cancellation propagation, dependency placement and package exports still matter. The adapter's available authority is part of the behavioral contract; a matching type alone is not compatibility.
