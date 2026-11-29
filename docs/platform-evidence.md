# Platform evidence record

Evidence is scoped to the runtime source digest printed by `scripts/source-digest.ts`. A successful build is not evidence of runtime parity.

## Current runtime runs

All current runs used source digest `d70f4daed88b1644677be67102ebb859375fd2b9feb4f929eea3efb827a801a8`.

| Attribute | Darwin | Native Linux |
|---|---|---|
| Kernel / architecture | Darwin 27.2.0, arm64 | Linux 6.8.0-149-generic, x86-64 |
| Node | 26.10.0 | 22.23.1 |
| Profile | `darwin-local` | `native-linux` |
| Commands | `npm run typecheck`, `npm test`, `npm run evidence` | `npm run typecheck`, `npm test`, `SELF_EVIDENCE_DIR=… SELF_EXECUTION_PROFILE=native-linux npm run evidence` |
| Typecheck | exit 0 | exit 0 |
| Conformance | 35 suites, 108 passed, 0 failed, 2 Linux-only checks skipped | 35 suites, 110 passed, 0 failed |
| Loopback demo | `awaiting_review → approved → advanced`; veto denied, zero effects | same ordered protected trace; veto denied, zero effects |
| Records | `evidence/latest.json`, `evidence/vitest.json`, `evidence/local-demo.stdout.json` | `evidence/native-linux/latest.json`, `evidence/native-linux/vitest.json`, `evidence/native-linux/local-demo.stdout.json` |

The generated runtime state and private test keys are removed after recording. Public identities, signed review objects, digests and exit codes are retained.

## Physical Mac ↔ Linux run

Status: **PASSED at the current source digest**. See the [run summary](../evidence/physical-mac-linux/2026-11-29-run2/latest.json) and [direct-LAN probe](../evidence/physical-mac-linux/2026-11-29-run2/direct-lan.json).

- Worker: macOS arm64, Node 26.10.0.
- Reviewer: Ubuntu 24.04.5, native Linux x86-64, Node 22.23.1.
- Both kernel processes ran natively on their respective machines.
- App endpoints used SSH-forwarded loopback addresses. A raw TCP probe to the LAN address timed out.
- The reviewer stopped with no result recorded. The Mac worker hit its deadline without advancing. Both sides restarted; the worker resumed the same task, snapshot digest and attempt, and advanced exactly once.
- Missing evidence, duplicate, forged, self and stale results, and an unpaired TLS client were rejected.

The [earlier physical run](../evidence/physical-mac-linux/2026-11-29-run1/latest.json) is historical at runtime digest `e04fda57c8c22ada4a08a68bf4f5a3acdaa40ba2da9674895fa062eb4fbc0d10`. Neither run proves direct LAN routing or Kubernetes reachability.

## Linux container path

Status: **PASSED** with Docker 29.1.3, x86-64 and Alpine/Node 26.10.0. Typecheck and all 110 tests passed; the loopback protected trace matched Darwin and native Linux.

- `Dockerfile.linux` (Node 26.10.0 Alpine, immutable `sha256:0b36e8c136b94cd4fcf02188228e76c31ad5872eef3fec8cbd2eee500cfd9e80` base);
- `scripts/run-linux.sh` (build, conformance, loopback demo, separate evidence output).

See the [container result](../evidence/linux-container/latest.json), [image ID and architecture](../evidence/linux-container/image.json), and [engine version](../evidence/linux-container/engine.json).

## Foreign Pi host

Status: **PASSED — one headless native comparison** on all three profiles. The [C09-02 test](https://github.com/dragoshont/self-kernel/blob/main/packages/conformance/test/pi-native.test.ts) loads the same pinned MIT-licensed upstream source through the real Pi 1.7.0 coding-agent SDK and the kernel adapter. A scripted provider makes the calls and an instrumented executor counts effects. The denial reason and executor counts match for both cases. Pi reports a blocked tool as an error result; the kernel reports `denied`. Interactive prompts, input rewrites and other native hooks are outside this profile.

## Loopback measurements

These are single runs with different hosts and runtimes, not comparative performance estimates. Startup measures worker initialization through extension activation. Review latency covers proposal through acceptance of the signed result. Milestone policy timings are wall-clock measurements at millisecond resolution. Process peak memory and CPU include both logical kernels in the demo.

| Profile | Worker startup | Review latency | Policy decisions (review / Pi) | Peak RSS | User / system CPU |
|---|---:|---:|---:|---:|---:|
| Darwin | 48.3 ms | 96.0 ms | 1 / 0 ms | 110,432 KiB | 348.7 / 57.2 ms |
| Native Linux | 214.4 ms | 196.0 ms | 2 / 0 ms | 119,360 KiB | 1025.9 / 81.0 ms |
| Linux container | 259.9 ms | 210.6 ms | 2 / 0 ms | 126,204 KiB | 966.8 / 222.6 ms |

## Evidence invariant

Every executable record names its source digest and transport profile. Exact-revision evidence never becomes a general platform claim, and a tunneled physical run never becomes direct-network or production-infrastructure evidence.
