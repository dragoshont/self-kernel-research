# Self-kernel research corpus

Companion documentation and evidence for the experimental kernel reference in [dragoshont/self-kernel](https://github.com/dragoshont/self-kernel).

This repository keeps the research charter, architecture decision record, standards and Wasm evaluations, provenance notes, platform history and physical evidence. Canonical source code, conformance tests, contract and operational reproduction commands live in the implementation repository. Code-style paths inside these documents (`packages/…`, `scripts/…`, `Dockerfile.linux`, `docs/contract.md`, `docs/conformance.md`) refer to [dragoshont/self-kernel](https://github.com/dragoshont/self-kernel).

## Contents

- [`RESEARCH.md`](RESEARCH.md) — original 2026-11-29 research charter.
- [`PLAN.md`](PLAN.md) — deliverables, owners and acceptance checks.
- [`docs/adr-0001-extension-boundary.md`](docs/adr-0001-extension-boundary.md) — extension boundary and precedent analysis.
- [`docs/comparison-existing-standards.md`](docs/comparison-existing-standards.md) — overlap with ACP, AHP, A2A, VS Code, LSP, Core QUIC, Kubernetes, RPC plugins and Wasm components.
- [`docs/wasm-evaluation.md`](docs/wasm-evaluation.md) — Wasmtime/Component Model versus Extism evidence plan and reasons for deferral.
- [`docs/provenance.md`](docs/provenance.md) — license, pinned revisions and upstream dependency record.
- [`docs/platform-evidence.md`](docs/platform-evidence.md) — current paired Darwin/Linux records and historical physical run.
- [`docs/adversarial-review.md`](docs/adversarial-review.md) — contract findings, fixes and remaining gaps.
- [`evidence/`](evidence/) — sanitized machine-readable evidence, including the physical Mac↔Linux run.

## Evidence discipline

Every claim is tied to a source digest, command/test, environment and transport profile:

- current paired source digest: `5653d41070cb30ab6030d78127364ea8582189e27e1fb484e3080f5a09a5f795`;
- historical physical digest: `e04fda57c8c22ada4a08a68bf4f5a3acdaa40ba2da9674895fa062eb4fbc0d10`;
- physical path boundary: native Mac and Linux kernel processes over SSH-forwarded loopback, not direct LAN and not Kubernetes.

The corpus does not claim full A2A/ACP/AHP conformance, native Pi-host equivalence, confined Wasm, marketplace/update integrity, OS isolation, or review semantic correctness.

## License

Apache-2.0. See [LICENSE](LICENSE). The external research citations were not independently re-verified in this workspace; consult the citations listed in the research document.
