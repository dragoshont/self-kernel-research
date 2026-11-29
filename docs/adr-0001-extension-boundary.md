# ADR-0001: Small, enforced kernel contract and bounded extension boundary

- **Status:** Accepted for the experimental 0.1 reference implementation
- **Date:** 2026-11-29
- **Decision owners:** kernel maintainers
- **Implementation status:** partial; the conformance table and unsupported-capabilities list are the authority for what is demonstrated
- **Research basis:** `../Extensible_Kernel_Architecture_Research_2026-11-29.md`, especially sections 1–8 and 12

## Context

The extension problem is not only loading code. A compatible extension must retain its meaning at policy ordering, authorization, cancellation, restart and trust boundaries. Matching function names or JSON shapes cannot establish that a `before` hook still prevents an effect or that a review survives restart. This follows the architectural-mismatch warning in [S03] and the useful-seam principle in [S08].

The first implementation is deliberately small: Mac/Linux local execution, one bounded foreign Pi adapter, and a paired peer-review experiment. Native subprocesses remain trusted native code. The prototype does not establish a host-agnostic plugin standard or an OS sandbox.

## Decision drivers

1. Keep kernel mechanism separate from replaceable policy.
2. Make the supported public interface smaller than the implementation.
3. Distinguish capability requests from host grants.
4. Put authorization before protected effects, with fail-closed required-policy behavior.
5. Own durable obligation and transition state in the kernel.
6. Reject a missing mandatory capability or an unsupported semantic boundary.
7. Make discovery, trust and permission separate decisions.
8. Keep the contract experimental and evidence-driven.
9. Do not describe same-user subprocesses as sandboxed.
10. Evaluate, rather than invent, a portable Wasm runtime.

## Comparison of precedents

### VS Code extension host

**Adopted**

- Pre-execution manifest validation, explicit identity/version/compatibility/runtime placement and lifecycle declarations ([S11], [S12]).
- A supported API boundary rather than access to private kernel session objects ([S13]).
- Experimental versioning instead of a prematurely large stable API ([S14]).

The prototype implements this in `packages/contracts/src/manifest.ts` and `manifest-schema.ts`, with supported interface identifiers in `interfaces.ts`.

**Not inferred**

A separate Node process is not a hostile-code sandbox. VS Code's native extension runtime illustrates why placement isolation and least-privilege confinement are different claims ([S15]). The `rpc-process` runtime in this prototype is therefore classified as `trusted-native`.

**Deferred**

Workspace Trust, a web extension host, install contributions, proposed-API negotiation and hot replacement are outside 0.1.

### LSP reusable protocol seam

**Adopted**

- A narrow, separately versioned seam instead of a contract for every agent-harness feature ([S17]).
- Interface IDs and transport messages are public; host-private representations are not.

The seam is `policy.evaluate.v1`, review, artifact, tool, peer and observation interfaces in `packages/contracts/src/interfaces.ts`. Local calls and newline-delimited JSON-RPC share the same interface identity.

**Not inferred**

The JSON-RPC process protocol is not LSP and is not an industry-standard extension protocol. It is local and experimental. See `packages/kernel/src/rpc.ts`.

### Core QUIC common extension layer

**Adopted**

- Define a common behavior at the boundary and provide a host-specific integration layer rather than assuming unrelated internals are alike ([S08]).
- Require behavioral evidence, because adapters and generated bindings can alter meaning ([S09]).

The common policy interface is implemented in-process, over the RPC transport, and through one bounded Pi adapter. The adapter surface is recorded in `packages/modules/pi-adapter/src/index.ts` and rejects hooks outside that surface.

**Deferred**

No second production harness adapter and no cross-language component binding layer exist in 0.1. Therefore, cross-implementation portability is not established.

### Kubernetes admission control

**Adopted**

- A component can participate in a decision, but the authoritative host applies the protected effect ([S26], [S27]).
- Explicit rejection wins; a required decision failure does not silently become approval.

