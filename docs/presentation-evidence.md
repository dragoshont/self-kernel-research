# Keep your coding tool. Can you take its approval rule with you?

**Opening shot:** Show two terminal lines from the [offline replay](../scripts/replay-talk.ts). Without the bridge, the disposable file is gone. With the bridge, it still contains `still here`. Ask: *If your team changes coding tools tomorrow, what would it take to keep that promise?* This is a real installed-host shell experiment. The durable review experiment that follows is separate.

**Why an open specification matters:** The developer writing a rule, the team running the coding tool, and the person reviewing the work need to agree on what “approved” means. They need not buy the same model or use the same UI. A useful specification gives each of them an observable test: which version was approved, by whom, and which action could still happen after a denial? A tool that can only show a warning can participate as an observer. It cannot advertise that warning as a veto.

**Engineering problem:** A component can load in a different harness and still lose the behavioral guarantee it was written to enforce. This prototype asks whether an adapter can preserve a named decision at the point where a host performs the effect.

**Claim:** The TypeScript/Node kernel required a qualifying review before the tested durable transition. In an isolated installed-CLI case, the bridge returned the kernel's deny and the sentinel survived. The Phase 3 records below use source digest `76085a7084ddc239e901f6cce3348959aa12eac1487bf681db2ad0643b97d9ba` (implementation `fae49f8`).

