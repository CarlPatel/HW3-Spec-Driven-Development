# Verification: CR-4 Night-Shift Status Legibility on Open Repairs

**Spec**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Date**: 2026-11-29

This file keeps two kinds of evidence separate:

- **Part A — Claude's browser results (instrumented pre-check).** Automated measurements Claude ran during implementation. They are **not** the acceptance run.
- **Part B — Step 5 acceptance checks (run by the user).** Use this part for the member’s own AC-1/AC-2 inspection and automated AC-3 run. The revised AC-3 procedure dates to December 1.

---

## Part A — Claude's browser results (not acceptance evidence)

### Environment

| Item | Value |
|---|---|
| Browser | Google Chrome 158.0.8127.37 (Chromium), headless, driven over the DevTools protocol |
| Viewport / zoom | 768 × 1024 CSS px, deviceScaleFactor 1 (100%), portrait |
| Network | Local static server, no throttling |
| Baseline | Copy of the V2 `frontend/` taken before any edits (sha256 `app.js` ee1813e3…, `styles.css` 94413d05…), served on its own |
| Candidate | `npm run build` output, `dist/v2/` |
| Fixture | Fresh load → **Open repairs** → 06:10; then **+15 min** twice → 06:40 |
| Contrast method | WCAG relative luminance on the computed `color` vs the effective background (alpha-composited ancestors), unrounded |

Raw results and screenshots are in [`verification/claude-browser/`](./verification/claude-browser/): `baseline.json`, `candidate.json`, and per state a colour PNG and an `-achromatopsia` PNG, plus `*-0640-after-molder8-ack.png`.

### AC-1 — Label contrast (min 7:1, target 8:1)

| State | Row | Label | Baseline V2 | Candidate |
|---|---|---|---|---|
| 06:10 | Molder 8 (selected) | Open | 4.892:1 (`#89601d` on `#fbefd1`) | **13.524:1** (`#19332d` on `#ffffff`) |
| 06:10 | Press 12 | Locked out | 4.892:1 | **11.388:1** (`#ffffff` on `#6e1d0c`) |
| 06:40 | Molder 8 (selected) | Open | 4.892:1 | **13.524:1** |
| 06:40 | Press 12 | Locked out | 4.892:1 | **11.388:1** |
| 06:40 | Molder 8 | Overdue handover | 5.335:1 ("Not acknowledged") | **11.360:1** ("Handover overdue · Not acknowledged", `#5c1f0a` on `#fdf0e8`) |
| 06:40 | Press 12 | Overdue handover | 5.335:1 | **11.360:1** |

Non-overdue handover label at 06:10 (a design choice, not an acceptance criterion): baseline 5.307:1, candidate 11.945:1.

**Claude pre-check**: The candidate meets the target (≥ 8:1) on every label. The baseline misses the minimum on every label.

### AC-2 — Legible, independent labels (min 14 px, target 16 px)

| Check | Baseline V2 | Candidate |
|---|---|---|
| Font size: Open / Locked out / overdue label | 9 px / 9 px / 9 px | **16 px / 16 px / 16 px** |
| Status and handover are separate elements on the same row | Yes | Yes (both states, both rows) |
| Overdue text cue | "Not acknowledged" (does not say overdue) | "Handover overdue · Not acknowledged" at 06:40 only; "Handover: Awaiting acknowledgment" at 06:10 |
| Grayscale (achromatopsia): Open / Locked out readable from text | Yes, but 9 px | Yes. Locked out is also filled and Open outlined (optional cue) |
| Clipping (label `scrollWidth/Height` vs client size, label inside row rect) | None | None, including Press 12 locked out + overdue |
| Horizontal scroll (document 768 px; nav 215/215; aside 259/259) | None | None |
| Both seeded rows inside the first 1024 px | Yes (lowest label bottom 789 px) | Yes (lowest label bottom 909 px) |
| Next action text preserved | 11 px | 11 px, unchanged text |
| Name, nickname · line, shift · person preserved | Yes | Yes |
| Clicking a row opens its repair (Molder 8, Press 12) | Yes | Yes |

**Claude pre-check**: The candidate meets the target on every item.

### Boundary spot checks (06:40, candidate)

