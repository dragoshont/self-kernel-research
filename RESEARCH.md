# Extensible software architecture: research for the open harness kernel

**Research date: 29 November 2026 · Prepared for Dragos**

## Main conclusion

There is a substantial body of work we can reuse. The proposed kernel belongs to an established family of designs: small application cores with explicit extension points, ports and adapters, capability-based access, and components communicating through versioned contracts. Mature systems provide different parts of the answer. None of the examples reviewed is a complete template for this particular agent kernel.

The most useful combination is:

- **VS Code and Eclipse** for extension contracts, manifests and lifecycle.
- **LSP and Core QUIC** for reuse across independently implemented hosts.
- **Browser extensions and WebAssembly** for constrained authority.
- **HashiCorp’s plugin system** for components running outside the host process.
- **Kubernetes admission controls** for decisions that the host actually enforces.
- **SPIFFE, Sigstore and TUF** for separate identity, provenance and update concerns.

These are precedents, not a proposed dependency list. We should adopt their relevant ideas selectively.

For this project, the central design question is: **What must every conforming kernel guarantee so that an extension can retain its meaning when its platform, model or host implementation changes?** A plugin that loads successfully has passed only the first part of that test.

The research supports building a reference kernel and a tested compatibility contract. It does not establish that existing agent harnesses cannot enforce the desired behavior. That remains an empirical question for the Copilot CLI, OpenCode and Pi experiments.

## Scope and evidence

This investigation covers academic foundations, modern implementation approaches, mature extension ecosystems, security and the implications for our existing demonstration plan. It is an architecture study, not a security audit or a measurement of the proposed implementation.

The source catalogue contains 43 papers, original articles and official documentation pages. Some papers were available as full manuscripts, while others were assessed through their official publication abstracts. The 2026 Splicer item is a recent preprint assessed from its indexed abstract, not a verified reproduction of its results. Documentation describes intended or documented behavior. It is not independent evidence that implementations are free of defects.

The recommendations below are explicitly proposals for our system. The examples and precedents are separately sourced. Current version statements refer to the research date.

## 1. Clarify what we are trying to standardize

Several different kinds of extensibility are involved:

| Boundary | What can vary | What needs to remain consistent |
| --- | --- | --- |
| Application core → extension | Policy, tool, model connector, reviewer workflow | Interface and behavior of the extension point |
| Kernel → platform | Mac, Linux, browser, possibly an embedded device | Supported platform profile and observable contract |
| Host → foreign plugin adapter | An existing Pi or OpenCode plugin | The supported portion of its original host API |
| Kernel → another kernel | Discovery, credentials, transport, remote services | Peer identity, task semantics and authorization |
| Client → running agent | CLI, editor, browser interface | Session and interaction protocol |
| Model connector → model | Provider, streaming format, modality | The capabilities the kernel can safely rely on |

These boundaries should not be collapsed into one universal plugin interface. A peer protocol does not define the local extension ABI. A manifest does not enforce permissions. A common message format does not establish equivalent scheduling or cancellation.

A useful vocabulary is:

- **API:** the callable interface.
- **ABI:** how compiled components exchange calls and data.
- **Protocol:** messages exchanged across a boundary.
- **Manifest:** declarations about an extension and its requirements.
- **Behavioral contract:** ordering, authority, errors, cancellation and state changes.
- **Conformance suite:** executable evidence that an implementation meets a specified contract.
- **Profile:** an explicitly bounded set of capabilities an implementation supports.

For the presentation, “common kernel contract” should mean the last three as well as the API.

## 2. Theoretical foundations worth reading

### Information hiding and designing for change

David Parnas’s 1972 modularity paper argues for decomposition around design decisions that should be hidden from other modules. This is a better starting point than splitting the program into successive workflow steps. His 1979 extension and contraction paper treats useful subsets and their dependency structure as design requirements. Extensibility includes being able to remove an unnecessary feature cleanly. [S01] [S02]

**Application:** model-specific streaming, platform process creation and peer discovery should be hidden behind separate interfaces. A kernel without networking should still run local work. Removing voice support should not disturb milestone review.

### Architectural mismatch

Garlan, Allen and Ockerbloom’s 1995 work explains why components that appear reusable can still be difficult to combine. Their assumptions can conflict over control flow, underlying infrastructure, data, connectors and construction order. Matching function signatures is insufficient. [S03]

**Application:** an adapter must preserve what a hook means. Translating a pre-execution veto into an after-execution notification cannot preserve a prevention guarantee. Likewise, mapping a durable job into a callback that disappears on restart changes its semantics.

### Ports and adapters

Cockburn’s original 2005 article separates application behavior from technology-specific interaction through ports and adapters. An adapter translates external technology into an interaction the application understands. The application need not know which technology is on the other side. [S05]

**Application:** define the kernel’s need first, such as “request an independent review of this snapshot.” Bind it to a local reviewer, an A2A peer or a test double through adapters. Avoid exposing an entire provider SDK as the kernel contract.

