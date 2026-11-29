# Comparison with existing standards and frameworks

This is a desk comparison of the open harness kernel prototype against the research document; it is not an independent standards audit. Only the prototype's own tests count as executed evidence; the research document's claims are taken as stated. Date: 2026-11-29.

## Comparison table

| System | What it standardises | Overlap with this prototype | What it does NOT cover here | Evidence status |
| --- | --- | --- | --- | --- |
| ACP | Standardized interaction between coding agents and clients, including editor integration [S40] | No direct implementation; candidate client-facing integration only. Nearest surfaces: `packages/contracts/src/interfaces.ts` (`observation.emit.v1`, `peer.service.v1`); no ACP module under `packages/modules/` | Portable internal policy plugins; gate enforcement; capability grants | Research claim [S40]; no prototype code; not independently verified |
| AHP | Authoritative session state, ordering, synchronization, reconnection and multiple clients [S41] | Durable state and owned transitions: `packages/kernel/src/gate.ts` `ReviewGate`; state held in the kernel store | The particular agent loop and harness are deliberately left open by AHP doctrine [S41]; no AHP protocol implemented | Research claim [S41]; prototype state code present; not independently verified |
| VS Code Agent Host | A dedicated process for sessions and harness adapters, with local and remote operation [S42] | `packages/kernel/src/host.ts` `ExtensionHost` (in-process + rpc-process); `packages/kernel/src/rpc.ts` `ChildProcessTransport` | Persistent multi-harness sessions across hosts; this host is single-kernel | Research claim [S42]; process transport present; not independently verified |
| Microsoft Agent Framework Harness | Composition of chat clients, pipelines, context providers, approvals, middleware and bounded looping [S43] | Approvals/gates: `packages/contracts/src/interfaces.ts` (`policy.evaluate.v1`, `tool.execute.v1`); `packages/kernel/src/gate.ts` `ReviewGate` | Chat clients, pipelines, context providers, bounded looping as a framework | Research claim [S43]; gate/approval code present; not independently verified |
| A2A | Agent discovery information and agent task interaction using an open protocol [S39] | `packages/modules/peer-a2a/` (`identity.ts`, `transport.ts`, `service.ts`); `packages/contracts/src/interfaces.ts` `peer.service.v1`; `packages/contracts/src/capabilities.ts` `peer.discover`/`peer.connect` | Local extension permissions and gate semantics [S39] | Research claim [S39]; loopback tests pass in both current records; one historical physical Mac↔Linux review/restart is recorded through SSH-forwarded loopback; full A2A protocol conformance is not claimed |
| VS Code extension host | Manifest-declared identity/version/compatibility/contributions/activation/entry points/dependencies; stable vs proposed APIs; runtime placement; workspace trust [S11]-[S16] | `packages/contracts/src/manifest.ts` `validateManifest`; `packages/contracts/src/manifest-schema.ts`; `packages/contracts/src/capabilities.ts` `CAPABILITY_REGISTRY`; `packages/kernel/src/host.ts` `registerModule`/`registerProcess`/`activate` | VS Code's full API surface, web extension host, DOM isolation; native host has editor's permissions, so not a least-privilege sandbox [S15] | Research claims [S11]-[S16]; manifest/capability tests pass on both current Darwin and Linux records; no VS Code-host interoperability claim |
| LSP | Common JSON-RPC protocol between language servers and editors; latest spec version 3.18 [S17] | Versioned interface ids in `packages/contracts/src/interfaces.ts` `INTERFACE_REGISTRY`; `packages/kernel/src/rpc.ts` carries process transport | Language intelligence; reuse of language servers; this prototype standardises a milestone-policy/review seam, not a language protocol | Research claim [S17] (version 3.18); versioned interfaces + RPC transport present; not independently verified |
| Core QUIC | Common extension layer integrated into quiche and quinn so the same generic plugin code extends both; shared representations [S08] | `packages/contracts/src/interfaces.ts` `INTERFACE_REGISTRY` is the common contract surface; `packages/kernel/src/host.ts` dispatches by interface id | Network transport, QUIC plugins, cross-implementation host integration; kernel is local-only | Research claim [S08]; contract layer present; not independently verified |
| Kubernetes admission control | Admission webhooks called while deciding whether to admit a request; timeouts and error handling; explicit rejection [S26][S27] | `packages/kernel/src/gate.ts` `ReviewGate` proposes milestone, collects policy decisions, denies on any authorization-module denial; mandatory reviewer failure does not become approval | Kubernetes API server, network webhooks, admission timeouts (long reviews are asynchronous with a blocked transition) | Research claims [S26][S27]; gate tests pass on both current Darwin and Linux records; no Kubernetes deployment evidence |
| RPC/plugin processes | HashiCorp go-plugin: subprocesses over RPC including gRPC, cross-language, bidirectional, checksums, optional TLS; documented for local reliable communication [S25] | `packages/kernel/src/rpc.ts` `ChildProcessTransport`; `packages/kernel/src/host.ts` `registerProcess` (rpc-process runtime, trusted-native); `packages/contracts/src/manifest.ts` `RuntimeSpec` rpc-process | OS-level confinement of subprocesses; gRPC/TLS/checksums as in go-plugin [S25]; rpc-process here has same-user OS authority | Research claim [S25]; RPC process code present; not independently verified |
| Wasm components | WebAssembly Component Model, WIT typed interfaces, WASI 0.3.2 stable with native async; Wasmtime isolation and budgets; Extism manifest/host functions [S30]-[S35] | `packages/contracts/src/manifest.ts` `RuntimeSpec` wasm-component (confined-wasm, runtime wasmtime\|extism); `packages/kernel/src/host.ts` `activate()` throws `E_UNSUPPORTED_TRUST_CLASS` for wasm-component | Any actual Wasm runtime, component loading, or sandbox; confined-wasm is declared but not implemented | Research claims [S30]-[S35]; prototype declares but does not implement; not independently verified |

