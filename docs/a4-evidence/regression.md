# A4-CR-4 regression results (T028)

Date: 2026-11-29. Windows checkout, `core.autocrlf=true`, Node v24.12.0.

## `npm test`
29 tests, 29 pass, 0 fail:
- `tests/domain.test.js`: 27 tests, made up of the 24 existing V2 tests and 3 new A4-CR-4 tests;
- `tests/contrast.test.js`: 2 tests.

The only changed existing expectation is in the F-04 test: `'Not acknowledged'` → `'Handover
overdue'`, following the approved FR-017 rename.

## `npm run build` (reported as-is)
It fails with `Error: Frozen V1 changed: index.html`. This is an environment issue: Git's autocrlf
converted `versions/v1/frontend/*` to CRLF in this checkout, so the byte checksums differ. It is
not a product defect. Nothing under `versions/v1`, its `checksums.json` or the checksum logic in
`scripts/build.mjs` was changed. Because `scripts/serve.mjs` imports `build.mjs`, `npm start` hits
the same failure on this checkout.

## V1 integrity, verified in memory only
Each `versions/v1/frontend` file was read, CRLF was normalized to LF **in memory**, and the result
was hashed with SHA-256 and compared with `versions/v1/checksums.json`:

| File | Raw bytes | After in-memory CRLF→LF |
|---|---|---|
| index.html | differs | **match** |
| styles.css | differs | **match** |
| domain.js | differs | **match** |
| app.js | differs | **match** |

4/4 files match. The frozen V1 content is intact.

## Workflow regression
The scripted check ([visual-check.md](visual-check.md)) confirms US5-4: at 06:40, tapping the
Press 12 row opens the full repair with its next action, the Acknowledge handover button and the
release section. Lockout, release, closure, verification and capture behavior is covered by the
unchanged V2 domain tests, which all pass.
