# AC-1 — Label contrast (manual recording sheet)

Spec: [§6A AC-1](../../specs/003-v2-record-integrity/spec.md). Status: **MEASURED 2026-12-01 (Step 5).** Every candidate label meets the 8:1 target; the V2 baseline fails the 7:1 minimum. Measured by a scripted Chromium check that the member ran with an assistant, using computed styles at the §6A setup. The member then confirmed these values personally in Chromium DevTools (2026-12-01).

**Setup (§6A):** Chromium, 100% zoom, 768 × 1024 CSS px portrait. Use a fresh session with seeded
records and select **Open repairs**. Measure at 06:10, then click **+15 min** twice to reach 06:40.
For each label, record the computed `color` and the effective background, which is the first
non-transparent `background-color` at or above the label. Compute the WCAG relative-luminance
contrast. If the background varies, use the lowest ratio under the text. **Record ratios unrounded.**

**Thresholds:** target 8:1 · minimum acceptable 7:1.

**Baseline:** the V2 rows below were measured on the `v2` frontend (identical to the deployed `v2` branch) with the same setup, on 2026-12-01.

| State | Machine | Label | Version | Computed text colour | Effective background | Ratio (unrounded) | ≥ 7:1 | ≥ 8:1 | Inspector / date |
|---|---|---|---|---|---|---|---|---|---|
| 06:10 | Molder 8 | Open | candidate | rgb(17, 27, 23) | rgb(255, 255, 255) | 17.603:1 | Yes | Yes | Step 5 scripted check, 2026-12-01 |
| 06:10 | Press 12 | Locked out | candidate | rgb(255, 255, 255) | rgb(17, 27, 23) | 17.603:1 | Yes | Yes | Step 5 scripted check, 2026-12-01 |
| 06:40 | Molder 8 | Open | candidate | rgb(17, 27, 23) | rgb(255, 255, 255) | 17.603:1 | Yes | Yes | Step 5 scripted check, 2026-12-01 |
| 06:40 | Molder 8 | Handover overdue | candidate | rgb(90, 21, 5) | rgb(255, 244, 239) | 12.588:1 | Yes | Yes | Step 5 scripted check, 2026-12-01 |
| 06:40 | Press 12 | Locked out | candidate | rgb(255, 255, 255) | rgb(17, 27, 23) | 17.603:1 | Yes | Yes | Step 5 scripted check, 2026-12-01 |
| 06:40 | Press 12 | Handover overdue | candidate | rgb(90, 21, 5) | rgb(255, 244, 239) | 12.588:1 | Yes | Yes | Step 5 scripted check, 2026-12-01 |
| 06:10 / 06:40 | Molder 8, Press 12 | Open / Locked out | V2 baseline (`v2` frontend) | rgb(137, 96, 29) | rgb(251, 239, 209) | 4.892:1 | No | No | Step 5 scripted check, 2026-12-01 |
| 06:40 | Molder 8, Press 12 | Not acknowledged (V2's overdue label) | V2 baseline (`v2` frontend) | rgb(153, 67, 33) | rgb(248, 227, 215) | 5.335:1 | No | No | Step 5 scripted check, 2026-12-01 |

### Script reference (earlier candidate-only run; consistent with the measurements above)

From [visual-check.md](visual-check.md), produced by `node scripts/a4-visual-check.mjs` on the candidate:

| Label | Text colour | Effective background | Script ratio |
|---|---|---|---|
| Open | rgb(17, 27, 23) | rgb(255, 255, 255) (label fill) | 17.603:1 |
| Locked out | rgb(255, 255, 255) | rgb(17, 27, 23) (label fill) | 17.603:1 |
| Handover overdue | rgb(90, 21, 5) | rgb(255, 244, 239) (label fill) | 12.588:1 |
| Awaiting acknowledgment (non-overdue, 06:10) | rgb(43, 58, 51) | rgb(255, 255, 255) (label fill) | 11.961:1 |

Each label paints its own opaque fill, so the row background (default, selected, hovered or
overdue) does not sit under the text.