`ReviewGate` in `packages/kernel/src/gate.ts` owns state, evaluates policy in deterministic order, and performs the transition. A policy module cannot consume approvals or call `advance`.

Long remote review is represented by a durable obligation and blocked run, not a one-request timeout that attempts to cover the entire review duration.

### Out-of-process RPC plugins

**Adopted**

- A narrow local process boundary supports implementation independence and process-crash recovery ([S25]).
- A framed JSON-RPC protocol carries cancellation, deadline, idempotency key and typed errors (`packages/contracts/src/messages.ts`; `packages/kernel/src/rpc.ts`).

**Not adopted**

This does not copy go-plugin's broader feature set. It does not claim gRPC, checksum verification, authenticated RPC transport, cross-network process plugins, or hostile-code isolation.

**Security consequence**

A `rpc-process` executes with ordinary OS authority of the account that spawned it. Classification is `trusted-native`, and activation does not imply confinement.

### Capability-oriented WebAssembly components

**Adopted as a future direction**

- Explicit typed interfaces and imports, with authority attached to imported host functions ([S30]–[S35]).
- The manifest reserves `wasm-component` and `confined-wasm`, but activation fails with `E_UNSUPPORTED_TRUST_CLASS` (`packages/kernel/src/host.ts`).

**Deferred**

There is no custom Wasm loader, no Wasmtime/Extism host and no `confined-wasm` claim. `docs/wasm-evaluation.md` records the selection criteria and why implementation is not inferred from a manifest.

## Decisions

### 1. A versioned, experimental supported surface

Contract 0.1 is identified by `self.kernel` and `self.extension-rpc.v1` (`packages/contracts/src/version.ts`). All six extension points from the research are separately named and direction-tagged. All are experimental; the version is not a stability promise.

`policy.evaluate.v1` accepts either a milestone subject or a tool subject. It returns `allow`, `deny`, or a deferred durable obligation. Observation is structurally distinct and cannot provide policy.

### 2. Mechanism/policy ownership

- The kernel owns runs, snapshots, milestones, obligations, approvals, effects and cancellation.
- Policy modules may allow, deny or request an obligation.
- Review services may return signed results, but they cannot transition the worker's milestone.
- A peer-discovery result is a hint with `trusted: false`, not a connection grant.
- A CLI is another caller of the kernel facade; it has no private bypass path.

### 3. Capability requests are not grants

A manifest requests known capability/scope pairs. `CapabilityBroker` resolves them from host policy and concrete run/reviewer/workspace context. A missing required request prevents activation. Optional missing requests do not prevent activation, but no grant is created.

Every host service checks the resolved grant before touching the protected resource. Wildcards and implicit hierarchy are not part of 0.1.

### 4. Trust classes

| Trust class | Runtime in 0.1 | What is isolated | Claim not made |
|---|---|---|---|
| `trusted-native` | in-process, rpc-process | Process failure or module failure is separated where applicable; dispatch and durable state remain in kernel | No OS-authority isolation; a process is not a sandbox |
| `foreign-adapter` | bounded Pi adapter | The kernel limits the translated hook/data surface | The original foreign host's full semantics and authority are not preserved |
| `confined-wasm` | reserved only | None in 0.1; activation is refused | No sandbox, fuel, memory, filesystem or network confinement is claimed |

### 5. Authoritative ordering and failure behavior

Decision providers are sorted by ascending `priority`, then extension ID. Any policy denial fails the proposal. Required crash, protocol, invalid-result or timeout failure follows the manifest failure action. An authorization module's `deny` action is fail closed; it cannot be treated as optional approval.

A well-formed defer creates a persisted obligation bound to run, milestone, immutable snapshot digest and attempt. Approval delivery is not the transition. `advance` rechecks state, role, expiry, current binding and consumed-approval state inside the durable transition.

### 6. Cancellation

