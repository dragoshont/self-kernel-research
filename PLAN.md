# Execution plan — reference kernel prototype

Source: [`RESEARCH.md`](RESEARCH.md) (§12 assignment).

Repository note: file paths such as `packages/…`, `scripts/…`, `Dockerfile.linux`, `docs/contract.md` and `docs/conformance.md` refer to the implementation repository [dragoshont/self-kernel](https://github.com/dragoshont/self-kernel); research artifacts live here.

## Ownership actually used

- **MAI Code 2 (lead/integrator):** contracts, mechanism, review gate, authenticated peer integration, CLI, ADR, contract/evidence reconciliation.
- **Local Qwen `local-omlx/Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP` (Q5e WLSRefit, MTP):** bounded budget primitives/tests and adapter-edge conformance tests only. Results were reviewed and integrated by MAI; unsafe adapter gaps were fixed rather than accepted.
- **OpenCode Beam (free):** bounded observability module/tests and an initial standards-comparison draft. MAI reconciled it to current executed evidence.
- **Planned independent OpenCode reviewer:** bounded read-only audit against §12 and the claim register; no authority to alter the core.
- **No `Q6` model.** An early draft mislabeled the local Qwen above as "Q6"; it was always the Q5e WLSRefit MTP model shown here. No separate Q6 model was exposed, configured or used, and no Q6 claim is implied.

Delegated tasks were isolated to explicit files/interfaces and required local tests. No delegated result was treated as platform or security evidence without integration review.

## Deliverables and status

| # | Deliverable | Status / acceptance evidence |
|---|---|---|
| D1 | ADR comparing VS Code, LSP, Core QUIC, Kubernetes admission, RPC and Wasm | Written: `docs/adr-0001-extension-boundary.md` |
| D2 | Contract: interfaces, manifest, grants, trust, lifecycle, order, cancellation, failure | Written: `docs/contract.md`; implemented under `packages/contracts` |
| D3 | Kernel mechanism and durable gate | Implemented; C09-03/05/06/07/08/09/10/11 tests |
| D4 | Mandatory review policy | Implemented under `packages/modules/review-policy` |
| D5 | Authenticated peer module | Paired local runs and a current-source Mac–Linux review and pending restart over SSH-forwarded mTLS |
| D6 | Bounded pinned Pi adapter | Pi 1.7.0 and the adapter ran one byte-identical upstream extension; denial reason, allowed call and effect count match in the headless profile |
| D7 | §9 conformance mapping | `docs/conformance.md`; every row has executed/partial/not-executed status |
| D8 | Claim/evidence and unsupported list | `docs/claim-to-evidence.md`, `docs/unsupported.md` |
| D9 | Wasmtime/Extism evaluation | `docs/wasm-evaluation.md`; implementation intentionally refused |
| D10 | ACP/AHP/framework comparison | `docs/comparison-existing-standards.md` |
| D11 | Linux path | Native Linux and Docker/Alpine executions recorded separately, with runtime measurements |

## Evidence checkpoints

1. `npm run typecheck` — implementation/declarations compile.
2. `npm test` — row-tagged unit/integration suite is rerun after final reconciliation.
3. `npm run demo -- --state-dir .demo-run` — local two-logical-kernel mTLS review/veto demo executes on the recorded Darwin and native Linux runtimes.
4. The [adversarial review](docs/adversarial-review.md) checks design-to-code gaps and claim overreach against the original charter.
5. Final report distinguishes `PASSED — local`, `PARTIAL`, and `NOT EXECUTED`.

## Intentional non-goals

Hot reload, hostile native-code sandbox, marketplace, automatic peer install, whole-session migration, confined-Wasm runtime, real SPIRE, signed distribution/TUF updates, native Pi-host equivalence, general Mac/Linux parity, and production physical-network operation.

These remain visible in `docs/unsupported.md`; no mechanism is added merely to fill a row.
