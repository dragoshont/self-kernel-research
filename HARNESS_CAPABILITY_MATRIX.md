# Phase 2 harness capability and authority inventory

Snapshot: 2026-12-03. This is a targeted local-source inventory, not an exhaustive product comparison. Official public-web fetching was denied; no bypass or operator access expansion was requested. Unavailable current upstream material is UNVERIFIED, not unsupported. Baseline sources and retained results keep their own revisions.

## Pins and evidence levels

| System | Pin available here | License/source | Evidence level in this run |
|---|---|---|---|
| Self-Kernel | implementation `4f2e40a`; core source `c514ae2`; digest `8568929193fc6dc1dcbe960670cff1b7025da21859f0ffc7aa7f7be1d84fc374` | Apache-2.0; local git objects | source-inspected; retained-record audit; targeted new core probes separately recorded |
| Pi | installed `@earendil-works/pi-coding-agent`, `pi-agent-core`, `pi-ai` 1.7.0; lockfile integrity and file hashes | declared MIT; repository metadata `https://github.com/earendil-works/pi`; existing pinned Earendil MIT notice | package docs/source inspected; donor fixtures separately classified; no claim this is the latest upstream release |
| OpenCode installed | CLI `2.0.31` | installed binary; repository declared by SDK `https://github.com/anomalyco/opencode` | isolated local provider/session observations; compaction request blocked at HTTP400 in the bounded probe |
| OpenCode SDK/plugin | locked `@opencode/{sdk,plugin,core,schema}` 2.4.3 | MIT in package metadata | actual in-process native SDK compaction observation; not installed-CLI equivalence |
| DeepSeek Harness/Cordis | no source/docs pin verified in accessible local material | UNVERIFIED | positive prior-art candidate from the assignment, not a feature/absence claim |
| Codex / GitHub Copilot interfaces | prior hosted records plus current model inventory; no new product docs pin | UNVERIFIED for broad feature taxonomy | existing subscription access is not evidence about replaceable loops/context APIs |
| Temporal / Dapr | relevant packages not installed in the inspected dependency tree; no current source/docs pin | UNVERIFIED | C3 comparator candidates, not executed or rejected as unsuitable |
| Wasm Component Model / Extism / Wasmtime | baseline desk evaluation; no local backend/source pin established | existing research references, not freshly verified | runtime implementation NOT_RUN; no sandbox or compatibility claim |

## Targeted capability matrix

Legend: CORE = owned mechanism; PUBLIC = public typed interface; HOOK = scoped interception; CONFIG = configuration; DOC = package documentation; SRC = source inspected; OBS = observed in a named fixture; U = unverified. A hook is not interchangeable authority over every operation.

| Capability | Self-Kernel baseline | Pi 1.7.0 | OpenCode pinned SDK / CLI | Evidence and scope |
|---|---|---|---|---|
| CLI / TUI / UI | CLI demo; core has no UI requirement | DOC/exports for CLI, print/RPC and interactive modes | CLI observed; TUI/GUI plugin types source-inspected | No UI equivalence or final UI product built |
| Canvas / voice | not supplied by this core | U | voice API and GUI types exist; operation U | Types alone are not end-to-end voice/canvas proof |
| Provider sources | core has no provider package dependency | model runtime/provider registration PUBLIC | provider configuration PUBLIC; loopback fixture OBS | Catalog listing is not provider entitlement |
| Model selection / routing | external caller/component responsibility | virtual models DOC; actual upstream Jev example SRC | same-provider `experimental.model.resolve` HOOK | No generic cross-provider permission inferred |
| Cost/task/modality/project/privacy routing | baseline C is caller pre-session only | virtual route request/state SRC; Jev phase/classifier SRC | possible adapter scope; detailed constraints U | No observed savings or protected egress from route selection alone |
| Agent loop / autopilot | external application responsibility | public `agentLoop`, hooks/stream interfaces SRC | session loop owned by host; no replacement interface found in inspected plugin types | Running a loop in a custom tool is nesting/bridging, not loop replacement |
| Context / compaction / memory | frozen artifacts/review, not an LLM context engine | compaction/planner/session projection SRC | `session.compaction` replacement result HOOK; native SDK summary consumption OBS | Summary reuse != complete session-tree/planner portability |
| Tools / MCP / skills | mediated executor and reserved extension surfaces | SDK tools/extensions/MCP declarations SRC/DOC | plugin tool and MCP domains PUBLIC | Full MCP/protocol conformance not evaluated |
| Filesystem / shell / workspace | snapshots and trusted executor; native ambient OS authority remains | host tools and session filesystem dependencies SRC | host-owned tools/permissions; harmless fixture only OBS | No arbitrary native-code sandbox |
| Approvals / identity / security | CORE review gate, current bindings, explicit pairing, revocation tombstones | extension before-tool hooks PUBLIC | permission admission HOOK; native durable milestone progression not exposed in inspected boundary | Preserve A3/A5/B5 limits; signatures are not semantic correctness |
| Sessions / subsessions / export | run/milestone store, not complete agent-session standard | session tree/projection/runtime SRC | session/fork/import/export APIs typed | Shared names do not prove state interchangeability |
| Remote access / execution | custom mTLS peer profile; retained tunneled B3 | U for this inventory | API/remote possibilities not exercised here | No remote host access in Phase 2 |
| Lifecycle / cancellation | invocation signals, fail-closed policy, durable review | compaction signals and agent hooks SRC | session hooks/signals differ; target fixture outcomes recorded separately | Must compare failure semantics, not normalize away differences |
| Failure / recovery | SQLite/review restart controls retained | session replay/projection SRC | host-owned native sessions | Reference transition and publisher catalog effects differ |
| Observability | best effort, non-authoritative | events DOC/SRC | event and provider/request hooks SRC | Logs are not the sole effect oracle |