Every invocation gets an `AbortSignal` and deadline. In-process calls are raced against cancellation; the RPC transport sends a cancellation notification. Queue cancellation removes a queued invocation without executing it. Cancellation prevents a protected effect when it occurs before the effect boundary.

Once an external tool executor has begun an effect that cannot itself be cancelled, the kernel cannot prove rollback or non-continuation. 0.1 therefore does not claim reversible external effects. Executor implementations must accept and honor cancellation if they perform long-running work; that is recorded in the evidence limits.

### 7. Durable review and authenticated peers

The worker persists review obligations, dispatch state, signed approvals and idempotent transitions in SQLite. A review result carries run, milestone, snapshot digest, attempt, authenticated reviewer identity and task ID. Verification uses a pinned certificate-derived key ID and an ES256 JWS.

Discovery hints are always untrusted. Pairing pins certificate fingerprint, SPIFFE URI and authorized roles. mTLS authenticates the channel; role/permission checks authorize the action; artifact retrieval is mTLS-protected and rechecks file digests.

The module is a **peer-review adapter inspired by A2A**, not evidence of full A2A conformance [S39]. It uses a deliberately small custom task API described by `docs/two-kernel-demo.md`.

### 8. Foreign-plugin adaptation

The Pi adapter supports only `session:start`, `tool:before` and `tool:after`. A `tool:before` veto is translated before the kernel tool effect. `message:transform`, `tool:replace` and `stream:chunk` fail activation; they are not downgraded.

This establishes source reuse through a bounded adapter, not equivalence to the original Pi host. A native-host comparison and physical Mac/Linux runs are required before a stronger portability claim.

## Alternatives rejected for 0.1

- **Large all-harness plugin API:** contradicts the focused-seam lesson and would stabilize too much too early.
- **Manifest self-granting or ambient trust:** violates separation of request and authority.
- **Observation hooks as authorization:** a metrics sink could fail open without an authorization contract.
- **Callback-only pending review:** loses obligations on process restart.
- **Treating every RPC subprocess as a sandbox:** false given same-user OS authority.
- **Custom Wasm runtime:** replaces maintained runtimes before evaluating Wasmtime and Extism.
- **Automatic peer discovery trust:** confuses candidate discovery with authenticated pairing and roles.
- **A review result not bound to attempt/digest/task:** permits stale and replayed approvals.

## Consequences

### Positive

- Required behavior is visible in a small manifest and capability model.
- Denial, defer and approval are enforceable at the protected boundary.
- Pending reviews and completed effects survive kernel restart.
- Unsupported semantics and missing grants fail explicitly.
- Trusted native, foreign adapter and reserved confined-Wasm classes are not conflated.
- The architecture leaves model, peer transport and runtime placement replaceable.

### Costs and limitations

- The prototype has no OS hostile-code isolation, marketplace, update framework or signing service.
- Native modules inherit kernel/account authority.
- The A2A-inspired wire API is custom. Native Pi evidence covers one headless veto extension; Mac/Linux results cover the recorded digest and environments. Current physical review/restart used mTLS over SSH-forwarded loopback.
- A manually paired self-signed certificate model is not SPIRE and needs explicit rotation/revocation procedures.
- Polling signed results is simple and durable but is not a full remote task protocol.
- Large stable APIs and hot reload are intentionally deferred until more implementations exercise 0.1.

## Compliance and evidence

- Executable row mapping: `docs/conformance.md`
- Claims: `docs/claim-to-evidence.md`
- Unsupported capabilities: `docs/unsupported.md`
- Contract details: `docs/contract.md`
- Wasm decision input: `docs/wasm-evaluation.md`
- Standards/framework overlap: `docs/comparison-existing-standards.md`

Passing tests demonstrate the prototype's named mechanism on the recorded environment. They do not prove a semantic review is correct, every extension is portable, or the prototype is secure against a malicious same-user native module.