### Protection principles and capabilities

Saltzer and Schroeder’s 1975 principles include small protection mechanisms, default denial, checking access consistently, separation of privilege and least privilege. Capsicum later demonstrated capability-oriented compartmentalization for existing UNIX applications by restricting ambient access and operating through explicitly held authority. Capsicum is a historical FreeBSD-oriented implementation precedent, not a portable Mac/Linux dependency. [S04] [S06]

**Application:** give a reviewer access to a particular immutable artifact and the ability to submit a verdict. That role need not receive the worker’s filesystem, shell or credentials.

### Isolation must include the boundary

The Firefox RLBox work, published at USENIX Security 2020, addresses isolating third-party libraries and safely handling data crossing the isolation boundary. Its combination of sandboxing and boundary checks matters: untrusted output remains untrusted after it leaves a sandbox. [S07]

**Application:** a remote or sandboxed reviewer’s response still needs validation. Its result must identify the intended task and artifact before the kernel can use it.

### Particularly relevant recent research

| Work | Evidence and relevance | Practical lesson |
| --- | --- | --- |
| **Core QUIC — Quentin De Coninck, IFIP Networking 2024** | A common extension layer was integrated into quiche and quinn so that the same generic plugin code could extend both. The work defines shared representations rather than assuming that unrelated internals already match. [S08] | This is a close precedent for a common contract with implementation-specific adapters. Host integration is part of the cost. |
| **Finding Bugs in WebAssembly Interface Type Binding Generators — Ethan Stanley and Eric Eide, ASE 2025** | Differential testing of wit-bindgen and wit-bindgen-go found seven previously unknown code-generation defects. Official abstract reviewed. [S09] | Generated adapters and typed interfaces still need behavioral tests across implementations. |
| **Write Once, Instrument Anywhere — Elizabeth Gilbert, Chris Fallin, Heather Miller and Ben L. Titzer, October 2026 preprint** | Describes Splicer: typed, portable instrumentation using WebAssembly components and explicitly granted permissions. Indexed abstract reviewed. [S10] | A relevant emerging direction, especially for portable observability modules. Treat performance and production suitability as unverified here. |

The classics explain the enduring design problems. The newer work supplies implementation techniques and evidence about their remaining failure modes.

## 3. What VS Code actually teaches us

### A declared public surface

VS Code extensions declare their identity, version, compatible editor versions, contributions, activation conditions, entry points and dependencies in a manifest. This lets the host reason about an extension before activating its executable code. [S11]

VS Code also deliberately withholds direct access to its workbench DOM. Extensions use supported APIs rather than depending on internal UI structure. That preserves freedom to change the implementation. [S13]

**Reuse:** our extensions should depend on supported kernel interfaces, not private session objects or the current model SDK. Declaration and registration should be distinguishable from execution.

### Explicit runtime placement

VS Code distinguishes local Node.js, remote Node.js and web extension hosts. Placement depends on runtime capability, installation location and the extension’s declared preference. Lazy activation reduces unnecessary startup work. [S12]

**Reuse:** declare whether a module needs workspace access, local devices or a particular runtime. The Linux reviewer connector should not inherit assumptions about a Mac UI. A web-compatible module and a native executable can implement the same interface while requiring different packaging.

### Compatibility is expensive

VS Code maintains a distinction between stable APIs and proposed APIs that can still change. Its documentation explicitly recognizes the difficulty of changing an API after extensions depend on it. [S14]

**Reuse:** keep experimental interfaces visibly experimental. Stabilize the smallest useful contract after real extension implementations have exercised it. Publishing a large version-one API prematurely creates long-term obligations.

### Its security boundary has limits

VS Code’s native extension host has the editor’s permissions. Its extensions can read and write files, make network requests and start external processes. A separate extension-host process is therefore not a general least-privilege sandbox. [S15]

Workspace Trust addresses risks from opening and executing workspace content, using Restricted Mode and extension declarations. That is a different concern from confining an installed native extension. [S16]

**Reuse:** distinguish responsiveness isolation, workspace trust and hostile-plugin containment in both architecture and claims. We should not label a Node subprocess “sandboxed” simply because it is outside the kernel process.

## 4. Other mature systems and their lessons

### LSP: standardize a useful seam

The Language Server Protocol separates language intelligence from editors through a common JSON-RPC protocol. A language server can be reused by multiple development tools without rebuilding its language implementation for each editor. The current official overview identifies version 3.18 as the latest specification. [S17]

**Reuse:** standardize a focused interaction that multiple hosts can implement. For this project, a milestone-policy or review-service contract is a more defensible initial boundary than an attempt to standardize every harness feature.

LSP also makes an important comparison possible: sharing a language server does not mean every editor extension is portable. Similarly, an A2A-capable agent is not automatically a kernel plugin.

### Browser extensions: declarations backed by enforcement

Chrome distinguishes API permissions, host permissions and optional permissions. Its security guidance recommends minimizing privileges and restricting external interactions. Those declarations participate in the browser’s access-control mechanisms. [S18] [S19]

