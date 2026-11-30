# AC-1 — Label contrast (manual recording sheet)

Spec: [§6A AC-1](../../specs/003-v2-record-integrity/spec.md). Status: **NOT YET PERFORMED — manual inspection pending.**

**Setup (§6A):** Chromium, 100% zoom, 768 × 1024 CSS px portrait. Use a fresh session with seeded
records and select **Open repairs**. Measure at 06:10, then click **+15 min** twice to reach 06:40.
For each label, record the computed `color` and the effective background, which is the first
non-transparent `background-color` at or above the label. Compute the WCAG relative-luminance
contrast. If the background varies, use the lowest ratio under the text. **Record ratios unrounded.**

**Thresholds:** target 8:1 · minimum acceptable 7:1.

**Baseline:** values for V2 come from the group's shared V2 baseline (the separately deployed `v2`
branch). They are not measured in this repository.

| State | Machine | Label | Version | Computed text colour | Effective background | Ratio (unrounded) | ≥ 7:1 | ≥ 8:1 | Inspector / date |
|---|---|---|---|---|---|---|---|---|---|
| 06:10 | Molder 8 | Open | candidate | | | | | | |
| 06:10 | Press 12 | Locked out | candidate | | | | | | |
| 06:40 | Molder 8 | Open | candidate | | | | | | |
| 06:40 | Molder 8 | Handover overdue | candidate | | | | | | |
| 06:40 | Press 12 | Locked out | candidate | | | | | | |
| 06:40 | Press 12 | Handover overdue | candidate | | | | | | |
| 06:10 / 06:40 | (each of the above) | | V2 baseline | *from shared V2 baseline* | | | | | |

### Script reference (cross-check only, not the AC-1 measurement)

From [visual-check.md](visual-check.md), produced by `node scripts/a4-visual-check.mjs` on the candidate:

| Label | Text colour | Effective background | Script ratio |
|---|---|---|---|
| Open | rgb(17, 27, 23) | rgb(255, 255, 255) (label fill) | 17.603:1 |
| Locked out | rgb(255, 255, 255) | rgb(17, 27, 23) (label fill) | 17.603:1 |
| Handover overdue | rgb(90, 21, 5) | rgb(255, 244, 239) (label fill) | 12.588:1 |
| Awaiting acknowledgment (non-overdue, 06:10) | rgb(43, 58, 51) | rgb(255, 255, 255) (label fill) | 11.961:1 |

Each label paints its own opaque fill, so the row background (default, selected, hovered or
overdue) does not sit under the text.
