# Executed evidence

This directory contains the [paired Darwin and native Linux records](platform-comparison.json) and the [historical physical Mac–Linux run](physical-mac-linux/2026-11-29-run1/latest.json). The physical run used SSH-forwarded loopback; its direct-LAN probe timed out.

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