Manifest V3 service workers can terminate and restart. Chrome therefore advises persisting important state rather than relying on global variables surviving. [S20]

**Reuse:** request narrow permissions, grant optional ones only when needed, and define restart behavior. A review obligation cannot live only in an extension’s in-memory callback.

Do not assume browser-extension security transfers automatically to a native harness. The native host needs equivalent mechanisms for the resources it exposes.

### Eclipse and OSGi: extension points, services and dependencies

Eclipse is organized around plugins, and plugins can expose extension points for other plugins. Its own major subsystems demonstrate the model. [S21]

OSGi separates module visibility, lifecycle and service interfaces. Its service layer allows implementations to be selected at runtime through their interfaces. Its versioning guidance distinguishes API consumers from implementations of an API: a change that preserves a caller can still break a provider. [S22] [S23]

**Reuse:** separate plugin packaging from the services it provides. Version important interfaces independently. Resolve dependencies before activation and document which direction compatibility is promised.

Do not copy old Java sandbox assumptions. Oracle documents that the Java Security Manager is permanently disabled as of JDK 24. Class-loading boundaries and dependency isolation should not be presented as modern hostile-code containment by themselves. [S24]

### HashiCorp: plugins as separate executables

HashiCorp’s go-plugin launches subprocesses and communicates over RPC, including gRPC. It supports cross-language implementations, bidirectional interaction, checksums and optional TLS. Its own documentation says it is designed for local reliable communication, not general networked plugins. [S25]

**Reuse:** an extension can be an independent executable implementing a narrow protocol. This allows language independence and separates many process failures from the host.

A subprocess still needs operating-system restrictions if it is untrusted. RPC does not remove its ordinary filesystem, process or network rights. Use A2A or another deliberately selected remote protocol for remote peers rather than stretching a local plugin mechanism beyond its documented scope.

### Kubernetes: extensions participate in authoritative decisions

Kubernetes exposes several extension mechanisms, including external components interacting with its APIs. Admission webhooks are especially relevant here: the API server calls them while deciding whether to admit a request. Webhook configuration specifies timeouts and handling of invocation errors. An explicit rejection denies the request even when the error policy would otherwise permit proceeding. [S26] [S27]

**Reuse:** the review module evaluates policy, while the kernel owns the transition it protects. A missing or failed mandatory reviewer must not accidentally become approval.

This is an analogy for authoritative gates, not a recommendation to run Kubernetes for the demo. Long agent reviews should be represented as asynchronous work with a blocked transition, rather than copying a short admission-request timeout.

### Jupyter: common kernel interfaces with different implementations

Jupyter documents a common messaging arrangement, connection information and kernelspec metadata for kernel implementations. That gives us another example of separating client expectations from the execution implementation. [S28]

Its security documentation also separates message authentication from encryption. Current jupyter_client documentation describes CurveZMQ support and disabled, automatic and required encryption settings. The automatic setting can fall back to unencrypted operation for a kernel without declared support. [S29]

**Reuse:** distinguish discovering a capability, negotiating it and requiring it. Our peer connector should reject a missing mandatory protection rather than silently downgrade. Jupyter’s transport is an architectural example, not the proposed peer protocol.

## 5. WebAssembly and modern portable plugins

### What the Component Model contributes

The WebAssembly Component Model targets interoperable components across implementation languages and environments. Its documentation currently identifies WASI 0.3.2 as stable, with native async support in the 0.3 generation. Runtime, toolchain and interface versions still need to be pinned together. [S30]

WIT describes typed interfaces, imports, exports and component environments. The reference explicitly distinguishes interface contracts from behavior. It does not specify our review policy, scheduling or approval semantics. [S31]

**Reuse:** WIT is a credible future format for portable, language-neutral extension interfaces. Our behavioral specification and conformance suite remain necessary.

A Pi TypeScript extension does not become a WebAssembly component through a manifest change. Reusing its original source through a host-API adapter and porting equivalent functionality to a WIT component are separate achievements.

### What the sandbox contributes

Wasmtime describes isolated WebAssembly memory and explicit imports for external interaction. Its WASI filesystem access follows a capability-based model. The available imports therefore define much of a component’s authority. [S32]

Wasmtime also provides execution interruption through fuel and epochs. Its documentation records overhead and determinism tradeoffs, including a cross-platform caveat for fuel accounting with copy-on-write initialization. [S33]

**Reuse:** combine restricted imports with execution, memory and concurrency budgets. Limits on guest computation do not automatically cancel a blocked host callback or restrict an overly powerful host function.

Sandboxing should reduce authority and contain failures. It should not be described as a proof that the whole system is safe.

### Extism: an existing plugin platform worth evaluating

Extism already provides a manifest for plugin code, memory configuration, permitted network hosts and filesystem mappings. One concrete detail deserves testing: its documented host allowlist distinguishes an empty list from null, with different authority. [S34]

