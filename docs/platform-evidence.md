# Platform evidence record

Evidence is scoped to the runtime source digest printed by `scripts/source-digest.ts`. A successful build is not evidence of runtime parity.

## Current paired runtime run

Source digest: `5653d41070cb30ab6030d78127364ea8582189e27e1fb484e3080f5a09a5f795`.

| Attribute | Darwin | Native Linux |
|---|---|---|
| Kernel / architecture | Darwin 27.2.0, arm64 | Linux 6.8.0-149-generic, x86-64 |
| Node | 26.10.0 | 22.23.1 |
| Profile | `darwin-local` | `native-linux` |
| Commands | `npm run typecheck`, `npm test`, `npm run evidence` | `npm run typecheck`, `npm test`, `SELF_EVIDENCE_DIR=… SELF_EXECUTION_PROFILE=native-linux npm run evidence` |
| Typecheck | exit 0 | exit 0 |
| Conformance | 34 suites, 106 passed, 0 failed, 2 Linux-only checks skipped | 34 suites, 108 passed, 0 failed |
| Loopback demo | `awaiting_review → approved → advanced`; veto denied, zero effects | same ordered protected trace; veto denied, zero effects |
| Records | `evidence/latest.json`, `evidence/vitest.json`, `evidence/local-demo.stdout.json` | `evidence/native-linux/latest.json`, `evidence/native-linux/vitest.json`, `evidence/native-linux/local-demo.stdout.json` |

The generated runtime state and private test keys are removed after recording. Public identities, signed review objects, digests and exit codes are retained.

## Physical Mac ↔ Linux run

Status: **EXECUTED historically** at runtime source digest `e04fda57c8c22ada4a08a68bf4f5a3acdaa40ba2da9674895fa062eb4fbc0d10`.

- Worker: macOS arm64, Node 26.10.0.
- Reviewer: Ubuntu 24.04.5, native Linux x86-64, Node 22.23.1.
- Both kernel processes ran natively on their respective machines.
- App endpoints used SSH-forwarded loopback addresses. A raw TCP probe to the LAN address timed out.
- The run covers authenticated review, durable pending restart, duplicate/forged/self/stale negatives and unpaired-client TLS rejection.
- Location: `evidence/physical-mac-linux/2026-11-29-run1/`.
- Public summary: `evidence/physical-mac-linux/2026-11-29-run1/latest.json`.

This record does not prove the current source digest, direct LAN routing, Kubernetes reachability or a production network topology.

## Linux container path

Provided:

- `Dockerfile.linux` (Node 26.10.0 Alpine, immutable `sha256:0b36e8c136b94cd4fcf02188228e76c31ad5872eef3fec8cbd2eee500cfd9e80` base);
- `scripts/run-linux.sh` (build, conformance, loopback demo, separate evidence output).

Status: **NOT EXECUTED in this paired record.** The native Linux run above is not container evidence and a future container run must record engine version, image digest, architecture, package lock, Node version, protected traces and exit statuses.

## Foreign Pi host

Status: **NOT EXECUTED against an actual Pi native host.** The suite executes a pinned local fixture. It proves bounded adapter translation and protected order, not native-host equivalence.

## Evidence invariant

Every executable record names its source digest and transport profile. Exact-revision evidence never becomes a general platform claim, and a tunneled physical run never becomes direct-network or production-infrastructure evidence.