## How to read the Overlap column

Each cell names the concrete prototype artefact that covers part of the standard's concern. Paths are relative to the repository root. Where no file is named, the prototype does not implement that concern.

## Prototype artefacts referenced

- `packages/contracts/src/interfaces.ts` — `INTERFACE_REGISTRY`, `INTERFACE_CAPABILITY`, `PolicyDecision`, `SnapshotRef`, `ReviewResultPayload`.
- `packages/contracts/src/manifest.ts` — `validateManifest`, `ExtensionManifest`, `RuntimeSpec`.
- `packages/contracts/src/manifest-schema.ts` — JSON schema compiled by `validateManifest`.
- `packages/contracts/src/capabilities.ts` — `CAPABILITY_REGISTRY`, `grantCovers`, `CapabilityGrant`, `CapabilityRequest`.
- `packages/kernel/src/types.ts` — `KernelModule`, `HostOptions`, `ArtifactPort`, `ReviewPort`, `ModuleServices`.
- `packages/kernel/src/gate.ts` — `ReviewGate` (`proposeMilestone`, `submitReview`, `advance`).
- `packages/kernel/src/host.ts` — `ExtensionHost` (`registerModule`, `registerProcess`, `activate`, `invoke`).
- `packages/kernel/src/rpc.ts` — `ChildProcessTransport`.
- `packages/modules/peer-a2a/` — `identity.ts`, `transport.ts`, `service.ts`.
- `packages/modules/pi-adapter/` — foreign-adapter module for a pinned Pi extension.
- `packages/modules/review-policy/` — policy module (classification authorization).

## Evidence status key

- `Research claim [Sxx]`: statement taken from the research document; not independently verified in this session.
- `Prototype code present`: the named file/symbol exists in `packages/`; it was not necessarily executed here.
- `Recorded evidence`: the named behavior was executed in the current paired Darwin/Linux records, or is explicitly labeled a historical physical record with its own source digest.

## Where this prototype is genuinely narrower

- It standardises a milestone-review gate and capability broker, not a general plugin ecosystem or marketplace.
- It runs trusted-native modules (in-process or same-user RPC process); it has no verified OS-level sandbox for hostile code.
- It covers one foreign-plugin adapter path (a pinned Pi extension) with a deliberately bounded compatibility profile, not arbitrary host APIs.
- It targets a Mac/Linux two-machine review scenario, not browser, embedded, or multi-host sessions.
- It declares but does not implement confined-wasm (`packages/kernel/src/host.ts` refuses activation).

## Where existing work already does more

