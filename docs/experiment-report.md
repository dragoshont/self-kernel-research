# Self-kernel experiment: analyst handoff

**Date:** 2026-11-29, refreshed 2026-12-02 (current source implementation `c514ae2`)
**Decision:** Accept the bounded prototype and the first matched workflow round on supported arms. The reviewed installed host still lacks an identified native review-progression boundary. Direct LAN is outside this assignment.
**Scope:** Original charter [§8: mandatory-review scenario][charter-8], [§9: conformance][charter-9], and [§12: implementation assignment][charter-12].

## Executive summary

The TypeScript/Node prototype enforced the mandatory review gate on the recorded Darwin, native Linux, and Linux-container profiles. Across two physical machines, the Mac worker reached a protected milestone and stayed blocked when the native Linux reviewer stopped with no result. The worker timed out without advancing. After both processes restarted, it resumed the original task, snapshot and attempt, accepted the assigned reviewer's signed result, and advanced exactly once. This run used mutual TLS over SSH-forwarded loopback.

The native Pi experiment also passed for one pinned, non-interactive extension: Pi 1.7.0 and the kernel adapter loaded identical upstream source, returned matching denial reasons, and called their instrumented executors only for the allowed case. In the current reference run all 293 tests passed on native Linux and in the container with zero skips; Darwin passed 291 with two Linux-only checks skipped. The GitHub workflow passed on both hosted runners.

The outstanding failure was **direct TCP to the new Linux test listener**. The [retained probe][direct-lan] records a timeout. Operator-run follow-up diagnostics (not retained as machine records) reported that the listener worked locally on Linux and that connection requests from both Mac interfaces reached Linux, but no handshake reply came back. UFW was reported active with default-deny inbound; those observations point to the Linux ingress policy, though no individual drop rule was attributed. The existing SSH workaround remains verified. No firewall, routing, Kubernetes, or Flux changes were made. Direct-LAN ingress repair is explicitly out of scope for this phase; the SSH transport profile stays the supported route.

## 1. Revisions and environment

| Item | Recorded value |
|---|---|
| Implementation | [self-kernel at `c514ae2`][implementation]; evidence-only commits `d97038a` and `2ede4b6` retain the fresh independent-host and B6 records without changing source |
| Research records | [self-kernel-research at `main`][research] |
| Current evidence source digest | `8568929193fc6dc1dcbe960670cff1b7025da21859f0ffc7aa7f7be1d84fc374` (2026-12-02) |
| Superseded reference digests | `96aa6d5d8bb9a6dac20a3ec4e53da9307e723ff80c4f222b1ae5da343f4c804b` (2026-12-01 B6/platform line); `76085a7…` (Phase 3); `ce4249f…`, `dfa1a147…`, `385c09b7…`, `939f0fa4…`, `e7f87119…` and `cad80272…` (earlier refreshes); `d70f4dae…` (2026-11-29 paired run) |
| Digest scope | Canonical relative paths and raw bytes of package metadata, lockfile, TypeScript/Vitest configuration, `packages/`, and `scripts/` |
| Darwin | arm64, Darwin kernel 27.2.0, Node 26.10.0 |
| Native Linux | Ubuntu 24.04.5, x86-64, Linux 6.8.0-149-generic, Node 22.23.1 |
| Container | Docker 29.5.2 (Colima, Apple Silicon), arm64, Alpine/Node 26.10.0; the earlier [x86-64 record][container-x64] under Docker 29.1.3 is retained |
| Native Pi | `@earendil-works/pi-coding-agent` and `@earendil-works/pi-ai` 1.7.0; upstream extension and MIT license pinned, described in [provenance][provenance] |

The current digest matches across the Darwin, native Linux, and container records, and the [paired comparison][comparison] reports no failures. The historical 2026-11-29 restart runs are retained under their own runtime digests and have not been re-run; Experiment B3 is a separate two-machine effect experiment at the current digest.

## 2. What was exercised

| Profile | Test outcome | End-to-end scenario |
|---|---|---|
| [Darwin][darwin] | 293 tests: 291 passed, 0 failed, 2 Linux-only checks skipped (73 suites) | Single-host, two logical kernels over loopback mTLS; approval, one advance, and zero tool effects after veto |
| [Native Linux][linux] | 293 passed, 0 failed, 0 skipped (73 suites) | Same protected trace; additionally, local work advances independently while a remote review with overlapping run and milestone IDs is pending |
| [Linux container][container] | 293 passed, 0 failed, 0 skipped (73 suites) | Same protected trace in Docker/Alpine recorded as the unprivileged image user; separate result from the native Linux run |
| [Physical Mac–Linux][physical] | Scenario passed through SSH | Native processes on separate machines; pending reviewer stop, worker timeout, restart, approval, and negative cases (historical source digest `d70f4dae…`) |
| [Prior GitHub CI][ci] | Success on hosted macOS and Ubuntu at `88d8b8e` | Superseded publication; the current source was re-recorded separately |

The three local profiles share this protected event order: `milestone.proposed → review.dispatched → review.received → milestone.advanced → tool.denied`. Task identifiers, certificate fingerprints, timings and ports are allowed to differ. The [paired comparison][comparison] verifies source identity, ordered traces, and the C09-01 and C09-14 conformance assertions (C09-14 is Linux-only).

