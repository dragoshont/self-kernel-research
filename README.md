# Self-kernel research and evidence

What can an agent kernel enforce when extensions fail, reviewers disconnect, or approvals are replayed? This repository holds the original charter, design decisions, and execution records for the [TypeScript reference implementation](https://github.com/dragoshont/self-kernel).

Start with the [platform results](docs/platform-evidence.md), [physical restart record](evidence/physical-mac-linux/2026-11-29-run2/latest.json) (earlier revision, historical), or [adversarial review](docs/adversarial-review.md). Code paths such as `packages/`, `scripts/`, and `Dockerfile.linux` refer to the implementation repository.

## Contents

- [`RESEARCH.md`](RESEARCH.md) — original 2026-11-29 research charter.
- [`PLAN.md`](PLAN.md) — deliverables, owners and acceptance checks.
- [`docs/adr-0001-extension-boundary.md`](docs/adr-0001-extension-boundary.md) — extension boundary and precedent analysis.
- [`docs/comparison-existing-standards.md`](docs/comparison-existing-standards.md) — overlap with ACP, AHP, A2A, VS Code, LSP, Core QUIC, Kubernetes, RPC plugins and Wasm components.
- [`docs/wasm-evaluation.md`](docs/wasm-evaluation.md) — Wasmtime/Component Model versus Extism evidence plan and reasons for deferral.
- [`docs/provenance.md`](docs/provenance.md) — license, pinned revisions and upstream dependency record.
- [`docs/platform-evidence.md`](docs/platform-evidence.md) — Darwin, native Linux, Docker, native Pi and physical restart results.
- [`docs/adversarial-review.md`](docs/adversarial-review.md) — contract findings, the post-publication 2026-11-30 refresh, the Experiment A audit, A/B/C acceptance criteria, and the Phase 3 installed-CLI and two-machine results.
- [`docs/experiment-report.md`](docs/experiment-report.md) — analyst handoff report: decisions, charter coverage, direct-LAN diagnostics and acceptance boundaries.
- [`docs/presentation-evidence.md`](docs/presentation-evidence.md) — conference claims, recording-friendly demo and the remaining assignment gaps.
- [`evidence/`](evidence/) — sanitized machine-readable evidence, including the physical Mac↔Linux run.

## Evidence discipline

Every claim is tied to a source digest, command/test, environment and transport profile:

- Current source digest: `76085a7084ddc239e901f6cce3348959aa12eac1487bf681db2ad0643b97d9ba` (2026-12-01; A3, B3, B4 and C also name implementation revision `fae49f8`). This supersedes `ce4249fc42245852bfbbf1eb0f2f1e581a336c2b562f884fe7078ff6d83701b5` (the prior 2026-12-01 publication), `dfa1a147cf5ef589b1be89b55991daaef1e6ba1be0b27a2c1f67cca1fafd7a44`, the earlier 2026-11-30 refreshes (`385c09b7…`, `939f0fa4…`, `e7f87119…`, `cad80272…`), and the 2026-11-29 paired run (`d70f4dae…`).
- historical physical digests: run 1 `e04fda57…`; restart run 2 `d70f4dae…`. See the [record for each run](docs/platform-evidence.md#physical-mac--linux-run).
- physical path boundary: native Mac and Linux kernel processes over SSH-forwarded loopback, not direct LAN and not Kubernetes.

The Pi comparison covers one pinned, headless veto extension. The physical run used SSH-forwarded mTLS; the direct-LAN probe timed out. Full A2A/ACP/AHP interoperability, Wasm confinement, marketplace/update integrity, native-code isolation, and review semantic correctness remain outside the evidence.

## License

Apache-2.0. See [LICENSE](LICENSE). The external research citations were not independently re-verified in this workspace; consult the citations listed in the research document.