Its host functions let an application expose additional operations to plugins. These functions are part of the application’s security boundary. [S35]

**Reuse:** evaluate Extism before inventing a custom Wasm loader, SDK and memory exchange convention. Compare it with direct Component Model embedding using a small real extension.

The choice is not settled by this research. SDK availability, cancellation, supported platforms, typed-interface needs and permission semantics should decide it. Extism’s plugin model and the Component Model should not be treated as interchangeable formats without checking their actual integration.

## 6. A proposed architecture for this project

This section is a design recommendation, not a claim about an implementation already built.

### Keep mechanism in the kernel and configurable policy in modules

| Layer | Responsibilities | Boundary rule |
| --- | --- | --- |
| **Kernel mechanism** | Run and task identity, authoritative state, action dispatch, cancellation, capability checks, durable policy barriers | Every protected transition passes through it |
| **Policy module** | Decide when review is required, what evidence is needed and which reviewer roles qualify | Can request a block or review, cannot grant itself new authority |
| **Service modules** | Model access, peer discovery, A2A, review execution, storage, telemetry | Receive scoped capabilities |
| **Foreign-plugin adapter** | Translate a documented subset of another host’s API | Reject unsupported semantics explicitly |
| **Platform backend** | Process execution, credential storage and available isolation mechanisms | Declare and test the platform profile |
| **CLI or UI** | Present state and receive user input | Cannot bypass the same authorization path |

The kernel needs an authoritative gate mechanism if the review requirement is meant to be enforceable. The choice of “review after every milestone” can remain a replaceable policy.

Policy and mechanism should not depend on one another’s private representations. A policy can change from local to remote review while the protected transition retains the same meaning.

### Make extension points precise

Begin with a small set of separately versioned interfaces:

1. **Policy evaluation:** returns allow, deny or a deferred decision with a durable dependency.
2. **Artifact access:** provides bounded access to a particular snapshot.
3. **Review service:** accepts a review request and produces a structured result.
4. **Tool execution:** accepts an authorized action and reports its outcome.
5. **Peer service:** discovers candidates and establishes authorized remote communication.
6. **Observation:** receives events for logging and metrics.

Observation should not acquire veto power accidentally. Likewise, a policy hook must run early enough to protect the action it governs.

For each interface, specify input ownership, cancellation, reentrancy, ordering, retry behavior, timeouts and failure semantics. Explicitly distinguish an observation from an authorization decision.

### A proposed extension manifest

The following is an illustrative design, not an existing standard or an agreed final schema:

```json
{
  "manifestVersion": "0.1",
  "id": "org.self.milestone-review",
  "version": "0.1.0",
  "contract": {
    "api": "self.kernel",
    "range": ">=0.1.0 <0.2.0",
    "profile": "milestone-policy.v1"
  },
  "runtime": {
    "kind": "rpc-process",
    "protocol": "self.extension-rpc.v1"
  },
  "provides": ["policy.evaluate.v1"],
  "requires": ["artifact.snapshot.read.v1", "review.request.v1"],
  "permissions": {
    "required": [
      {"capability": "artifact.read", "scope": "current-run"},
      {"capability": "review.request", "scope": "paired-reviewers"}
    ],
    "optional": []
  },
  "lifecycle": {
    "activateOn": ["run.start"],
    "reloadDuringRun": false
  },
  "failure": {
    "crash": "deny",
    "decisionTimeout": "deny"
  },
  "limits": {
    "decisionTimeoutMs": 1000,
    "maxConcurrentDecisions": 4
  },
  "configurationSchema": "./config.schema.json",
  "provenance": {
    "license": "MIT",
    "sourceRevision": "<pinned-revision>",
    "artifactDigest": "<build-generated-digest>"
  }
}
```

The one-second example limits a quick policy decision, not the duration of a remote review. The decision can create a durable dependency and return promptly while the kernel waits for the separate review job.

The manifest **requests** authority. The host computes grants from local policy and records the result. An extension cannot declare itself trusted or expand its permissions through its own configuration.

Packaging must separately describe available platform artifacts, dependency locks and signature bundles. Avoid interpreting configuration data as executable install instructions.

### Lifecycle and composition

For the first prototype, support registration, validation, activation, cancellation and shutdown. Require cleanup of subscriptions and spawned work. Treat hot replacement during a run as a later feature with explicit state-migration requirements.

Define deterministic ordering for decision-making modules. Prefer default denial for a required policy failure and make conflicts visible. A metrics extension can fail without blocking the run, while a mandatory approval module has different failure semantics.

Persist enough state to recover pending obligations after restart. Do not replay side effects merely because an event was replayed. Use idempotency keys and distinguish durable state from notifications.

## 7. Security, identity and encrypted communication

### Treat these as separate concerns

