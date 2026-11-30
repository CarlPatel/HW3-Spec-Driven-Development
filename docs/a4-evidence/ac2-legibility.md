# AC-2 — Legible, independent labels (manual recording sheet)

Spec: [§6A AC-2](../../specs/003-v2-record-integrity/spec.md). Status: **NOT YET PERFORMED — manual inspection pending.**

**Setup (§6A):** Chromium, 100% zoom, 768 × 1024 CSS px portrait, fresh session, **Open repairs**,
at 06:10 and at 06:40 (**+15 min** twice). In DevTools, read the computed `font-size` of each label.
Then open Rendering → *Emulate vision deficiencies* → **Achromatopsia** (or apply grayscale) and
repeat the visual checks.

**Thresholds:** target 16 CSS px · minimum acceptable 14 CSS px. All rows must pass the grayscale
and layout checks.

**Baseline:** values come from the group's shared V2 baseline (the separately deployed `v2` branch).

| State | Row | Status label font px | Handover label font px | Grayscale: text identifies Open / Locked out | Grayscale: separate readable "Handover overdue" when due (absent when not) | No clipping | No horizontal page scroll | Row opens repair | Next action and other info visible | Inspector / date |
|---|---|---|---|---|---|---|---|---|---|---|
| 06:10 | Molder 8 (Open, not overdue) | | | | | | | | | |
| 06:10 | Press 12 (Locked out, not overdue) | | | | | | | | | |
| 06:40 | Molder 8 (Open, overdue) | | | | | | | | | |
| 06:40 | Press 12 (Locked out **and** overdue) | | | | | | | | | |
| both | V2 baseline rows | *from shared V2 baseline* | | | | | | | | |

### Script reference (cross-check only, not the AC-2 inspection)

From [visual-check.md](visual-check.md) (candidate):
- Every status and handover label is computed at **16 px**.
- No label is clipped, both rows' labels are inside the starting 768 × 1024 viewport, and there
  is no horizontal page scroll in either state.
- The Press 12 row opens the full repair (next action, Acknowledge handover, release section).
- Achromatopsia screenshots: [06:10](open-repairs-0610-achromatopsia.png), [06:40](open-repairs-0640-achromatopsia.png).

The row's next-action text is unchanged from V2 (11 px, about 12.9–13.5:1). FR-028 requires it to
stay present and readable but sets no size for it.
