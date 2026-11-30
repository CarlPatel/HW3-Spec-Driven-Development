# Quickstart: validating CR-4

## Prerequisites

Node ≥ 20 and Chromium. Run all commands from the repository root.

```bash
npm test            # SC-404 regression + new CR-4 checks (labels, token contrast, font size)
npm run build       # verifies frozen v1 + v2 checksums; builds dist/v1, dist/v2, dist/candidate
npm start           # serves the comparison site; open /v2/ (baseline) and /candidate/
```

## Fixture (spec "Shared fixture")

1. Load a fresh page (reload resets the mock state) and select **Open repairs**.
2. At 06:10, check: Molder 8 is Open, Press 12 is Locked out, and neither is overdue.
3. Advance the demo clock by +15 min twice, to 06:40. Check: both rows are overdue, and their statuses are unchanged.

Expected labels are listed in [data-model.md](data-model.md).

## AC-1 / SC-401 — contrast (both versions, both fixture times)

1. Use DevTools at 100% zoom with device emulation at 768 × 1024.
2. For each "Open", "Locked out" and overdue label, record the computed `color` and the effective background, which is the label's own `background-color`.
3. Compute the WCAG ratio and record it without rounding up.
4. Expected for the candidate: about 14.1, 13.1 and 13.1 (see [research.md](research.md) R-3), each ≥ 8:1.
5. Expected for the V2 baseline: about 4.9 and 5.3.

## AC-2 / SC-402 — size, grayscale, layout

1. Check the computed `font-size` of each label. It should be ≥ 16 px.
2. Open DevTools → Rendering → Emulate vision deficiencies → Achromatopsia. Check that every row reads Open or Locked out as text, and that at 06:40 a separate "Handover overdue" label is present.
3. Check that Press 12 at 06:40 shows both labels with no clipping.
4. Check that `document.documentElement.scrollWidth <= innerWidth`.
5. Tap each row and confirm that the repair opens. Confirm that the next action is visible on the row.

## AC-3 / SC-403 — timed recognition (human; agent cannot run)

Follow the spec's SC-403 protocol:

- 6 views per version
- 2 participants
- randomized, counterbalanced order
- Press 12 locked out and overdue included
- tinted safety glasses

Record the results in `docs/cr4-change-map.md` (measurement table). Do not mark SC-403 as passed until the trials have actually been run.

## Regression

The isolation, release, handover and closure scenarios of 003, including scenario 7, behave as before: `npm test` passes, and the machine view still shows "Not acknowledged" when overdue.