## Deep seam comparisons

### A. Compaction: caller input and result ownership

Pi's `dist/core/compaction/compaction.js` exports `prepareCompaction`, `compact`, and `generateSummaryWithUsage`. The actual `AgentSession.compact` method prepares a session projection, allows `session_before_compact`, appends a compaction entry and rebuilds context. Pi entry IDs, cut points, prior-summary ownership and cancellation are relevant substantive semantics.

OpenCode plugin `dist/promise/session.d.ts` exposes `SessionCompaction.result`, containing summary/native replacement/metadata/tokens. This is a supported result seam, but is not a public Pi-compatible session-tree API. The new unscored `compaction-exploration-01.json` observed an actual SDK compaction hook call, invocation of the unchanged Pi summary generator, stored donor summary, and a subsequent actual provider request containing the summary. It did not establish the full 16-case profile or installed-host parity.

The installed target probe retained two attempts: empty-void-response parsing defect, then HTTP400 on the manual compaction API invocation despite active plugin and two scripted provider turns. The attempt cap was honored. This is an investigated recorder/API-shape blocker, not evidence that the CLI has no compaction hook.

### B. Routing: selected model, effective request and state

Pi's `docs/virtual-models.md` and `examples/extensions/jev-router.ts` describe a virtual selection resolving to a physical model for each request. The actual upstream example carries planning/implementation branch state, chooses a planner and switches after a successful edit/write. Its fixed Codex identifiers and optional classifier are real dependencies, not constants to silently rename into local models.

OpenCode's `SessionModelResolve` hook explicitly says another model from the **same provider** may serve the request while session selection stays unchanged. `kind` distinguishes primary/compaction/title/generate. It does not expose Pi's full route request/state shape. A compatibility adapter must supply any missing principal/state/correlation semantics, and fixture aliases cannot be called real Codex routing. This run does not infer a deeper loop or cross-provider seam.

## Dependency closure observation

Fresh resolution probe in `audit-01.json`:

- Pi compaction deep entry: 273 modules, 11 top-level packages, zero trapped fetch calls, no `AgentSession` or interactive UI module resolved. Imports still include session-manager/filesystem utilities and `cross-spawn`; it is not a pure isolated utility or a dependency-free contract.
- Pi agent-loop entry: 80 modules, five top-level packages, no interactive UI and zero trapped fetch calls.
- The independent publisher core/extension probes still resolve zero reference-kernel modules.

These are observed resolution graphs, not hostile-code confinement or complete dynamic function traces. The compaction entry's deep import path is a version-specific coupling even when source bytes are unchanged.

## Inventory disposition

P0-A targeted local audit is useful and executable. Broad current-product comparison remains PARTIAL because official upstream access and external runtime pins were unavailable. Do not treat unknown DeepSeek/Cordis, Codex/Copilot or workflow-runtime cells as evidence against modularity or existing solutions.