- **Press 12: Locked out and Handover overdue together.** The row shows `Locked out` and `Handover overdue · Not acknowledged` as two separate labels. Press 12 cannot be acknowledged under the existing rules (`Missing: Applicable source not recorded – Electrical`), so it stays overdue after Molder 8 is acknowledged. Its detail page is unchanged: heading badge `Locked out`, Handover card `Not acknowledged`, and the Acknowledge handover button is present.
- **Molder 8: acknowledgment clears the overdue label.** Switched to Maya Chen (Day technician), selected Molder 8, and pressed the existing **Acknowledge handover** button. Notice: "Record updated." The Handover card reads `Acknowledged` with "Acknowledged by Maya Chen · Nov 15, 06:40 AM. Locks: none". The row then shows `Open` and `Handover: Acknowledged` (11.945:1). The overdue label and the row's overdue border are gone. Baseline V2 behaved the same with its old labels.
- **Acknowledgment rules preserved.** `tests/row-labels.test.js` also shows that Teo (Night) is still refused for Molder 8 ("current clock shift"), and that Maya is still refused for Press 12 because Electrical is missing. `frontend/domain.js` is byte-identical to the baseline (sha256 05aef10b…).

### Regression checks

| Command | Result |
|---|---|
| `npm test` | 30 tests, 30 pass, 0 fail: 24 existing `domain.test.js`, unchanged, plus 6 new `row-labels.test.js` |
| `npm run build` | Succeeds. "Built comparison site: dist/v1/ (frozen) and dist/v2/ (revised)." The frozen V1 checksum check passed |

---

## Part B — Step 5 acceptance checks (user-run, pending)

Fill this part in during Step 5. Part A must not be copied into it.

### AC-1 / AC-2 manual inspection (Chromium DevTools, 768 × 1024, 100%)

| Version | State | Row | Label | Text colour | Effective bg | Ratio | Font px | Grayscale OK | Layout OK |
|---|---|---|---|---|---|---|---|---|---|
| V2 baseline | 06:10 | Molder 8 | Open | | | | | | |
| V2 baseline | 06:10 | Press 12 | Locked out | | | | | | |
| V2 baseline | 06:40 | Molder 8 | Open / overdue | | | | | | |
| V2 baseline | 06:40 | Press 12 | Locked out / overdue | | | | | | |
| Candidate | 06:10 | Molder 8 | Open | | | | | | |
| Candidate | 06:10 | Press 12 | Locked out | | | | | | |
| Candidate | 06:40 | Molder 8 | Open / overdue | | | | | | |
| Candidate | 06:40 | Press 12 | Locked out / overdue | | | | | | |

### AC-3 — Overdue label updates after acknowledgment

Supplemental run on December 1: **discarded candidate 4/4, V2 1/4**. Codex ran the same Chromium assertions on clean exports of `10410c6` and `5d686de`. V2 passed check C and failed A, B, and D because its overdue text read **Not acknowledged**. The group checkout stores the captured labels, JSON reports and screenshots in `docs/a4/ac3-evidence/`, with the repeatable check at `docs/a4/check-ac3.mjs`. The original timed results remain in the group evidence.

Personal run status: **complete**. Carl ran the check on December 1 using Chromium 158.0.8127.37 on clean exports of V2 `5d686de` and Discarded `5df0cae`. V2 passed **1/4**, and Discarded passed **4/4**. The group checkout stores the personal reports and screenshots in `docs/a4/ac3-evidence/discarded/revision/`.

Use a fresh Chromium session at 768 × 1024 CSS px, portrait, 100% zoom, with the seeded repairs and no network throttling. At 06:40, record both rows. Open Molder 8 with an eligible incoming-shift technician account, select **Acknowledge handover**, then record both rows again. Assert the expected visible text in each named row. Match **Acknowledged** as the positive state. Save the browser output and before and after screenshots.

| Check | Expected visible row state | Baseline V2 observed / pass | Candidate observed / pass |
| --- | --- | --- | --- |
| A. Molder 8 before | Open and Handover overdue | Open / Not acknowledged — **Fail** | Open / Handover overdue · Not acknowledged — **Pass** |
| B. Press 12 before | Locked out and Handover overdue | Locked out / Not acknowledged — **Fail** | Locked out / Handover overdue · Not acknowledged — **Pass** |
| C. Molder 8 after | Open and Acknowledged, overdue cue absent | Open / Acknowledged — **Pass** | Open / Handover: Acknowledged — **Pass** |
| D. Press 12 after | Locked out and Handover overdue | Locked out / Not acknowledged — **Fail** | Locked out / Handover overdue · Not acknowledged — **Pass** |

**Target and minimum:** 4 of 4 row checks pass. Record the variant and commit for each run in the group evidence.
