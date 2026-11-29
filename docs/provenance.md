# Provenance and licensing record

Date: 2026-11-29. This record supports the prototype's pinned experiment; it is not a signing service or update policy.

## Project-owned artifacts

The repository and project-owned reference modules are licensed under Apache-2.0 ([`LICENSE`](../LICENSE)). Historical evidence, test-only manifests and caller-supplied Pi replacement sources may carry an `UNSPECIFIED` manifest label. The upstream dependency licenses listed below are separate.

Pinned module revisions are identifiers, not immutable cryptographic release signatures:

| Artifact | Manifest/source revision | Digest status |
|---|---|---|
| Review policy | `reference-2026-11-29` | Manifest explicitly says `unverified:review-policy-0.1.0-reference`; not a release artifact hash |
| Pi CLI fixture | `pi-fixture@9f3c2a1` | `PI_ADAPTER_MANIFEST` SHA-256 matches the local fixture |
| Native Pi comparison | Pi 1.7.0, [upstream `permission-gate.ts`](https://github.com/earendil-works/pi/blob/fb0fe823539f6d04850f6e34748c01f01f212e1f/packages/coding-agent/examples/extensions/permission-gate.ts) | Vendored bytes match `e32086ba9dd9b4ba0fd308b65241d9affa0b5ecd3f90ef7ea1b9f2b30cab8cc1`; the MIT notice is included with the source |
| Kernel/contract | repository source at this checkpoint | No signed/tagged source archive is claimed |
| Snapshot | `SnapshotRef.digest` | Content-addressed SHA-256 over canonical file manifest and copied file hashes; test evidence |

The Pi fixture's `artifactDigest` is a test-verified SHA-256 of the checked-in source bytes. The review-policy and conformance-only digest values are reference labels, not independent verification of an installed binary. Do not use any of them as signed supply-chain attestation.

## Direct dependency record from `package-lock.json`

| Dependency | Installed version | Lockfile license field |
|---|---:|---|
| `@peculiar/x509` | 1.14.3 | MIT |
| `ajv` | 8.20.0 | MIT |
| `jose` | 6.2.18 | MIT |
| `semver` | 7.8.6 | ISC |
| `typescript` | 5.9.3 | Apache-2.0 |
| `vitest` | 5.1.2 | MIT |
| `@earendil-works/pi-ai`, `@earendil-works/pi-coding-agent` | 1.7.0 | MIT; conformance dependencies |
| `tsx` | recorded in lockfile | inspect `package-lock.json` and its package license field |
| `@types/node`, `@types/semver` | recorded in lockfile | development-only; inspect lockfile before redistribution |

These fields are package metadata, not an audit of transitive dependencies. Generate a full software bill of materials before release.

## What is pinned

- `package-lock.json` for npm dependency resolution.
- `scripts/source-digest.ts` for canonical source byte identity across Mac/Linux.
- Kernel API and process-protocol versions in `packages/contracts/src/version.ts`.
- Pi fixture revision in `packages/modules/pi-adapter/src/pinned/pi-extension.ts`.
- SHA-256 snapshot contents and certificate fingerprints in runtime records.

## What is not present

- no signed source/archive verification;
- no expected publisher identity in a verifier;
- no Sigstore/Cosign flow;
- no TUF metadata, rollback protection or update expiry;
- no marketplace/install service;
- no automatic mutable release consumption;
- no independent license compliance audit.

Signatures in peer review results establish the paired reviewer's signature over a payload; they do not establish plugin publisher provenance. That distinction follows research sections 7 and 12.

Before a packaged release, replace reference digest labels with hashes of actual packaged artifacts, lock toolchain artifacts used to build them, generate an SBOM, and define who may sign or verify updates. The project license and dependency licenses are recorded above; this is not an independent compliance audit.