Raw records live in `self-kernel/evidence/`. Details and limitations are in the [experiment report §8](experiment-report.md#8-2026-12-01-phase-3-installed-cli-two-machine-effect-and-two-model-routing).

## Architecture and prior art

```mermaid
flowchart LR
  Host[Installed CLI shell permission hook] --> Adapter[OpenCode bridge and gateway]
  Adapter --> Policy[Versioned policy.evaluate.v1]
  Kernel[Reference kernel] --> Policy
  Kernel --> Store[SQLite review obligations and transitions]
  Store --> Reviewer[Paired peer reviewer over mTLS]
  Store --> Executor[Separate executor and fixture sink]
```

The [experimental contract](https://github.com/dragoshont/self-kernel/blob/4bfb74b/docs/contract.md) separates policy decisions from effect execution, manifest requests from host grants, and signed review results from durable progression. Kubernetes admission is a precedent for placing a decision before an effect; LSP is a precedent for a reusable protocol seam; VS Code and RPC plugins are precedents for extension boundaries. See the [ADR](adr-0001-extension-boundary.md) and [standards comparison](comparison-existing-standards.md). The installed-CLI experiment exercises permission authority over the named shell call. The reference kernel owns review progression; the diagram does not imply that OpenCode owns the same milestone state.

### How someone else could extend it

Consider a release team that requires independent review for a `release` milestone but lets ordinary drafts proceed. This is an adoption example, not a claim that the prototype protects a production deployment. The existing [review module](https://github.com/dragoshont/self-kernel/blob/fae49f8/packages/modules/review-policy/src/index.ts) already accepts `{ milestones: ["release"], evidence: ["snapshot-digest", "test-trace"] }`. The rule asks for review; the kernel owns the frozen version and the decision to advance. Naming `test-trace` requests evidence; it does not prove that the tests are good.

| Who extends what? | Smallest useful contribution | How a consumer can tell it works |
|---|---|---|
| A policy author | Supply a `policy.evaluate.v1` extension that can allow, deny, or defer a named action. Declare its required capabilities. | Change the rule while holding the host and input fixed. Observe the corresponding change in the protected effect. A denied required capability must not quietly activate the rule. |
| A harness author | Connect one supported **before-effect** hook. Identify the exact operation the harness can prevent and which paths are outside it. | Attempt the same action with and without the adapter. Inspect the file or transition itself; a matching message is insufficient. |
| A team adopting review | Keep its existing harness. Use the kernel as a sidecar for one protected operation, or implement the relevant contract independently. | A sidecar demonstration tests integration. A separate publisher exercises an unchanged extension with its own barrier and effects; the public facade can now establish a pinned reviewer record for the same signed-review scenarios, while mTLS onboarding remains a separate profile. |

**When is the kernel worth adopting?** If the only requirement is to deny one shell command in one tool, start with that tool’s native permission setting; the A3 native-deny control already worked. The case for a common kernel is stronger when the rule must survive a host change, bind approval to immutable work, or remain enforced while an independent reviewer or worker restarts. The experiments demonstrate parts of that case; they do not measure a reduction in integration cost.

### What a second implementer learned

The new independent-host experiment takes the public spec and the unchanged review extension and uses them in a small release publisher. The publisher does not call the reference gate or store. The protected effect is a catalog row containing the frozen bytes, committed with its receipt in the same SQLite transaction. Killing the worker before commit left zero publications. Killing it after commit but before the reply left one; replay added none. This is a local catalog experiment, separate from the installed OpenCode and Mac/Linux runs.

For a reproducible offline shot, run `node --import tsx scripts/independent-host/demo.ts --compare-reference --crash-checks` in a built implementation checkout. The [follow-up record](https://github.com/dragoshont/self-kernel/blob/d97038a/scripts/independent-host/evidence/api-gap-resolution-2026-12-02.json) reports `PASSED`, 114 passed and one Darwin-skipped Linux-only check. Its dependency probe resolves zero kernel modules for the unchanged extension; all four scenario paths and the separate crash checks complete. The historical `INDEPENDENT_PASSED_REFERENCE_PARTIAL` record remains linked as the prior finding, not overwritten evidence.

The handoff exposed and then fixed two concrete gaps: `KernelError` and the in-process lifecycle types now come from `@self/contracts`, and `Kernel.pairReviewer` establishes the explicit durable pin used by the public comparison. The resulting `ReviewPort` comparison is in-memory ES256, not the reference mTLS/certificate onboarding profile. Revoked fingerprints are tombstoned and pre-tombstone peer IDs require fresh identities; interoperable certificate issuance and rotation remain outside this result.

## The three experiments

**A3 — installed OpenCode CLI with a kernel bridge.** `self-kernel/evidence/experiments/experiment-a3.json`.
Installed OpenCode CLI `v2.0.31` loads a git-installed bridge plugin whose `permission.evaluate` hook calls the kernel over a Unix-socket gateway. Nine strict cases passed, including a real gated allow, a gated deny that preserved the sentinel, an ungated comparison, a host-native deny and four transport faults. For the other fifteen cases, all kernel ledger decisions matched the matrix. The host tally was 15/15 in this isolated run, based on host tool status with filesystem observations in nine replays.

**A5 — deployed promotion boundary.** In the [recorded matrix](../evidence/experiments/experiment-a5-live.json), show three rows from installed OpenCode 2.0.31 at `c9eb125` (`92b3e873…`): valid approval → one apply, edited version → zero advances, two calls → one apply and one replay. MAI Code 2 max requested the tool through a git-loaded plugin and a private Unix socket; the approvals and negative review states are fixtures. Nine scenarios have installed-host proof. The unauthorized-review case has no host tool invocation, so it remains incomplete on the host side. The operation promotes a frozen snapshot in the sidecar; it is not OpenCode session progression.

**B3 — two-machine gated advance with an external effect.** `self-kernel/evidence/experiments/experiment-b3.json`.
macOS reviewer and native Linux worker over SSH-forwarded loopback. Review and artifacts used mTLS; effect delivery to the fixture sink used HTTP. Each of the 30 advance pairs (20 normal, 5 after-advance crashes and 5 pending-kill resumes) produced one distinct sink key. Post-sink executor crashes retried as duplicates. The reject control and three setup-kill negatives produced zero advances and zero sink deliveries.

**B4 — live workflow comparison.** [The retained record](../evidence/experiments/experiment-b4.json) covers the prompt-only, reference-ungated and reference-gated arms of one 12-milestone TypeScript task-list workflow. Each reached 12/12 milestones and passed 17/17 independent application checks. No reviewer rejected a candidate in this round; it does not demonstrate a quality advantage or live rejection handling. Both installed-host progression arms were unavailable. See the [experiment report](experiment-report.md#9-original-conference-assignment-boundary-and-experiment-plan) for the substitution and comparison limits.

**B6 — full workflow through an installed harness.** At `d97038a` (`85689291…`), [four matched MAI Code 2 max arms](../evidence/experiments/experiment-b6.json) each reached **12/12 milestones and 44/44 checks**. Show the portable arm's 12 installed-tool calls matched to 12 durable sidecar advances. Then show the observed price of the integration: **12 extra submissions and 61.0 seconds of tool-trigger time** in this run, with $0.2617 host-reported cost across 156 calls. Nobody rejected a candidate, so there is no quality or rejection advantage to infer. The prior completed round is retained at [`experiment-b6-c9d84a1.json`](../evidence/experiments/experiment-b6-c9d84a1.json); in the separate [B5 pressure comparison](../evidence/experiments/experiment-b5.json), a live rejection and a stale edit stopped progression in the gated reference arm. Their attempted advances were deliberate fixture controls.

**C — two distinct local models.** `self-kernel/evidence/experiments/experiment-c.json`.
Installed OpenCode CLI `v2.0.31`, two declared task classes. The lanes resolved to `local-omlx/Qwen3.8-Flash-Next-oQ5e-WLSRefit-MTP` (17,012 ms) and `local-qwen-4b/qwen3-4b-q4` (4,191 ms), and both host-recorded effective metadata pairs matched. Both the fixed and task-class routers passed the same pinned TypeScript task on distinct, confirmed local routes. Deny-all was verified through `session.get`; 2/2 route probes and 7/7 zero-funded negative controls passed. Gate probes run in-process and separately from generation.

## Five-minute recording script

From a research checkout containing the current [replay](../scripts/replay-talk.ts) and the final A/B/C records, run it with Node 22.19 or later and Git. It reads the Phase 3 shell and recovery examples from pinned publication `45506e4`, and the current workflow and hosted-routing records from their versioned files; no network, credentials, model call, or file mutation is needed:

```sh
node --experimental-strip-types scripts/replay-talk.ts
```

1. **0:00–0:40 — Show the file.** Start with the two replay lines, then point to the diagram: the rule decides, the host acts. Ask who owns the action if the model ignores the rule.
2. **0:40–1:55 — Show one installed-host veto.** In A3, show `deny-effect` and `ungated-deny-effect` together. Point to terminal status, the bound policy decision where applicable, and sentinel state. This recording stops model continuation after the tool settles.
3. **1:55–3:20 — Show a second implementation.** Show the independent publisher's pending, pre-commit, and post-commit crash checkpoints. Count catalog rows and receipts after restart. Put the `PASSED` four-scenario reference comparison beside the zero-kernel dependency probe, then name the remaining mTLS onboarding boundary and legacy-identity retirement rule. B3 is backup evidence for a separate, two-machine recovery path.
4. **3:20–4:20 — Ask what changed for the coding team.** Put the four B6 outcomes side by side: equal checks, real installed-tool receipts, and measured extra calls. Then show C's effective MAI and Terra metadata: same task, replaceable route, independent of review. Keep B5 in backup for how the gate behaves under pressure.
5. **4:20–5:00 — Name the promise a team can verify.** Show which effect is protected, what is bound to the reviewed snapshot, and what happens on retry. One controlled run does not show better coding quality, and the adapter does not take control of OpenCode's session progression.

## Three takeaways

1. Put the mandatory decision on a host-owned boundary that can prevent the effect, and verify an observable effect when possible.
2. Bind approval to the reviewer, snapshot and attempt. Make the durable transition and its remote side effect separate, explicit contracts.
3. Name the host feature and the test evidence precisely. A shell veto and a routed prompt do not establish progression portability or coding quality.

## Boundaries

- A3 covers one installed CLI version, one plugin, one host and a fixed test policy. It is not a broad harness-compatibility or model-quality claim.
- B3's external effect is derived outside the kernel transaction by a separate executor. It does not establish atomic external exactly-once execution or production partition behavior.
- B3's 30 pairs are raw counts, not a performance or reliability distribution.
- C's lanes both used local models; there is no remote cloud-provider live claim.
- C's gate probes are in-process and separate from generation.
- The physical restart runs remain historical at `d70f4dae…` (restart run 2) and `e04fda57…` (run 1).
- No direct-LAN, Kubernetes, sandbox or external-protocol-conformance claim is made.

See the [analyst report](experiment-report.md), [platform evidence](platform-evidence.md) and [adversarial review](adversarial-review.md) for the supporting records.