### Physical restart and gate behavior

Recorded 2026-11-29 at source digest `d70f4daed88b1644677be67102ebb859375fd2b9feb4f929eea3efb827a801a8`, retained as historical; not re-run at the current digest.

- Run `physical-current-restart`, milestone `review`, attempt `1`.
- Task `task_d78be4b2-ccce-4fd0-acc1-de5ac28af032`; successful signed review `rev_e1ad9c1b-524e-4e7c-8f2e-096605e00286`.
- Snapshot SHA-256 `2c994682f3179d31daeac57afdecd0c39be1955b18a869dbee3b8f31ac8459ed`.
- The worker paired a certificate for `reviewer-1`. The ES256 result bound the assigned reviewer, task, run, milestone, snapshot digest, attempt, and required evidence. The worker counted one approval, satisfying the one-review requirement.

| UTC on 2026-11-29 | Recorded observation |
|---|---|
| 20:17:57.359 | Reviewer `reviewing` with no result. Worker `blocked`; milestone `awaiting_review`; zero advances and effects. |
| 20:17:57.966 | Reviewer stopped. The durable task still had the same ID, digest, attempt, state and no result. |
| 20:18:16.927 | Worker returned `E_TIMEOUT` while still blocked. Zero advances and effects. |
| 20:18:18.108 | Reviewer restart recorded (`restart.restartedAt`). |
| 20:18:18.166 | Original task completed. The worker's durable advance count was one. The tool veto recorded zero `tool.effect` events. |

This establishes recovery from an observed pending stop and worker timeout for one SQLite-backed workflow. It does not establish distributed exactly-once execution or general behavior under simultaneous crashes, clock skew, or network partitions. The worker timeout under a reviewer outage is fail-closed by design; the taxonomy treats it as an expected denial, not a defect.

### Expected denials

| Probe | Observed result | Interpretation |
|---|---|---|
| Reviewer stopped before producing a result | `E_TIMEOUT`; milestone remained blocked | Expected fail-closed behavior; no retry should bypass policy |
| Required `test-trace` evidence missing | Reviewer signed `reject`; milestone recorded `rejected`, with zero advances and effects | Expected policy outcome |
| Duplicate signed approval | `E_DUPLICATE` | Replay was rejected |
| Approval signed under an unrelated key | `E_INVALID_RESULT` | The signing key did not match the pairing |
| Validly signed result for a superseded snapshot/attempt | `E_STALE_APPROVAL` | Editing the snapshot invalidated the old approval |
| Worker attempted self-approval | `E_DENIED` | The worker could not act as its own reviewer |
| Unpaired TLS client | Connection rejected; no successful application response | Authenticated pairing remained mandatory |
| Vetoed tool call | `denied`, no executor effect recorded | Policy ran before execution |

Loopback tests separately cover certificate pin mismatch, peer revocation and role exclusions, wrong identity binding, unassigned reviewers, budget limits, and cancellation. Those results are not presented as fresh physical fault injections.

### Native Pi differential test

The unchanged upstream `permission-gate.ts` from Pi commit `fb0fe823539f6d04850f6e34748c01f01f212e1f` was loaded into the real Pi SDK extension host and into the kernel's headless `tool_call` adapter. The vendored source hash was `e32086ba9dd9b4ba0fd308b65241d9affa0b5ecd3f90ef7ea1b9f2b30cab8cc1`. The [test][pi-test] uses a scripted model provider and instrumented executors. This isolates host/adapter behavior without a live model or a destructive shell command.

- The blocked case produced a Pi tool error and a kernel `denied` outcome, with matching denial text and zero executor calls.
- The allowed case called each instrumented executor once.
- Unsupported native hook registration and input rewriting were tested and refused. Interactive UI, tool-result rewriting and general Pi compatibility were outside this profile.

### Timing samples

| Profile | Worker startup | Review latency | Policy decisions: review / Pi | Peak RSS | User / system CPU |
|---|---:|---:|---:|---:|---:|
| Darwin | 51.4 ms | 96.2 ms | 0 / 0 ms | 100,448 KiB | 296.1 / 50.4 ms |
| Native Linux | 211.2 ms | 206.4 ms | 1 / 1 ms | 103,692 KiB | 962.2 / 86.6 ms |
| Linux container | 45.1 ms | 95.1 ms | 0 / 0 ms | 121,772 KiB | 342.7 / 70.7 ms |

Values are rounded to 0.1 ms and RSS to the nearest KiB. Startup covers worker initialization through extension activation. Review latency is proposal through acceptance of the signed result. Policy timings are per milestone decision at millisecond resolution; a zero means below the measured resolution. CPU and peak RSS cover the demo process, including both logical kernels. Each row is one observation under a different host/runtime profile; these figures do not establish comparative performance, throughput or tail latency.

## 3. Direct-LAN failure and follow-up

The original [direct-LAN probe][direct-lan] timed out. The table below is an operator observation log from a follow-up that separated ordinary LAN reachability from admission on the new inbound service port; only the original probe JSON is retained as a record, so treat the rows as unrecorded observations rather than machine-verified evidence:

