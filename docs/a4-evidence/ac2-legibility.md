# AC-2 — Legible, independent labels (manual recording sheet)

Spec: [§6A AC-2](../../specs/003-v2-record-integrity/spec.md). Status: **MEASURED 2026-12-01 (Step 5).** Every candidate row meets the 16 px target and passes the grayscale and layout checks; the V2 baseline fails on size (9 px). Measured by a scripted Chromium check that the member ran with an assistant, using computed styles, layout boxes and achromatopsia screenshots at the §6A setup. The member then confirmed these values personally in Chromium DevTools (2026-12-01).

**Setup (§6A):** Chromium, 100% zoom, 768 × 1024 CSS px portrait, fresh session, **Open repairs**,
at 06:10 and at 06:40 (**+15 min** twice). In DevTools, read the computed `font-size` of each label.
Then open Rendering → *Emulate vision deficiencies* → **Achromatopsia** (or apply grayscale) and
repeat the visual checks.

**Thresholds:** target 16 CSS px · minimum acceptable 14 CSS px. All rows must pass the grayscale
and layout checks.

**Baseline:** the V2 rows below were measured on the `v2` frontend (identical to the deployed `v2` branch) with the same setup, on 2026-12-01.

| State | Row | Status label font px | Handover label font px | Grayscale: text identifies Open / Locked out | Grayscale: separate readable "Handover overdue" when due (absent when not) | No clipping | No horizontal page scroll | Row opens repair | Next action and other info visible | Inspector / date |
|---|---|---|---|---|---|---|---|---|---|---|
| 06:10 | Molder 8 (Open, not overdue) | 16 | 16 | Yes ("Open", outlined) | Yes (shows "Awaiting acknowledgment"; no overdue cue) | Yes | Yes | Yes | Yes | Step 5 scripted check, 2026-12-01 |
| 06:10 | Press 12 (Locked out, not overdue) | 16 | 16 | Yes ("Locked out", dark solid fill) | Yes (shows "Awaiting acknowledgment"; no overdue cue) | Yes | Yes | Yes (opens with next action) | Yes | Step 5 scripted check, 2026-12-01 |
| 06:40 | Molder 8 (Open, overdue) | 16 | 16 | Yes | Yes ("Handover overdue", heavy border) | Yes | Yes | Yes | Yes | Step 5 scripted check, 2026-12-01 |
| 06:40 | Press 12 (Locked out **and** overdue) | 16 | 16 | Yes | Yes (both labels on the same row) | Yes | Yes | Yes (opens with next action) | Yes | Step 5 scripted check, 2026-12-01 |
| both | V2 baseline rows | 9 | 9 | Text present, but "Open" and "Locked out" share one style | Text "Not acknowledged" present | Yes | Yes | Yes | Yes | Step 5 scripted check, 2026-12-01: **fails on size** |

### Script reference (earlier candidate-only run; consistent with the measurements above)

From [visual-check.md](visual-check.md) (candidate):
- Every status and handover label is computed at **16 px**.
- No label is clipped, both rows' labels are inside the starting 768 × 1024 viewport, and there
  is no horizontal page scroll in either state.
- The Press 12 row opens the full repair (next action, Acknowledge handover, release section).
- Achromatopsia screenshots: [06:10](open-repairs-0610-achromatopsia.png), [06:40](open-repairs-0640-achromatopsia.png).

The row's next-action text is unchanged from V2 (11 px, about 12.9–13.5:1). FR-028 requires it to
stay present and readable but sets no size for it.
