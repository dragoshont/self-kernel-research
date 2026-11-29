# Wasm plugin runtime evaluation: Wasmtime/Component Model versus Extism

- **Status:** desk evaluation only; no runtime embedded
- **Date:** 2026-11-29
- **Basis:** research document sections 5, 11 and 12 plus the prototype manifest/host code
- **Decision:** defer implementation; do not present `confined-wasm` as available

## Scope and method

This evaluation asks what evidence would be needed to choose a Wasm plugin backend for the reference kernel. It does not benchmark, install or independently verify a runtime. Source limitations and unexecuted checks are stated instead of inferred.

The research identifies Wasmtime and the WebAssembly Component Model as one direction, and Extism as an existing plugin platform worth testing ([S30]–[S35]). The decision must preserve the kernel's behavioral contract: typed calls alone do not specify review authority, cancellation, ordering or durable state ([S31]).

## What the research says the options contribute

### Component Model, WIT and Wasmtime

The research describes the Component Model and WIT as a typed, language-neutral component/interface direction ([S30], [S31]). It identifies isolated WebAssembly memory and explicit imported operations as important boundaries, and notes that Wasmtime execution can be interrupted using fuel or epochs ([S32], [S33]). That makes a direct host a plausible future fit where the kernel controls imported host functions.

The research also records tradeoffs: behavior still must be tested across binding implementations [S09], fuel has determinism/platform caveats [S33], and a restricted guest does not automatically bound work inside a powerful host callback [S33].

### Extism

The research presents Extism as an existing plugin platform with a manifest for plugin code, memory, permitted network hosts and filesystem mappings ([S34]). It specifically calls attention to the authority difference between an empty allowlist and `null` [S34]. Extism host functions are kernel-defined application operations and therefore remain part of the kernel's security boundary [S35].

Reusing Extism's loader and manifest machinery is a reason to evaluate it before implementing an exchange convention, guest SDK or memory format from scratch.

### Splicer as related research

The Splicer item suggests typed, portable, permissioned instrumentation using WebAssembly components, but the research reviewed only an indexed abstract and did not reproduce performance or production suitability ([S10]). It is a direction, not a runtime-selection result.

## Comparison criteria

| Criterion | Direct Component Model + Wasmtime embedding | Extism | Prototype consequence |
|---|---|---|---|
| Typed extension interfaces | Native WIT-oriented direction; research says WIT describes interfaces/imports/exports [S31] | Existing plugin/host-function model to map to the kernel contract [S34][S35] | Both need an explicit mapping to `policy.evaluate.v1` and call context |
| Explicit authority | Imported functions and WASI filesystem capability model [S32] | Manifest network/filesystem permissions plus exposed host functions [S34][S35] | Default-deny host policy must create grants independently of extension config |
| Cancellation | Fuel/epochs described for guest computation [S33] | Must be verified for blocking guest calls and host callbacks; not established here | Required: bounded deadline and proof no late protected effect occurs |
| Process/thread exhaustion | Runtime-supported isolation must be tested | Runtime-supported isolation must be tested | `maxConcurrentDecisions` is host-side and not a guest-memory guarantee |
| Memory control | Runtime configuration and limits are implementation evidence to collect | Manifest memory configuration exists [S34] | 0.1 explicitly rejects `maxMemoryBytes`; no memory accounting is implied |
| Host function boundary | Kernel explicitly defines imports | Kernel explicitly defines host functions [S35] | Capability checked on every artifact/review/peer/clock operation |
| Portability | Component interface reuse is a goal [S30] | Platform/SDK availability must be tested | Same component and traces on Mac and Linux required |
| Async review | WASI 0.3 native async noted by research [S30] | Must be tested against current implementation | Deferred review may return a durable obligation rather than hold the guest call |
| Adapter burden | Kernel writes WIT binding and component host integration | Kernel maps manifest and host function calls to an existing platform | Both are bounded prototypes; no custom loader merely to match paper claims |
| Failure containment | Requires execution/evidence; subprocess separation not implied | Requires execution/evidence | A module crash must be distinguishable from an authority approval |
| Signature/provenance | Not provided solely by component typing | Not provided solely by plugin manifest | Artifact signing and update integrity remain separate concerns |

