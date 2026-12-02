# Platform evidence record

Evidence is scoped to the runtime source digest printed by `scripts/source-digest.ts`. A successful build is not evidence of runtime parity.

## Current runtime runs

The paired runs and container use source implementation `c514ae2`, source digest `8568929193fc6dc1dcbe960670cff1b7025da21859f0ffc7aa7f7be1d84fc374` (2026-12-02). They supersede the platform runs at `96aa6d5d8bb9a6dac20a3ec4e53da9307e723ff80c4f222b1ae5da343f4c804b`, `92b3e8738f6f74600b6c9efc74698ca5aaab45ec089071d8d95f7c70af0b90f4`, `76085a7084ddc239e901f6cce3348959aa12eac1487bf681db2ad0643b97d9ba`, `ce4249fc42245852bfbbf1eb0f2f1e581a336c2b562f884fe7078ff6d83701b5`, `dfa1a147cf5ef589b1be89b55991daaef1e6ba1be0b27a2c1f67cca1fafd7a44`, `385c09b7…`, `939f0fa4…`, `e7f87119…`, `cad80272…` and `d70f4dae…`. Model experiments retain their own revisions. The artifact symlink-rejection check is no longer platform-gated, so hosts that cannot create symlinks fail conformance instead of silently skipping it.

| Attribute | Darwin | Native Linux |
|---|---|---|
| Kernel / architecture | Darwin 27.2.0, arm64 | Linux 6.8.0-149-generic, x86-64 |
| Node | 26.10.0 | 22.23.1 |
| Profile | `darwin-local` | `native-linux` |
| Commands | `npm run typecheck`, `npm test`, `npm run evidence` | `node node_modules/typescript/bin/tsc -b --force`; `SELF_EVIDENCE_DIR=… SELF_EXECUTION_PROFILE=native-linux node --import tsx scripts/record-evidence.ts` |
| Typecheck | exit 0 | exit 0 |
| Conformance | 73 suites, 293 tests: 291 passed, 0 failed, 2 Linux-only checks skipped | 73 suites, 293 passed, 0 failed, 0 skipped |
| Loopback demo | `awaiting_review → approved → advanced`; veto denied, zero effects | same ordered protected trace; veto denied, zero effects |
| Records | `evidence/latest.json`, `evidence/vitest.json`, `evidence/local-demo.stdout.json` | `evidence/native-linux/latest.json`, `evidence/native-linux/vitest.json`, `evidence/native-linux/local-demo.stdout.json` |

The generated runtime state and private test keys are removed after recording. Public identities, signed review objects, digests and exit codes are retained.

## Physical Mac ↔ Linux run

The **current** [Experiment B3 run](../evidence/physical-mac-linux/2026-11-30-b3/latest.json) used implementation `2ede4b6`, source digest `85689291…`, and recorded 30 gated advance pairs, one reject control and three setup-kill negatives with an external, idempotency-keyed effect. The earlier restart run below remains historical at `d70f4dae…`.

### Current two-machine effect run (Experiment B3)

- macOS arm64/Node 26.10.0 reviewer and orchestrator; native Linux x86-64/Node 22.23.1 worker.
- Review and artifact traffic used mTLS; effect delivery to the fixture sink used HTTP. Both used SSH-forwarded loopback.
- 20 normal pairs, 5 after-advance `SIGKILL` pairs (exit 137) and 5 pending-kill resumes; each pair produced exactly one applied idempotency-keyed effect; duplicate deliveries were recorded but not applied.
- A worker-side executor reconciles committed `advanced` transitions into the reviewer-machine sink; the effect is outside the kernel transaction.
- One reject control produced zero advances and zero applied effects.
- Three setup-kill negatives: the record summarizes each reviewer-side ES256 reject, its blocking `artifact_unavailable` finding and the recorder's signature verification flag. The worker stayed `awaiting_review` with zero advances and zero sink deliveries.

### Historical restart run

Status: **PASSED at an earlier revision** (source digest `d70f4daed88b1644677be67102ebb859375fd2b9feb4f929eea3efb827a801a8`, recorded 2026-11-29). It is retained as historical and was not re-run at the current source digest. See the [run summary](../evidence/physical-mac-linux/2026-11-29-run2/latest.json) and [direct-LAN probe](../evidence/physical-mac-linux/2026-11-29-run2/direct-lan.json).