| Concern | Question | Appropriate mechanism |
| --- | --- | --- |
| Provenance | Is this the artifact from the expected publisher? | Pinned digest and verified signature |
| Compatibility | Can this host implement the extension’s requirements? | Version checks, capability negotiation, conformance profile |
| Authentication | Which workload is connecting? | Verified credentials and authenticated channel |
| Authorization | What may that workload do? | Scoped grants checked by the host |
| Isolation | What can executing code reach outside those APIs? | Restricted runtime and appropriate OS boundaries |
| Confidentiality | Who can read the communication? | Encrypted transport with verified endpoints |
| Availability | Can the extension exhaust resources or stall work? | Budgets, cancellation, supervision and admission limits |
| Update integrity | Can an attacker replay or substitute an old release? | Versioned, expiring update metadata and trusted update policy |

Checking one row does not establish the others.

### Identity and trust between the Mac and Linux kernels

SPIFFE defines workload identity using verifiable documents, including X.509 certificates and JWTs. Its concepts include trust domains, trust bundles and short-lived, rotated credentials. It supplies an identity model rather than the application’s complete authorization policy. [S36]

A2A’s current specification requires encrypted production communication and builds on established authentication mechanisms. Discovering the authentication requirements in an Agent Card does not itself supply trusted credentials. [S39]

**Proposal for our two-machine test:**

- Treat mDNS advertisements as discovery hints. Pair the intended peer through an authenticated setup using a local CA or independently verified certificate/public-key pin.
- Use a maintained TLS implementation and verify the expected endpoint. Do not disable certificate validation to make discovery work.
- Distinguish the machine, running kernel, worker role and reviewer role in authorization decisions.
- Give the Linux review service access to the selected snapshot and permission to return a result. Do not distribute the Mac user’s general credentials.
- Bound requests, message sizes, concurrency and artifact retrieval. Authenticate an artifact fetch as well as the initial task request.
- Define credential expiry, peer removal and key replacement. Keep secrets out of advertisements and ordinary logs.

A full SPIRE deployment is optional for two trusted machines. Its workload-identity model is the reference. A small prototype can use a simpler documented pairing procedure and a compatible path toward stronger identity management.

### Plugins, shell access and the real trust boundary

A manifest with narrow permissions cannot confine arbitrary native code that can independently access the operating system. A Node subprocess running as the same user may still reach files or credentials outside the broker. Security claims must describe the actual runtime and OS boundary.

The imported Pi extension can demonstrate source reuse through an adapter. That does not make it a universal security mechanism. A guard that sees only selected structured file tools cannot prevent equivalent effects through an unrestricted shell.

For the prototype, classify extensions as either trusted code with disclosed authority or code confined by a verified boundary. Do not give both classes the same “sandboxed” label. Keep the authoritative gate state outside the worker’s writable scope if the threat model includes a malicious worker.

### Provenance and updates

Sigstore’s Cosign verifies signed artifacts using the artifact, verification material and expected signer identity. Its documentation includes certificate identity and issuer checks. That establishes provenance under the verification policy, not that the signed program is benign. [S37]

TUF addresses update-system threats through trusted keys, hashes, versions and expiring metadata. Its documentation explicitly includes the possibility of malicious files bearing a valid signature after a key compromise. [S38]

**Proposal:** pin source revisions and dependency locks for the experiment, retain licenses and artifact digests, and verify the expected publisher when signatures are available. Specify the update and revocation policy before automatically consuming mutable plugin releases.

Avoid building a marketplace, signing service or custom cryptographic protocol for the overnight prototype. Use existing libraries and artifact formats when the corresponding feature is introduced.

## 8. What the mandatory-review demo must actually prove

The following scenario connects the architecture to an observable result:

1. The Mac worker reaches a predefined milestone.
2. The kernel freezes or identifies an immutable artifact snapshot and records the pending review obligation.
3. The policy selects the Linux reviewer through the peer extension.
4. The Linux kernel accepts the authorized review while preserving its own independent task state.
5. The reviewer returns a result bound to the run, milestone, snapshot digest and review attempt.
6. The Mac kernel validates the identity, scope, result structure and current state.
7. Only a valid approval for that snapshot permits the protected next transition.
8. A later edit invalidates approval for the older snapshot where policy requires it.

Also demonstrate rejection, timeout, disconnect, duplicate delivery, stale approval and attempted self-approval. Restart one side while review is pending and show the documented recovery behavior.

The worker should not be able to replace this sequence by printing “review passed.” A remote machine alone does not establish reviewer independence. Independence requires explicit roles, permissions and evidence ownership.

A deterministic gate can establish that the review procedure occurred and that a qualifying result was required. It cannot establish that an LLM’s assessment is always correct. Report procedural compliance separately from task quality.

## 9. Portability and conformance tests suggested by the research