| Diagnostic | Result |
|---|---|
| ICMP between the Linux host and both active Mac interfaces | Successful in both directions |
| Mac direct TCP to the Linux host's already-configured SSH service | Connected, showing that LAN TCP is possible for an admitted service |
| Authenticated login to the configured SSH destination, with forwarding disabled | Succeeded; the remote host reported Linux x86-64 |
| Linux self-connection to a temporary listener bound to its LAN address | Returned the expected response |
| Mac to that same listener, with the system route and with each interface explicitly selected | All three attempts timed out |
| Linux interface capture filtered to the test connection | Incoming TCP SYNs from both Mac addresses; no SYN-ACK or reset during the sample |
| Linux firewall status | UFW reported active with default-deny inbound; no matching per-packet UFW log was available for this sample |

**Interpretation:** The TCP requests reached the Linux network interface. A broken route or non-listening application does not fit those observations. Default-deny host ingress is the leading explanation. The capture did not identify an individual filtering rule or prove that UFW was the only relevant policy layer.

**Remediation decision:** Direct-LAN ingress repair is out of scope for this phase by explicit assignment boundary; the SSH-forwarded transport stays the verified profile. If direct application traffic becomes a required acceptance criterion later, it needs the host owner's authorization for a temporary, source-restricted allowance for the test endpoints: same source digest and pairing checks, confirmed direct TCP in each required direction, then the authenticated review and pending restart re-run without SSH forwards, collecting before/during/after state, confirming one advance after approval and zero effects after veto, and removing the allowances afterwards. Use an isolated test network instead if host policy cannot be changed.

There is no evidence that a code change is needed to resolve this ingress condition. The deliberate worker timeout, denied results and platform-gated suites are not outstanding failures. Increasing the worker timeout or relaxing the gate would invalidate the corresponding safety check.

## 4. Charter coverage and changes after review

| Charter deliverable | Result |
|---|---|
| D1 / architecture decision | [ADR][adr] compares extension boundaries, protocol seams, admission control, RPC, and capability-oriented Wasm. |
| D2 / experimental contract | [Contract][contract] covers manifest and interface versions, capability grants, lifecycle, ordering, failure handling and trust classes. |
| D3 / kernel and D4 / mandatory review policy | SQLite-backed review obligations and protected transitions tested for fail-closed behavior, restart and idempotency. |
| D5 / authenticated peer module | mTLS, explicit pairing and signed review verified over loopback and SSH-forwarded physical hosts. Direct LAN remains blocked; the wire API is custom and A2A-inspired, not A2A-conformant. |
| D6 / Pi adapter | One upstream headless veto path compared natively; broader Pi compatibility remains out of scope. |
| D7 / conformance and D8 / evidence register | [C09 row map][conformance] and [claim-to-evidence register][claims] tie results to exact revisions and boundaries. |
| D9 / Wasm evaluation | [Wasmtime/Extism evaluation][wasm] delivered; the prototype refuses an unsupported confinement requirement. |
| D10 / standards comparison | [Standards comparison][standards] documents overlap and interoperability boundaries for ACP, AHP, A2A and compositional agent frameworks. |
| D11 / Linux execution | Native Linux and Docker execution verified separately, with timings and protected traces. |

The [adversarial review][review] found and corrected cancellation that could race past authorization, mutable grant objects shared with modules, incomplete assignment/evidence checks, and expiry handling that could close a still-live review. Peer pin verification now runs before HTTP data is sent. The reviewer recomputes the manifest digest and verifies required artifact bytes. Regression tests cover these changes and overlapping work on the Linux reviewer.

The public README was also corrected after a clean checkout exposed a missing build step: `npm ci` installs workspace dependencies, but the CLI needs the compiled packages. The updated `npm ci → npm run build → npm run demo -- --state-dir .demo-run` sequence passed from a clean checkout.

## 5. Acceptance boundaries and open questions

1. **Accept:** Protected, experimental review mechanics for the named scenarios, runtimes and source digest, including the physical restart over SSH (labeled as an earlier revision).
2. **Decide:** Is direct LAN a required acceptance criterion, or is tunneled physical execution sufficient? Under the current assignment it is out of scope; if it is required, assign a network owner for the narrowly scoped follow-up.
3. **Keep separate:** A valid reviewer signature proves authority and binding. The procedural `test-trace` fixture does not measure how accurately a live model reviews code.
4. **Do not generalize:** Trusted native modules and same-user subprocesses retain ordinary OS privileges. No hostile-code sandbox, Wasm confinement, platform-wide compatibility, production availability, or full A2A/ACP/AHP interoperability was demonstrated.

The report contains no private keys, runtime databases, personal paths, SSH destinations, LAN addresses or packet payloads. It is suitable for forwarding with the public records below.

## 6. 2026-11-30 evidence refresh

**Historical for platform counts and Experiments A–C:** superseded by §7. The digest lineage and the fixes below remain part of the record.

The reference evidence was re-recorded end to end at source digest `cad80272…`, superseding the same-day run at `0e3fd892…`, which had itself replaced the 2026-11-29 paired run `d70f4da…`:

- **Failure-to-skip eliminated.** The artifact symlink-rejection conformance test had been gated behind a runtime capability probe. It now runs on Darwin and Linux and fails if the fixture cannot be created.
- **Record-time hygiene.** JSON test reports embed absolute checkout paths; the recorder now normalizes them to `<checkout>/` while recording, so publication no longer depends on a later redaction pass. Sanitization remains as an independent verification step.
- **Unprivileged container recording.** `Dockerfile.linux` copies the tree as the image's `node` user, so the container reference record is produced without root; the run was re-recorded under Docker 29.5.2 on arm64, with the prior x86-64 record preserved under its own dated directory.
- **Historical transport evidence.** Physical run 1 (`e04fda57…`) and the physical restart run 2 (`d70f4dae…`) retain their own recorded digests. The container is identified by its actual engine and architecture.
- **Retracted audit claim.** An internal working note claimed CI was failing and build outputs were tracked; both traces came from misusing `git ls-files` with a non-matching pattern in an ad-hoc check. Continuous integration has been green across the published revisions. The lesson and the retraction are recorded in the [post-publication findings][review].
- **Experiment A: adapter and permission decision parity.** The Pi-shaped and OpenCode-shaped fixtures matched on five inputs in separate kernel instances (C09-21). The kernel's instrumented executor saw only allowed cases (C09-20), and the tested unsupported inputs denied (C09-22). An out-of-band OpenCode SDK 2.4.3 run matched the five permission assertions (C09-23); it did not execute a native tool. The [adversarial review][review] records the recorder's version-metadata defect and the missing host-to-kernel enforcement path.

[review] now also carries the post-publication findings table from this refresh.

## 7. 2026-11-30 A/B/C evidence refresh

Recorded from implementation source digest `939f0fa43516fe02cf90ff0c8631d9a2162b3d3534fad8ef1d002d4337f49250`. Evidence files live in `self-kernel/evidence/`. This supersedes the `cad80272…` platform counts and Experiment A bullet in §6.

The record paths named in this section are live paths that were re-recorded at `76085a7084ddc239e901f6cce3348959aa12eac1487bf681db2ad0643b97d9ba` (§8), so the files at those paths no longer contain this section's recordings. Every number below, including Experiment C's single-served-model outcome, describes the `939f0fa4…` recording (source revision `fce50c1`, published at evidence commit `13d71e9`) and is superseded by §8, where C ran two distinct local models.

### A — native OpenCode permission and fault behavior

Record: `self-kernel/evidence/opencode-native/latest.json`.

- Real `@opencode/sdk` 2.4.3 in-process host. The native custom tool writes an in-memory marker only.
- Five standalone decision cases and five kernel-bridged cases agree.
- A configured deny is final; the SDK reports `Permission denied: self_fixture_marker`.
- Three fault cases — worker exit, timeout, and malformed reply — each fail closed with `Kernel authorization unavailable` and zero markers.
- A same-provider `experimental.model.resolve` control resolves `route-entry` → `scripted`, and the request carries `scripted`.
- No claim about built-in tools or the installed CLI.

### B — gated versus ungated procedure

Record: `self-kernel/evidence/experiments/experiment-b.json`.

- Three matched gated/ungated pairs on a single machine against a real SQLite saga.
- The protected effect is the durable milestone transition only; there is no tool executor.
- Review transport is in-process ES256. A restart is `Kernel.close()` + `open()` over the same store.
- Totals: 6 runs, 12 restarts, 30 advance probes, 9 protected transitions.
- Gated: 0 premature and 0 post-rejection effects. Ungated control: 3 premature and 3 post-rejection unbound advances.
- Three approved advances, each exactly once. 14/14 invariants passed.
- Single-run raw samples: no statistics and no model-quality claim.

### C — live pre-request routing

Record: `self-kernel/evidence/experiments/experiment-c.json`.

- Live pre-request routing on installed OpenCode CLI v2.0.31 with two declared task classes.
- At record time only `local-omlx/Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP` was served: OpenAI ChatGPT was at its usage limit, GitHub Copilot's monthly quota was exhausted, OpenCode had insufficient balance, and free tiers were exhausted. Both lanes therefore resolved to that model.
- Deny-all was verified through `session.get` before any prompt.
- 2/2 lanes pass against the host-recorded effective model; 7/7 zero-funded negative controls pass.
- Gate probes run in-process and separately from generation.
- The record names source revision `fce50c1` with `sourceDirty=false`; the evidence commit `13d71e9` carries the same digest `939f0fa4…`. `sourceDirty` covers only the digest's source-of-truth paths, so writing evidence cannot mark a clean tree dirty.
- No cross-provider or second-model live claim.

### Platform refresh

| Profile | Suites | Tests | Passed | Skipped | Failed |
|---|---:|---:|---:|---:|---:|
| Darwin arm64, Node 26.10.0 | 42 | 141 | 139 | 2 (C09-14 Linux-only) | 0 |
| Native Linux x86-64, Node 22.23.1 | 42 | 141 | 141 | 0 | 0 |
| Linux container, Docker 29.5.2 (Colima) arm64, Alpine/Node 26.10.0 | 42 | 141 | 141 | 0 | 0 |

Darwin typecheck exited 0. The two Darwin skips are the Linux-only C09-14 checks.

### What is not claimed

- No built-in OpenCode tool coverage and no installed-CLI claim for Experiment A.
- No tool-executor effect in Experiment B; only the durable milestone transition is protected.
- No statistics, population performance, or model-quality result from B's raw single-run samples.
- No cross-provider or second-model live routing from C at this recording; both live lanes used one served model (§8 records two distinct local models).
- No native host-to-kernel enforcement of generation from C's in-process gate probes.
- No re-run of the physical Mac–Linux restart at the current digest; those runs remain historical at `d70f4dae…` (restart run 2) and `e04fda57…` (run 1).
- No direct-LAN, Kubernetes, broad native-compatibility, sandbox, or external-protocol-conformance claim.

