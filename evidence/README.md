# Executed evidence

This directory contains the [paired Darwin and native Linux records](platform-comparison.json), the [Linux container run](linux-container/latest.json) (2026-11-30, arm64; the earlier [x86-64 run](linux-container/2026-11-29-x86-64/latest.json) is retained), and the [current physical Mac–Linux restart](physical-mac-linux/2026-11-29-run2/latest.json). The physical run used SSH-forwarded loopback; its [direct-LAN probe](physical-mac-linux/2026-11-29-run2/direct-lan.json) timed out. The physical runs predate the current source digest and are retained as historical; the [earlier run](physical-mac-linux/2026-11-29-run1/latest.json) has its own historical digest.

To regenerate the local records, run from a checkout of [self-kernel](https://github.com/dragoshont/self-kernel):

```bash
npm run evidence
```

The script executes typecheck, the full Vitest suite, and the loopback two-kernel demo. It writes:

- `latest.json` — environment, exit statuses, test count, claim boundaries and public demo summary;
- `typecheck.log` — compiler output;
- `vitest.json` / `vitest.log` — machine-readable and human-readable test output;
- `local-demo.stdout.json` / `local-demo.stderr.log` — public demo output and errors;
- `sanitization.log` — files whose machine-local paths, private IP addresses or SSH destinations were redacted.

Published records omit runtime private keys, disposable state, and local infrastructure identifiers. Loopback endpoints, source digests, statuses, and public certificate fingerprints are retained.