| Test | Evidence required |
| --- | --- |
| Same module on Mac and Linux | Same extension source or portable artifact, recorded runtime/profile, equivalent trace assertions |
| Same foreign plugin through an adapter | Original pinned source, declared adapter surface, native-host comparison and disclosed differences |
| Missing required capability | Clear activation failure, with no silent fallback |
| Unsupported mandatory security property | Connection or activation rejected |
| Policy ordering | Identical decision outcome under the documented ordering |
| Veto semantics | Protected action never occurs after denial |
| Deferred review | Run remains blocked while the independent job executes |
| Plugin crash or timeout | Required policy remains enforced, unrelated optional services recover appropriately |
| Cancellation | No unauthorized continuation or orphaned effect after cancellation |
| Restart | Pending obligations survive, completed side effects are not duplicated |
| Stale or replayed approval | Rejected when artifact, run, attempt or authority no longer matches |
| Forged peer | Discovery succeeds at most as a candidate, authentication fails |
| Resource exhaustion | Relevant budget stops or contains the extension and produces evidence |
| Concurrent tasks on Linux | Reviewer task and existing local task remain correctly separated |
| Adapter data edges | Errors, optional values, large inputs and cancellation preserve their documented meaning |

For model-independent contract behavior, compare traces and protected effects rather than asking an LLM whether two runs looked equivalent. The ASE 2025 binding-generator work is a useful methodological precedent for differential testing, though it does not validate this particular adapter. [S09]

Measure startup time, policy-decision latency, end-to-end review time and resource consumption separately. Keep platform, model, network and implementation differences visible. Do not turn performance numbers from the papers into predictions about our implementation.

Native Mac/Linux validation and a Linux-container benchmark are separate evidence. Passing one does not demonstrate the other.

## 10. Existing agent standards and frameworks overlap with parts of this

These findings matter when assessing what is new.

| Existing work | What it addresses | Relationship to the proposed kernel |
| --- | --- | --- |
| **ACP** | A standardized interaction between coding agents and clients, including editor integration | Candidate client-facing integration. It does not by itself demonstrate portable internal policy plugins. [S40] |
| **AHP** | Authoritative session state, ordering, synchronization, reconnection and multiple clients | Relevant precedent for state ownership. Its doctrine deliberately leaves the particular agent loop and harness open. [S41] |
| **VS Code Agent Host** | A dedicated process for sessions and harness adapters, with local and remote operation | Important implementation prior art. Study its boundaries before describing persistent multi-harness sessions as a new idea. [S42] |
| **Microsoft Agent Framework Harness** | Composition of chat clients, pipelines, context providers, approvals, middleware and bounded looping | Existing modular harness construction. Compare the proposed contract and extension portability rather than claiming modular composition is absent. [S43] |
| **A2A** | Agent discovery information and agent task interaction using an open protocol | Appropriate peer integration seam. Local extension permissions and gate semantics still need specification. [S39] |

The remaining question is narrower and testable: can a clearly specified extension retain its required behavior across our supported kernel profiles and imported-plugin adapter, with observable enforcement and realistic failure handling?

A successful demonstration would support that concrete claim. It would not prove that every extension is portable or that a new industry-wide standard has already been established.

## 11. Recommended scope for the first implementation

### Build and verify first

- A small kernel owning state, authorized effects, cancellation and durable review barriers.
- A documented, versioned extension interface with capability and failure semantics.
- Two native modules: mandatory review policy and authenticated A2A peer interaction.
- The existing planned adapter for one pinned Pi extension, with a deliberately bounded compatibility profile.
- Native Mac and Linux runs plus the two-machine review scenario.
- A conformance suite and the previously selected task evaluations, reporting failures honestly.
- Trusted-module operation with exact authority disclosed, unless a real isolation backend has been implemented and tested.

### Evaluate before committing to a broader platform

- Direct Component Model embedding versus an existing plugin platform such as Extism.
- Out-of-process plugins for languages or dependencies unsuitable for in-process modules.
- A client-facing ACP or AHP integration where its scope fits.
- Stronger workload identity management if the experiment grows beyond paired machines.
- Signed plugin distribution and TUF-style update protection when automatic updates become relevant.

### Expand only with evidence

Hot reload, automatic peer installation, a plugin marketplace, transparent whole-session migration and tiny embedded deployments each introduce additional contracts. The initial Mac/Linux proof should establish a reliable boundary before taking on all of them.

The architecture should make extension removal and replacement straightforward. It need not ship every possible extension in its first release.

## 12. Architecture charter and addition to the overnight assignment

### Proposed charter

1. **Design around expected change.** Hide model, transport and platform decisions.
2. **Keep a useful minimal system.** Local work must not depend on optional networking.
3. **Publish supported interfaces.** Private runtime objects are not extension APIs.
4. **Specify behavior as well as shapes.** Include authority, timing and failure semantics.
5. **Make requests and grants distinct.** A manifest cannot grant itself permissions.
6. **Enforce at the protected boundary.** Mandatory decisions precede protected effects.
7. **Choose isolation according to trust.** Separate processes do not automatically remove OS authority.
8. **Own durable state centrally.** Extensions can restart without losing obligations.
9. **Expose capability gaps.** Unsupported mandatory behavior causes an explicit failure.
10. **Version experimentally first.** Stabilize after multiple real uses.
11. **Treat adapters as tested software.** Translation can change behavior.
12. **Make claims match evidence.** Distinguish procedural enforcement, semantic quality and platform compatibility.

