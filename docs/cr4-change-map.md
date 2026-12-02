# CR-4 change map — status legibility on the Open repairs list

Change request: A4-CR-4 (Teo Salinas, night-shift technician). Spec: `specs/004-cr4-status-legibility/`
(delta on frozen 002/003). Baseline for comparison: frozen V2 `versions/v2/` (816cdef), served at
`/v2/`; candidate served at `/candidate/` (`npm start`).

## Traceability

| FR | REQ / goal | Evidence | Code | Automated check | Manual check |
|---|---|---|---|---|---|
| FR-028 status label, non-hue | REQ-05 / G1.3.2 | A4-CR-4; T1-L85 | `listRow` (frontend/domain.js), `rowLabels` + `LOCK_SVG` (frontend/app.js), `.status-label/.status-open/.status-locked` (frontend/styles.css) | tests/cr4-legibility.test.js "FR-028…", "FR-030: status label tokens…" | quickstart AC-1/AC-2 |
| FR-029 separate "Handover overdue" cue | REQ-07 / G1.3.5 | A4-CR-4; T1-L47, T10-L11 | `listRow.handoverText`, `WARN_SVG`, `.overdue-label` | "FR-029: at 06:40…" (incl. acknowledgment and FR-022 gate) | quickstart AC-2 |
| FR-030 ≥ 7:1 (target 8:1), ≥ 14 px (target 16 px), no clip/scroll | REQ-05/07 | A4-CR-4 | `:root` label tokens; `.row-labels` wrap layout | "FR-030: overdue token contrast…/font sizes" | headless measurement below |
| NC-1–NC-4 | REQ-05–09 | 002/003 | `handover()` and all gates unchanged; machine view keeps "Not acknowledged" | tests/domain.test.js (unchanged, 24 pass); FR-029 test asserts machine-view label and FR-022 gate | row tap measured below |

## AC-1 / AC-2 measurements (2026-11-30)

Headless Google Chrome (Chromium engine), 768 × 1024 CSS px, deviceScaleFactor 1, 100% zoom,
fresh page per version, built-in records, local server. Script: `docs/cr4-evidence/measure.mjs`;
raw output: `docs/cr4-evidence/measurements.json`; screenshots in `docs/cr4-evidence/`.
Ratios are WCAG relative-luminance contrast of computed `color` against the label's effective
background, truncated (not rounded up).

| Version | Time | Row | Label | Text / background | Font | Ratio |
|---|---|---|---|---|---|---|
| V2 | 06:10 & 06:40 | both | Open / Locked out (same badge) | rgb(137,96,29) / rgb(251,239,209) | 9 px | 4.89 |
| V2 | 06:10 | both | Awaiting acknowledgment | rgb(82,104,83) / rgb(237,241,235) | 9 px | 5.30 |
| V2 | 06:40 | both | Not acknowledged | rgb(153,67,33) / rgb(248,227,215) | 9 px | 5.33 |
| Candidate | 06:10 & 06:40 | Molder 8 | Open | rgb(20,48,42) / rgb(255,255,255) | 16 px | 14.13 |
| Candidate | 06:10 & 06:40 | Press 12 | Locked out | rgb(255,255,255) / rgb(92,26,11) | 16 px | 13.06 |
| Candidate | 06:40 | both | Handover overdue | rgb(61,36,0) / rgb(255,243,214) | 16 px | 13.12 |

Candidate layout: `scrollWidth` 768 = `innerWidth` (no horizontal scroll) at both times; no label
clipped (labels wrap, e.g. "Handover overdue" breaks to two lines in the 260 px sidebar); both
seeded rows fully inside the 1024 px starting viewport; next action shown on both rows; clicking each
row opens Molder 8 / Press 12. Under achromatopsia emulation (`*-0640-achromatopsia.png`) every row
reads Open or Locked out as text and shows a separate "Handover overdue" cue; V2 shows near-identical
grey badges.

Result against spec: SC-401 target (≥ 8:1) met; SC-402 target (≥ 16 px, grayscale, layout) met in
headless Chrome. A person should still repeat the DevTools check in desktop Chromium per quickstart
before final sign-off.

## AC-3 / SC-403 — overdue label updates after acknowledgment

On December 2, 2026, Codex ran the [shared Chromium check](https://github.com/CarlPatel/HW3-Spec-Driven-Development/blob/11f5731def28790e3fd3b9162a006956b9b756b1/docs/a4/check-ac3.mjs) on clean exports of V2 (`5d686de`) and the accumulated candidate (`27ef705`) in Chromium 158.0.8127.107 at 768 × 1024 CSS px and 100% zoom. V2 passed **1/4** (exit 1). It showed **Not acknowledged** on overdue rows and passed the positive **Acknowledged** check for Molder 8. The candidate passed **4/4** (exit 0). Molder 8 switched to **Acknowledged** and Press 12 stayed **Locked out / Handover overdue**.

The group evidence file `docs/a4/evidence-accumulated.md` links the new assertion JSON, screenshots, and packaging checks.

## Historical check — original timed recognition template

Blank template from the original procedure. The current AC-3 uses the browser verification above.

Conditions: tablet ____ · browser ____ · brightness ____ · ambient lighting ____ · eyewear ____ · starting distance ____

| # | Participant | Version | Named press | Shown state | Answer (status / overdue) | Correct | Time (s) | Moved closer / zoomed / opened |
|---|---|---|---|---|---|---|---|---|
| 1 | | | | | | | | |
| 2 | | | | | | | | |
| 3 | | | | | | | | |
| 4 | | | | | | | | |
| 5 | | | | | | | | |
| 6 | | | | | | | | |
| 7 | | | | | | | | |
| 8 | | | | | | | | |
| 9 | | | | | | | | |
| 10 | | | | | | | | |
| 11 | | | | | | | | |
| 12 | | | | | | | | |

Target: 12/12 correct ≤ 3 s, no aids. Minimum: ≥ 10/12 ≤ 5 s, no aids, zero locked-out rows read as
Open, zero missed overdue on locked-out rows.