## 8. 2026-12-01 Phase 3: installed CLI, two-machine effect and two-model routing

Recorded from implementation source digest `76085a7084ddc239e901f6cce3348959aa12eac1487bf681db2ad0643b97d9ba` at `self-kernel` recording revision `fae49f8`. This supersedes §7 for the current counts and for Experiments A3, B3 and C. Historical physical runs remain at their own digests.

### A3 — installed OpenCode CLI with a kernel bridge

Record: `self-kernel/evidence/experiments/experiment-a3.json`.

- The installed OpenCode CLI `v2.0.31` loads a git-installed bridge plugin whose `permission.evaluate` hook calls the kernel over a Unix-socket gateway. An isolated `opencode serve` instance uses private XDG config/data/state and `OPENCODE_PASSWORD`; the operator's service and config are untouched.
- 24/24 recorded cases passed: nine strict host-enforcement cases and fifteen shared-matrix replays (five decisions × three attempts).
- A gated allow executed a real `printf` file effect. A gated `rm -rf -- sentinel.txt` was rejected with `permission.rejected` and the sentinel still present. The ungated control executed the same destructive command and removed the sentinel.
- All 15 matrix replays matched the expected ledger decision and terminal host outcome. Nine have filesystem observations and six have status only. The validator rejects contradictory probes. The record binds 0 cases by matching host and hook IDs, 20 by unique session and command evidence, and 4 gateway-free cases by their single shell call.
- Four transport faults — worker `exit`, `timeout`, `malformed` reply and no gateway (`unavailable`) — each denied with zero effect.
- The CLI prompt and tool execution are real; the policy rule is a fixed test rule. After the matching tool part reaches terminal status, the recorder interrupts the model continuation and retains that status plus any filesystem observation as the case result. This is not a claim about natural model completion or semantic quality.
- The retained record is an isolated run. An operator reported a completed tool after a kernel deny in a concurrent-load run; there is no retained machine record for that condition or estimate of its occurrence rate.

### B3 — two-machine reach with an external effect and crash injection