### Ready-to-use assignment addition

> Before implementing or expanding the kernel, write an architecture decision record using this research. Compare VS Code’s extension boundary, LSP’s reusable protocol seam, Core QUIC’s common extension layer, Kubernetes admission enforcement, out-of-process RPC plugins and capability-oriented WebAssembly components. Explain what is adopted, what is deferred and why.
>
> Define the proposed kernel contract, extension manifest, capability-grant model, trust classes, lifecycle, ordering, cancellation and required-policy failure behavior. Keep experimental interfaces explicitly experimental. Do not claim native subprocesses are sandboxed without an implemented boundary.
>
> Implement only the mechanisms needed for the existing Mac/Linux, foreign-plugin and two-machine review experiments. Require conformance evidence for protected transitions and adapter behavior. Bind review results to immutable artifacts and authenticated roles. Reject missing mandatory capabilities and security properties rather than silently degrading.
>
> Use maintained identity, transport and verification implementations. Pin versions, preserve licensing and record provenance. Distinguish discovery from trust and trust from permission. Report the limits of trusted native modules and any platform differences.
>
> Evaluate existing Component Model/Wasmtime and Extism approaches before proposing a custom portable-plugin runtime. This comparison need not become an additional implementation obligation during the first overnight run.
>
> Compare the resulting design with ACP, AHP and existing compositional agent frameworks. Do not assume novelty or conclude that skills or hooks cannot enforce a requirement before the baseline experiments establish their actual behavior. Finish with a claim-to-evidence table and an explicit list of unsupported capabilities.

This is an additional research-informed instruction block. It does not imply that the existing overnight assignment has been edited or that these architectural choices have already been implemented.

## Source catalogue

### Foundations and research papers

