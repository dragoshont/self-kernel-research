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

- Current source digest: `8568929193fc6dc1dcbe960670cff1b7025da21859f0ffc7aa7f7be1d84fc374` (2026-12-02; source implementation `c514ae2`). Live B6 and the independent-host follow-up name their own evidence revisions `d97038a` and `c514ae2` respectively. This supersedes the prior `96aa6d5d…`, `92b3e873…` and `76085a7…` platform lines, earlier 2026-11 refreshes, and the 2026-11-29 paired run (`d70f4dae…`).
- historical physical digests: run 1 `e04fda57…`; restart run 2 `d70f4dae…`. See the [record for each run](docs/platform-evidence.md#physical-mac--linux-run).
- physical path boundary: native Mac and Linux kernel processes over SSH-forwarded loopback, not direct LAN and not Kubernetes.

The Pi comparison covers one pinned, headless veto extension. The physical run used SSH-forwarded mTLS; the direct-LAN probe timed out. Full A2A/ACP/AHP interoperability, Wasm confinement, marketplace/update integrity, native-code isolation, and review semantic correctness remain outside the evidence.

## License

Apache-2.0. See [LICENSE](LICENSE). The external research citations were not independently re-verified in this workspace; consult the citations listed in the research document.