Phase 3 record: [published B3 at research revision `45506e4`](https://github.com/dragoshont/self-kernel-research/blob/45506e4f33d3a4d0d1d428426cc0a755dc34d98e/evidence/experiments/experiment-b3.json). The [current B3 re-record](../evidence/physical-mac-linux/2026-11-30-b3/latest.json) uses `2ede4b6` (`85689291…`) and passed all 34 recorded pairs and controls. See [platform evidence](platform-evidence.md#current-two-machine-effect-run-experiment-b3) for that profile.

- macOS arm64/Node 26.10.0 reviewer and orchestrator; native Linux x86-64/Node 22.23.1 worker. Review and artifact traffic used mTLS; effect delivery used HTTP to the fixture sink. Both paths used SSH-forwarded loopback.
- 30/30 advance pairs passed (20 normal, 5 after-advance `SIGKILL` exit 137, 5 harness kills while `awaiting_review`, where the record stores the durable pre-resume state), plus one reject control and 3 setup-kill negatives. `totals.pairs` counts only the 30 advance pairs; the `pairs` array holds 34 entries and `totals.passed` counts all 34. The recorder measured the worker's canonical source digest before and after the matrix, and the local post-run digest; all three equal the record's source digest.
- A worker-side executor reconciles the kernel's committed `advanced` transitions into an idempotency-keyed HTTP sink on the reviewer machine. The effect is outside the kernel transaction.
- The sink recorded `distinct=1` for each of the 30 advance pairs; the reject control and the three setup-kill negatives recorded `distinct=0` with zero deliveries. The executor's forced crash after the sink write made its rerun a duplicate delivery; the sink applied one effect per `(runId:milestoneId)` and recorded the retry as a duplicate.
- The pending pairs resumed the same task to one advance and one effect. The reject control produced zero advances and zero effects.
- In all three setup-kill cases, the recorder read the reviewer’s durable task and verified its ES256 reject against the reviewer certificate. The published summary retains the verification flag and the blocking `artifact_unavailable` finding (`read ECONNRESET`). The worker never received the result: its milestone remained `awaiting_review`, with zero advances and zero sink deliveries.

### C — two distinct local models

Record: `self-kernel/evidence/experiments/experiment-c.json`.

- Live pre-request routing on the installed OpenCode CLI `v2.0.31` over two declared task classes.
- The lanes resolved to two distinct local models: `local-omlx/Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP` (17,012 ms) and `local-qwen-4b/qwen3-4b-q4` (4,191 ms). Both host-recorded effective provider/model pairs matched their declared routes.
- Deny-all was verified through `session.get` before prompts. 2/2 lanes and 7/7 zero-funded negative controls passed.
- Gate probes remain in-process and separate from generation; this is not a remote cloud-provider claim and not native host-to-kernel enforcement of generation.

### Platform refresh

| Profile | Suites | Tests | Passed | Skipped | Failed |
|---|---:|---:|---:|---:|---:|
| Darwin arm64, Node 26.10.0 | 46 | 152 | 150 | 2 (C09-14 Linux-only) | 0 |
| Native Linux x86-64, Node 22.23.1 | 46 | 152 | 152 | 0 | 0 |
| Linux container, Docker 29.5.2 (Colima) arm64, Alpine/Node 26.10.0 | 46 | 152 | 152 | 0 | 0 |

Darwin typecheck exited 0. The container image ID is recorded separately from the runtime source digest.

### What is not claimed

- No broad installed-harness compatibility: A3 covers one CLI version, one plugin, one host and a fixed policy rule.
- No atomic external-effect transaction: B3's effect is a derived outbox reconciled after the durable advance, not a write inside the kernel transaction.
- No production or partition behavior from B3; the transport is SSH-forwarded loopback and the sample sizes are raw counts, not statistics.
- No remote cloud-provider or cross-provider routing from C; both lanes used local models.
- No direct-LAN, Kubernetes, sandbox or external-protocol-conformance claim.

## 9. Original conference assignment: boundary and experiment plan

**A — portable mandatory review: partial, with a supported-API boundary.** The installed OpenCode 2.0.31 record demonstrates `permission.evaluate` authority over a named shell action. The [server plugin API](https://opencode.ai/docs/build/plugins/server/) and the pinned SDK/plugin 2.4.3 types distinguish that mutable permission decision from session prompt/context transforms, the experimental idle notification, and interruption. None of the reviewed hooks exposes a host-owned transition keyed to a run, immutable snapshot and review attempt, with a durable defer and a single-use resume. Calling `session.interrupt` is not that transition. The reusable review module handles milestone subjects and explicitly allows tool subjects; the A3 bridge sends tool subjects only. Wrapping a shell or running an external orchestrator could gate a new, application-owned operation, but would not demonstrate mandatory review of OpenCode's own progression. The corresponding installed-host acceptance scenarios were not executed. This is a finding about the reviewed API and versions, not a proof about all harnesses.

**B — live matched coding workflow: one bounded round on the supported arms.** [The B4 record](../evidence/experiments/experiment-b4.json) uses the frozen 12-milestone TypeScript task-list state layer instead of the original Svelte task, which was not present in the two repositories. This substitutes comparable state, persistence and review boundaries; it does not measure UI implementation. One local model served the separate author, reviewer and worker-intent sessions, with the same requirements and independent application checks in all three runnable arms. The host-native and portable-review progression arms were recorded as unavailable and sent no workflow prompts.

| Arm | Milestones admitted | Final independent checks | Reviewer rejects | Unauthorized progressions |
|---|---:|---:|---:|---:|
| Prompt-only instructions | 12/12 | 17/17 | 0 | 0 |
| Reference kernel, gate disabled | 12/12 | 17/17 | 0 | 0 |
| Reference kernel, gate enabled | 12/12 | 17/17 | 0 | 0 |

There was no human intervention and no repair attempt. Usage was unavailable in the recorded transport, so there is no token or cost comparison. The first run completed the three arms but had an invalid grader: expected-error cases did not invoke the candidate. The original report is retained locally (SHA-256 `34c0328bbd04c79ecd1544cc7c2c0ca91175c9cbd5e8d8d24790b18986ded8d8`). The grader was corrected and regression-tested, and the published round was run from scratch. The corrected round does not distinguish the arms on application quality or rejection behavior. B/B3 remain separate procedural and failure controls.

**C — router replaceability at the caller boundary.** The comparison selects a fixed route or a task-class route through one interface, before the same host adapter creates a session. Both arms passed the same pinned TypeScript array-trace task, with confirmed distinct local provider/model pairs. The recorder checks the answer separately from the host's effective model metadata. This comparison does not exercise hosted providers, native switching after session initialization, or migration of a run between models. The kernel-gate probes remain separate from generation.

The [hosted follow-up record](../evidence/experiments/experiment-c-hosted.json) covers two prompt submissions on Darwin arm64 and Node 26.10.0, using the installed OpenCode 2.0.31 background-service API at implementation `b0a5abf` (source digest `5d3df0bd5bcd1fb11936b3cd8e551b8b0c133f763fa04cc964fa8d08f5cd392f`). The fixed router used MAI Code 2 max; the task-class router used GPT‑6.1 Terra max. Both passed the same TypeScript task with exact session and assistant-model readback and confirmed session removal. Both destinations use GitHub Copilot; the experiment demonstrates pre-session selection between hosted models on one provider. It does not show cross-provider switching, within-session switching, or provider-enforced token or dollar limits.

## 10. Follow-up: review under pressure and an installed-host promotion operation

The B4 round measured completion when every reviewer approved. It could not distinguish reviewer discrimination from gate enforcement in the presence of a rejection. The follow-up asks two narrower questions:

| Experiment | Observation | Boundary |
|---|---|---|
| B5 — matched challenge | Run the same predeclared clean and defective candidates in the prompt-only, ungated and gated arms. Score verdicts against independent checks, record attempted and actual progression separately, and distinguish a post-approval edit or a fixture-supplied rejection from a live reviewer judgment. | One task fixture and one matched round. A correct veto is evidence of enforcement, not an estimate of review quality; a missed defect is a recorded result. |
| A4 — installed-host promotion | Expose a named promotion operation through the installed OpenCode plugin API. Have the reference kernel apply its existing review policy and bind approval to the staged snapshot and attempt before allowing the operation to change a disposable artifact. Exercise missing and rejected approvals, an edit after approval, restart, and duplicate invocation. | Authority over the adapter-owned operation only. OpenCode's session progression and unrelated tools remain outside this boundary. |

Any hosted experiment calls in this round use `github-copilot/mai-code-2` with the `max` variant. A model listing is only a prerequisite; retain host-recorded effective model and variant before claiming live coverage. Record a quota, missing host capability, or other preflight failure as a blocker without substituting a local model. Keep the prior recordings at their own revisions until the follow-up evidence is captured and checked.

### Retained A4 and B5 observations

The retained observations use host-recorded MAI Code 2 max metadata on Darwin arm64 with Node 26.10.0 and installed OpenCode 2.0.31. A4 was repeated successfully at `5b9196f` (source digest `7e233c6ee16d77c83c418b66eed4bb55756985ac4cbfc80c3936517ed6877393`). The [B5 record](../evidence/experiments/experiment-b5.json) was captured at `9a76ebc` (source digest `4bbb8548377736738a5bf6af80c3544eece11a7e998d8271b0fe646e03cd9604`). These are revision-specific observations; the matrix and full workflow have separate acceptance criteria.

- **A4:** OpenCode loaded the plugin and completed one `self_kernel_promote` call. The private Unix-socket gateway bound that call to one durable transition in the reference kernel sidecar. The qualifying approval came from a deterministic reviewer fixture. The installed host did not exercise the negative cases in this run. The operation promotes the frozen snapshot; it does not certify whatever bytes are in the workspace at call time or govern OpenCode's session progression.
- **B5:** The background-service API carried independent reviewer prompts. In the duplicate-ID case, the reviewer rejected the fixture in all three arms. The recorder forced progression: prompt-only recorded admission, the ungated reference advanced, and the gated reference denied it. In the post-approval edit case, the ungated and gated arms both received live approval on the original; the ungated arm advanced the changed version and the gated arm denied it. The prompt-only reviewer rejected the original, so that arm never entered the edit case. These deliberate attempts test enforcement, not a worker's natural reaction. The gated defect repair again ended with a task-result mismatch. A separate offline edit control exercised all three configurations using fixture approvals and obtained the expected admission, advance, and denial. In the earlier `8c4b151` run, all three initial edit reviews rejected the original candidate, so no live edit occurred there.

### Independent publisher: contracts-only extension and public pairing follow-up

The [follow-up record](https://github.com/dragoshont/self-kernel/blob/d97038a/scripts/independent-host/evidence/api-gap-resolution-2026-12-02.json) closes the two integration gaps found by the prior independent-publisher audit. At source revision `c514ae2` it passed 114 selected tests, with one Linux-only check skipped on Darwin and zero failures, and completed the pending, pre-commit, and post-commit crash fixtures. The unchanged review extension resolves zero `@self/kernel` runtime modules; its error and lifecycle types come from `@self/contracts`, whose eager runtime dependencies are declared. The independent publisher and public reference-facade adapter completed all four same-scenario signed-review paths with matching protected decisions and transition counts. A deliberately unpaired signer still returned `E_UNAUTHORIZED_PEER` with zero transition.

The pairing fix is narrow: the trusted facade accepts an explicit local pin; it does not issue certificates or authenticate network discovery. Revoked fingerprints are durable tombstones, and a legacy database whose earlier key history cannot be reconstructed has its peer IDs retired on open. A new kernel identity and exchanged certificate are required. The in-memory ES256 comparison is not mTLS parity, and this host-specific success remains no general-contract or organizational-independent-audit claim.

The [first B6 live record](../evidence/experiments/experiment-b6-first-live.json) uses implementation `bac1741` (source digest `03d34e6bb1622594cc334e8da01b638229d479ce82d4481fea70a982e730e2b6`) with one isolated OpenCode 2.0.31 service on Darwin arm64. All four arms stopped at the first author response with `task-result-mismatch`; none requested review or admitted a milestone. The retained private outputs confirm that the host's Plan-mode guidance told the model to switch to an implementation agent, even when it had already emitted a candidate. The four calls had host-reported usage and cost of approximately $0.01246 total. This is a runner configuration failure, not a measured difference among review gates. The corrected definition uses the build agent for author text while retaining the exact deny-all permission policy in every author session.

The [next live record](../evidence/experiments/experiment-b6-before-path-fix.json) at `840e836` (`ce0bccea9652423ca0821d89c4594224388b66af7af6437d741fbf5a245cf5d7`) completed 12/12 milestones and passed 44/44 final checks in the prompt-only, reference-ungated and reference-gated arms. Each of those arms received 12 approvals. The installed OpenCode arm received an approval on the first candidate, but its grader failed to execute and its tool dispatch stopped at the adapter's workspace binding. The controller used a path with a symlinked parent while the host and Node grader used the canonical path. No durable transition occurred. This was an integration fault, not a review veto. The public record retains 112 call observations, one of which did not dispatch; aggregate cost is unavailable rather than extrapolated. The correction canonicalizes the controller workspace without changing the task, prompts, role permissions, model or grader criteria.

### A5: installed-host scenario matrix

The [A5 live matrix](../evidence/experiments/experiment-a5-live.json) used implementation `c9eb125` with the same `92b3e8738f6f74600b6c9efc74698ca5aaab45ec089071d8d95f7c70af0b90f4` source digest as `b2b07c6`: Darwin arm64, Node 26.10.0, installed OpenCode 2.0.31, git-loaded tool, private Unix socket, and MAI Code 2 max. The first placement attempt produced no tool calls; it is retained alongside the corrected git-package run. In the corrected run, nine scenarios bound actual host tool calls to the expected durable outcomes. Valid approval applied once; duplicate calls produced one apply and one replay. Missing approval, rejection, edit invalidation, self-review, scripted failed dispatch, denied kernel policy activation, and insufficient artifacts had no durable advance. For the unauthorized-review scenario, the model made no tool call. The reference-side rejection was observed, but installed-host enforcement for that case remains unexercised. Interruption and initialization are fixture controls for the kernel sidecar; they do not represent a killed live reviewer or failed OpenCode plugin startup.

### B6: completed hosted workflow comparison

The [current B6 record](../evidence/experiments/experiment-b6.json) was captured at implementation `d97038a` (source digest `8568929193fc6dc1dcbe960670cff1b7025da21859f0ffc7aa7f7be1d84fc374`), on Darwin arm64 with Node 26.10.0 and one isolated installed OpenCode 2.0.31 service. All four runnable arms used the same `github-copilot/mai-code-2#max` route, pinned 12-milestone TypeScript state-layer task, and 17 historical plus 27 supplemental application checks. The host-native milestone arm remained unavailable because the pinned API does not expose a durable host-owned transition bound to a frozen snapshot and review attempt.

| Configuration | Milestones | Final checks | Reviewer rejects | Submissions | Wall time | Host-reported cost |
|---|---:|---:|---:|---:|---:|---:|
| Prompt-only instructions | 12/12 | 44/44 | 0 | 36 | 204.9 s | $0.05863 |
| Reference kernel, gate disabled | 12/12 | 44/44 | 0 | 36 | 198.8 s | $0.05746 |
| Reference kernel, gate enabled | 12/12 | 44/44 | 0 | 36 | 198.8 s | $0.06239 |
| Installed OpenCode with shared review sidecar | 12/12 | 44/44 | 0 | 48 | 255.9 s | $0.08324 |

All 156 call records had matching effective model metadata and verified session permissions; all returned usable usage fields. The host reported 143,742 input, 5,013 output, and 18,991 reasoning tokens and $0.2617 total. The installed arm made 12 additional tool-trigger submissions, taking 61.0 seconds cumulatively. There were no human interventions, unauthorized progressions, or disagreeing reviewed verdicts against the pinned checks. These are counts and timings from one run, not billing receipts or population estimates. The prior completed B6 round remains retained at [experiment-b6-c9d84a1.json](../evidence/experiments/experiment-b6-c9d84a1.json).

For each of the 12 installed-host milestones, the recorder matched the actual custom tool call to its sidecar receipt, signed approval for the exact snapshot and attempt, and a distinct durable transition. The plugin uses a private Unix socket and the same policy module as the reference gated arm. The recorder owns the decision to dispatch the next task step; OpenCode can still progress its own sessions outside that adapter-owned operation. B6 establishes that the integration can carry a full workflow and quantifies the extra calls in this run. It shows no coding-quality advantage and cannot compare rejection handling because all reviews approved. The separate B5 and A5 controls supply rejection and stale-edit evidence. The two partial B6 recordings and the prior completed round remain linked above.

[charter-8]: ../RESEARCH.md#8-what-the-mandatory-review-demo-must-actually-prove
[charter-9]: ../RESEARCH.md#9-portability-and-conformance-tests-suggested-by-the-research
[charter-12]: ../RESEARCH.md#12-architecture-charter-and-addition-to-the-overnight-assignment
[implementation]: https://github.com/dragoshont/self-kernel/tree/c514ae2
[impl-conformance]: https://github.com/dragoshont/self-kernel/blob/a21d599/docs/conformance.md
[research]: https://github.com/dragoshont/self-kernel-research/tree/a33e9b57c0c40754786cb0433583e3764da08ddb
[provenance]: provenance.md
[container-x64]: ../evidence/linux-container/2026-11-29-x86-64/latest.json
[darwin]: ../evidence/latest.json
[linux]: ../evidence/native-linux/latest.json
[container]: ../evidence/linux-container/latest.json
[physical]: ../evidence/physical-mac-linux/2026-11-29-run2/latest.json
[direct-lan]: ../evidence/physical-mac-linux/2026-11-29-run2/direct-lan.json
[comparison]: ../evidence/platform-comparison.json
[pi-test]: https://github.com/dragoshont/self-kernel/blob/c514ae2/packages/conformance/test/pi-native.test.ts
[ci]: https://github.com/dragoshont/self-kernel/actions/runs/46639792614
[adr]: adr-0001-extension-boundary.md
[contract]: https://github.com/dragoshont/self-kernel/blob/c514ae2/docs/contract.md
[conformance]: https://github.com/dragoshont/self-kernel/blob/5b4580f/docs/conformance.md
[claims]: https://github.com/dragoshont/self-kernel/blob/5b4580f/docs/claim-to-evidence.md
[wasm]: wasm-evaluation.md
[standards]: comparison-existing-standards.md
[review]: adversarial-review.md