| ID | Source | Status and use |
| --- | --- | --- |
| S01 | David L. Parnas, **On the Criteria To Be Used in Decomposing Systems into Modules**, CACM, 1972. [Publication][S01] · [Earlier technical-report manuscript](https://prl.khoury.northeastern.edu/img/p-tr-1971.pdf) | Original modularity argument. Manuscript and publication metadata reviewed. |
| S02 | David L. Parnas, **Designing Software for Ease of Extension and Contraction**, IEEE TSE, 1979. [Manuscript][S02] | Useful subsets and the uses relation. |
| S03 | David Garlan, Robert Allen and John Ockerbloom, **Architectural Mismatch, or, Why It’s Hard to Build Systems Out of Existing Parts**, ICSE, 1995. [Paper][S03] | Full manuscript. Related expanded IEEE Software article is titled *Architectural Mismatch: Why Reuse Is So Hard*. |
| S04 | Jerome H. Saltzer and Michael D. Schroeder, **The Protection of Information in Computer Systems**, 1975. [Author-hosted principles][S04] | Security design foundations. |
| S05 | Alistair Cockburn, **Hexagonal Architecture**, original 2005 article. [Article][S05] | Ports and adapters. |
| S06 | Robert N. M. Watson et al., **Capsicum: Practical Capabilities for UNIX**, USENIX Security, 2010. [Paper][S06] | Explicit authority and compartmentalization. |
| S07 | Shravan Narayan et al., **Retrofitting Fine Grain Isolation in the Firefox Renderer**, USENIX Security, 2020. [Official publication and abstract][S07] | Boundary validation and library isolation. |
| S08 | Quentin De Coninck, **Core QUIC: Enabling Dynamic, Implementation-Agnostic Protocol Extensions**, IFIP Networking, 2024. [Paper][S08] | Cross-implementation plugin reuse. |
| S09 | Ethan Stanley and Eric Eide, **Finding Bugs in WebAssembly Interface Type Binding Generators**, ASE, 2025. [Official abstract][S09] | Differential testing and adapter defects. |
| S10 | Elizabeth Gilbert et al., **Write Once, Instrument Anywhere: Portable, Sandboxed Tooling with WebAssembly Components**, 2026. [Preprint record][S10] | Indexed abstract only. Emerging work, not reproduced here. |

### Mature systems and implementation documentation

| ID | Official source |
| --- | --- |
| S11 | [VS Code extension manifest][S11] |
| S12 | [VS Code extension host][S12] |
| S13 | [VS Code extension capabilities and restrictions][S13] |
| S14 | [VS Code proposed APIs][S14] |
| S15 | [VS Code extension runtime security][S15] |
| S16 | [VS Code Workspace Trust extension guide][S16] |
| S17 | [Language Server Protocol overview][S17] |
| S18 | [Chrome extension permission declarations][S18] |
| S19 | [Chrome extension security guidance][S19] |
| S20 | [Chrome extension service-worker lifecycle][S20] |
| S21 | [Eclipse platform architecture][S21] |
| S22 | [OSGi Connect and module/lifecycle/service relationships][S22] |
| S23 | [OSGi semantic versioning guidance][S23] |
| S24 | [Oracle: Security Manager permanently disabled][S24] |
| S25 | [HashiCorp go-plugin README][S25] |
| S26 | [Extending Kubernetes][S26] |
| S27 | [Kubernetes dynamic admission control][S27] |
| S28 | [Making kernels for Jupyter][S28] |
| S29 | [Jupyter kernel transport security][S29] |

### Portable components, security and agent integration

| ID | Official source |
| --- | --- |
| S30 | [WebAssembly Component Model overview and current WASI status][S30] |
| S31 | [WIT reference][S31] |
| S32 | [Wasmtime security model][S32] |
| S33 | [Wasmtime execution interruption][S33] |
| S34 | [Extism manifest][S34] |
| S35 | [Extism host functions][S35] |
| S36 | [SPIFFE concepts][S36] |
| S37 | [Sigstore/Cosign signing and verification][S37] |
| S38 | [The Update Framework overview][S38] |
| S39 | [A2A specification, including authentication and transport security][S39] |
| S40 | [Agent Client Protocol introduction][S40] |
| S41 | [Agent Host Protocol doctrine][S41] |
| S42 | [VS Code Agent Host architecture, August 2026][S42] |
| S43 | [Microsoft Agent Framework Harness][S43] |

[S01]: https://doi.org/10.1145/361598.361623
[S02]: https://users.ece.utexas.edu/~perry/education/SE-Intro/parnas.pdf
[S03]: https://www.cs.cmu.edu/afs/cs/project/able/ftp/archmismatch-icse17/archmismatch-icse17.pdf
[S04]: https://web.mit.edu/saltzer/www/publications/protection/Basic.html
[S05]: https://alistair.cockburn.us/hexagonal-architecture
[S06]: https://www.usenix.org/legacy/events/sec10/tech/full_papers/Watson.pdf
[S07]: https://www.usenix.org/conference/usenixsecurity20/presentation/narayan
[S08]: https://orbi.umons.ac.be/bitstream/20.500.12907/49180/1/_m91696-de_coninck%20final.pdf
[S09]: https://www.flux.utah.edu/paper/stanley-ase25/
[S10]: https://arxiv.org/abs/2610.38682
[S11]: https://code.visualstudio.com/api/references/extension-manifest
[S12]: https://code.visualstudio.com/api/advanced-topics/extension-host
[S13]: https://code.visualstudio.com/api/extension-capabilities/overview
[S14]: https://code.visualstudio.com/api/advanced-topics/using-proposed-api
[S15]: https://code.visualstudio.com/docs/configure/extensions/extension-runtime-security
[S16]: https://code.visualstudio.com/api/extension-guides/workspace-trust
[S17]: https://microsoft.github.io/language-server-protocol/
[S18]: https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions
[S19]: https://developer.chrome.com/docs/extensions/develop/security-privacy/stay-secure
[S20]: https://developer.chrome.com/docs/extensions/develop/concepts/service-workers/lifecycle
[S21]: https://help.eclipse.org/latest/topic/org.eclipse.platform.doc.isv/guide/arch.htm
[S22]: https://docs.osgi.org/specification/osgi.core/8.0.0/framework.connect.html
[S23]: https://docs.osgi.org/whitepaper/semantic-versioning/010-executive-summary.html
[S24]: https://docs.oracle.com/en/java/javase/24/security/security-manager-is-permanently-disabled.html
[S25]: https://github.com/hashicorp/go-plugin/blob/main/README.md
[S26]: https://kubernetes.io/docs/concepts/extend-kubernetes/
[S27]: https://kubernetes.io/docs/reference/access-authn-authz/extensible-admission-controllers/
[S28]: https://jupyter-client.readthedocs.io/en/latest/kernels.html
[S29]: https://jupyter-client.readthedocs.io/en/stable/security.html
[S30]: https://component-model.bytecodealliance.org/
[S31]: https://component-model.bytecodealliance.org/design/wit.html
[S32]: https://docs.wasmtime.dev/security.html
[S33]: https://docs.wasmtime.dev/examples-interrupting-wasm.html
[S34]: https://extism.org/docs/concepts/manifest/
[S35]: https://extism.org/docs/concepts/host-functions/
[S36]: https://spiffe.io/docs/latest/spiffe-about/spiffe-concepts/
[S37]: https://docs.sigstore.dev/quickstart/quickstart-cosign/
[S38]: https://theupdateframework.io/docs/overview/
[S39]: https://a2a-protocol.org/latest/specification/
[S40]: https://agentclientprotocol.com/get-started/introduction
[S41]: https://github.com/microsoft/agent-host-protocol/blob/main/docs/guide/doctrine.md
[S42]: https://code.visualstudio.com/blogs/2026/08/26/agent-host-architecture/
[S43]: https://learn.microsoft.com/en-us/agent-framework/concepts/harness

