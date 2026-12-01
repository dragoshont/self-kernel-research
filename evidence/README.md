# Executed evidence

All current records in this directory share source digest `76085a7084ddc239e901f6cce3348959aa12eac1487bf681db2ad0643b97d9ba` (2026-12-01; every record names that digest and the Experiment A3, B3 and C records also name implementation revision `fae49f8`) unless a record names its own historical digest. The paired records are summarised by [`platform-comparison.json`](platform-comparison.json); the Linux container run is under [`linux-container/`](linux-container/latest.json).

## Runtime records

- [`latest.json`](latest.json), [`vitest.json`](vitest.json) — Darwin arm64/Node 26.10.0, 150 passed, 2 Linux-only checks skipped;
- [`native-linux/latest.json`](native-linux/latest.json) — native Linux x86-64/Node 22.23.1, 152 passed;
- [`linux-container/latest.json`](linux-container/latest.json) — Docker 29.5.2 (Colima) arm64, Alpine/Node 26.10.0, 152 passed; the earlier x86-64 record is retained under [`linux-container/2026-11-29-x86-64/`](linux-container/2026-11-29-x86-64/latest.json);
- [`opencode-native/latest.json`](opencode-native/latest.json) — OpenCode SDK 2.4.3 native custom-tool record: five native cases bridged to kernel decisions, a configured-deny control, three faults and a same-provider routing control.

## Experiment records

- [`experiments/experiment-a3.json`](experiments/experiment-a3.json) — installed OpenCode CLI `v2.0.31` plus a git-installed bridge plugin: 24/24 cases — nine strict host-enforcement cases (real gated allow/deny effects, host-native deny, four fail-closed faults) and fifteen shared-matrix replays that record the kernel ledger decision and the measured host outcome separately;
- [`experiments/experiment-b.json`](experiments/experiment-b.json) — three matched gated/ungated milestone pairs on one machine, 14/14 invariants;
- [`experiments/experiment-b4.json`](experiments/experiment-b4.json) — one live task-list workflow round. Three runnable arms each completed 12 milestones and passed 17 independent checks; two installed-host progression arms were unavailable;
- [`experiments/experiment-b3.json`](experiments/experiment-b3.json) — 30 two-machine advance pairs plus one reject control and three setup-kill negatives over SSH-forwarded loopback. Review and artifacts use mTLS; the fixture sink uses HTTP. Each advance pair has one applied idempotency-keyed effect, with duplicate deliveries recorded separately;
- [`experiments/experiment-c.json`](experiments/experiment-c.json) — live pre-request routing on the installed CLI, two distinct local models, 2/2 lanes and 7/7 zero-funded negative controls.

## Physical Mac ↔ Linux

- [`physical-mac-linux/2026-11-30-b3/latest.json`](physical-mac-linux/2026-11-30-b3/latest.json) — current Phase 3 two-machine effect run at digest `76085a70…`. The directory keeps its 2026-11-30 name from the first Phase 3 publication; the record inside carries its own `recordedAt` stamp.
- [`physical-mac-linux/2026-11-29-run2/latest.json`](physical-mac-linux/2026-11-29-run2/latest.json) — historical restart run at `d70f4dae…`; its [direct-LAN probe](physical-mac-linux/2026-11-29-run2/direct-lan.json) timed out.
- [`physical-mac-linux/2026-11-29-run1/latest.json`](physical-mac-linux/2026-11-29-run1/latest.json) — earlier historical run at `e04fda57…`.

The physical runs used SSH-forwarded loopback, not direct LAN and not Kubernetes. The B3 effect is derived outside the kernel transaction; exactly-once is observed at the sink ledger.

## Regenerating the local records

Run from a checkout of [self-kernel](https://github.com/dragoshont/self-kernel):

```bash
npm run evidence
```

The script executes typecheck, the full Vitest suite, and the loopback two-kernel demo. It writes the runtime records above plus `typecheck.log`, `vitest.log`, demo output and `sanitization.log`.

Published records omit runtime private keys, disposable state, and local infrastructure identifiers. Loopback endpoints, source digests, statuses, and public certificate fingerprints are retained.