## Security and authority findings

1. A Wasm guest sandbox reduces accessible imports, but an overpowered host function can negate that boundary.
2. A manifest request must still be an input to the kernel's grant policy. It cannot authorize its own filesystem, network or peer access.
3. `artifact.read`, `peer.connect`, `review.request`, `tool.execute` and observation must be represented as distinct host capabilities. A single ambient “host service” import would make scope checking less auditable.
4. Cancellation must cover guest execution, queued work and any asynchronous host operation. A cancelled host callback cannot be allowed to complete a protected effect later.
5. Result payloads remain untrusted after leaving the sandbox; the review binding must be checked in the kernel boundary [S07].
6. The guest runtime does not make provenance, publisher identity or safe update policy true. Those concerns remain separate ([S37], [S38]).

## Prototype gaps

`packages/contracts/src/manifest.ts` can declare a `wasm-component` runtime with `wasmtime` or `extism`. `packages/kernel/src/host.ts` intentionally rejects activation with `E_UNSUPPORTED_TRUST_CLASS`.

Currently unsupported:

- component/plugin loading;
- WIT or Extism binding generation;
- memory/fuel/epoch enforcement;
- WASI permission mapping;
- network/filesystem allowlists;
- host function capability scopes;
- guest crash/cancellation isolation evidence;
- Mac/Linux portability evidence;
- untrusted output validation test through the Wasm boundary;
- native adversarial or resource-exhaustion experiment.

## Evidence required before selecting a runtime

A selection experiment should implement the same minimal module in both candidate integrations, if supported, with identical canonical policy requests and trace assertions.

Required tests:

1. `allow`, `deny`, malformed result and `defer` for a milestone.
2. Missing required capability prevents activation.
3. A snapshot read outside the granted run fails.
4. Concurrent calls obey the configured limit and queue bound.
5. A deadline cancels guest work and prevents a late result from changing state.
6. A host callback blocks and aborts without orphaning a protected effect.
7. Memory/fuel/epoch limits are exceeded and produce a stable error/evidence record.
8. Exact network and filesystem permissions: empty, absent and explicitly denied policy are distinct and fail safely.
9. The same component artifact runs on Mac and Linux with equivalent protected-effect traces.
10. Invalid or forged guest output does not satisfy the review gate.
11. Dependency locks, artifact digests, licenses and runtime versions are recorded.
12. Startup, decision latency, end-to-end review latency and memory consumption are measured separately.

No test above is claimed as executed in this prototype.

## Decision

**Defer Wasm runtime implementation for 0.1.** The current `confined-wasm` label is reserved, not active.

### Why not direct embedding now?

It would add WIT/toolchain bindings, guest execution and host capability semantics before there is evidence that the kernel's contract is stable. The reference gate, peer flow and bounded adapter are already enough to exercise the core mechanisms.

### Why not Extism now?

Extism reduces implementation work and is explicitly worth evaluating, but a manifest alone does not prove cancellation, Mac/Linux support, permission scope equivalence or host-function containment for this contract. The kernel needs measured evidence first.

### Re-entry condition

Reconsider after all local 0.1 conformance rows are green, a non-Wasm extension is exercised by at least two host implementations, and the evidence experiment above can be run on both target platforms. Select the runtime that most clearly satisfies the exact host-function and cancellation requirements, not the one with the easiest loading demo.

## Claim boundary

Supported claim: the architecture has a place for Wasm and refuses unsupported activation instead of silently treating it as trusted native.

Unsupported claim: any component is portable, sandboxed, memory-bounded, cancellable or capability-confined by this prototype. Those statements remain unverified until executable evidence exists.