- Worker: macOS arm64, Node 26.10.0.
- Reviewer: Ubuntu 24.04.5, native Linux x86-64, Node 22.23.1.
- Both kernel processes ran natively on their respective machines.
- App endpoints used SSH-forwarded loopback addresses. A raw TCP probe to the LAN address timed out. The retained `ssh-tunnel.log` for run 1 records pre-start retries only, not the established forward; the transport is asserted by each run's `latest.json`, not inferred from that log.
- The reviewer stopped with no result recorded. The Mac worker hit its deadline without advancing. Both sides restarted; the worker resumed the same task, snapshot digest and attempt, and advanced exactly once.
- Missing evidence, duplicate, forged, self and stale results, and an unpaired TLS client were rejected.

The [earlier physical run](../evidence/physical-mac-linux/2026-11-29-run1/latest.json) has runtime digest `e04fda57c8c22ada4a08a68bf4f5a3acdaa40ba2da9674895fa062eb4fbc0d10`. Neither run proves direct LAN routing or Kubernetes reachability.

## Linux container path

Status: **PASSED** on 2026-12-02 at `c514ae2`, with Docker 29.5.2 (Colima on Apple Silicon), arm64 and Alpine/Node 26.10.0. Typecheck and all 293 tests passed (73 suites, 0 skipped); the loopback protected trace matched Darwin and native Linux. The recorder runs as the image's unprivileged `node` user. The earlier x86-64 run under Docker 29.1.3 at `d70f4daed88b1644677be67102ebb859375fd2b9feb4f929eea3efb827a801a8` is retained under [`2026-11-29-x86-64/`](../evidence/linux-container/2026-11-29-x86-64/latest.json).

- `Dockerfile.linux` (Node 26.10.0 Alpine, immutable `sha256:0b36e8c136b94cd4fcf02188228e76c31ad5872eef3fec8cbd2eee500cfd9e80` base);
- `scripts/run-linux.sh` (build, conformance, loopback demo, separate evidence output).

See the [container result](../evidence/linux-container/latest.json), [image ID and architecture](../evidence/linux-container/image.json), and [engine version](../evidence/linux-container/engine.json). The image ID changes when `Dockerfile.linux` or its build inputs change.

## Foreign Pi host

Status: **PASSED — one headless native comparison** on all three profiles. The [C09-02 test](https://github.com/dragoshont/self-kernel/blob/c514ae2/packages/conformance/test/pi-native.test.ts) loads the same pinned MIT-licensed upstream source through the real Pi 1.7.0 coding-agent SDK and the kernel adapter. A scripted provider makes the calls and an instrumented executor counts effects. The denial reason and executor counts match for both cases. Pi reports a blocked tool as an error result; the kernel reports `denied`. Interactive prompts, input rewrites and other native hooks are outside this profile.

## Loopback measurements

These are single runs with different hosts and runtimes, not comparative performance estimates. Values are rounded to 0.1 ms and RSS to the nearest KiB. Startup measures worker initialization through extension activation. Review latency covers proposal through acceptance of the signed result. Milestone policy timings are wall-clock measurements at millisecond resolution. Process peak memory and CPU include both logical kernels in the demo.

| Profile | Worker startup | Review latency | Policy decisions (review / Pi) | Peak RSS | User / system CPU |
|---|---:|---:|---:|---:|---:|
| Darwin | 41.8 ms | 96.0 ms | 1 / 0 ms | 100,400 KiB | 295.1 / 44.8 ms |
| Native Linux | 162.7 ms | 226.2 ms | 1 / 0 ms | 104,832 KiB | 1060.7 / 76.1 ms |
| Linux container | 42.8 ms | 95.8 ms | 0 / 0 ms | 123,516 KiB | 318.2 / 77.0 ms |

## Evidence invariant

Every executable record names its source digest and transport profile. Exact-revision evidence never becomes a general platform claim, and a tunneled physical run never becomes direct-network or production-infrastructure evidence.