- VS Code provides a mature manifest, runtime placement, proposed-API lifecycle and extension host [S11]-[S16].
- LSP provides a widely implemented cross-editor protocol (version 3.18) [S17]; this prototype has no such broad interoperability.
- A2A provides an open agent task and discovery protocol [S39]; this prototype uses it only as a peer seam.
- Kubernetes admission control provides production-grade webhook enforcement with timeouts and error policies [S26][S27].
- Microsoft Agent Framework Harness and VS Code Agent Host already compose harnesses/sessions with approvals and adapters [S43][S42].

## Per-system notes

### ACP

No ACP adapter exists in `packages/`. The research identifies ACP as a candidate client-facing integration only [S40]. Any claim that this prototype speaks ACP would be unsupported.

### AHP

The prototype owns durable state and transitions (`packages/kernel/src/gate.ts`), which overlaps AHP's concern for authoritative session state [S41]. It does not implement AHP's doctrine or protocol; AHP deliberately leaves the agent loop and harness open [S41].

### VS Code Agent Host

`packages/kernel/src/host.ts` runs in-process modules and RPC processes in one kernel. The research presents VS Code Agent Host as prior art for dedicated session/harness processes with local and remote operation [S42]; this prototype has not demonstrated remote or multi-harness sessions.

### Microsoft Agent Framework Harness

The prototype provides approvals and gates, not a compositional harness framework. The research lists chat clients, pipelines, context providers, approvals, middleware and bounded looping as existing capabilities [S43]; only the approval/gate part is present here.

### A2A

`packages/modules/peer-a2a/` implements peer discovery, identity and transport for review tasks. A2A's scope is agent discovery and task interaction [S39]; local extension permissions and gate semantics remain this prototype's own concern [S39].

### VS Code extension host

Manifest validation and capability scoping in `packages/contracts/src/manifest.ts` and `packages/contracts/src/capabilities.ts` mirror VS Code's declared-surface idea [S11]. The research notes the native extension host has the editor's permissions [S15], so a separate process is not by itself a least-privilege sandbox.

### LSP

Versioned interface ids in `packages/contracts/src/interfaces.ts` echo LSP's focused-protocol seam [S17]. The research cites version 3.18 as the latest LSP specification [S17]; this prototype has no LSP implementation or cross-editor interoperability.

### Core QUIC

The shared `INTERFACE_REGISTRY` is this prototype's analogue of a common extension layer [S08]. The research's Core QUIC work integrates such a layer into quiche and quinn [S08]; this prototype has no networking or QUIC code.

### Kubernetes admission control

`ReviewGate` enforces that a missing or failed mandatory reviewer does not become approval, mirroring the research's reading of admission webhooks [S26][S27]. The research cautions against copying short admission timeouts for long agent reviews [research section 4].

### RPC/plugin processes

`packages/kernel/src/rpc.ts` and `registerProcess` provide a local trusted-native RPC process. The research's HashiCorp go-plugin supports cross-language RPC with checksums and optional TLS but is documented for local reliable communication [S25]; it is not a network plugin protocol.

### Wasm components

The manifest declares a `wasm-component` runtime, but `packages/kernel/src/host.ts` refuses to activate it. The research treats the Component Model and Wasmtime as a credible future format, with WASI 0.3.2 stable [S30], and Extism as an existing platform to evaluate [S34].

## Open questions we did not answer

- Whether existing agent harnesses (Copilot CLI, OpenCode, Pi) can enforce the desired behavior — empirical, per research sections 2 and 10.
- Whether confined-wasm can be implemented with Wasmtime or Extism and meet budgets — not decided; evaluate first (research section 11).
- Whether ACP or AHP client integration fits this kernel's scope — deferred for evaluation (research section 11).
- Whether native subprocesses can be confined at OS level — not implemented; claims must match evidence.
- Whether the foreign-plugin adapter preserves semantics across all edge cases — needs differential tests [S09].
- Whether remote review independence is procedural only — LLM assessment quality is separate from procedural compliance (research section 8).

## Method and limits

This document compares the research document's descriptions with files present in `packages/`. It does not reproduce or verify the research document's external sources. Details of an external standard beyond the research document: not verified. Prototype tests were executed in the paired Darwin and native-Linux records at source digest `5653d410…f795`; the physical Mac↔Linux run is a separately labeled historical digest. External standards and native Pi-host behavior were not independently reproduced.

Citations were not independently re-verified in this session.
