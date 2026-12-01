# Implementation Plan: CR-4 Night-Shift Status Legibility on Open Repairs

**Branch**: `a4-discarded-carlpatel` (no new branch) | **Date**: 2026-11-29 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-cr4-status-legibility/spec.md` (approved)

## Summary

On the Open repairs list, each repair row will show two separate, large, high-contrast text labels:

- a **repair-status label**: `Open`, `Locked out`, or `Awaiting closeout`;
- a **handover label**, which reads `Handover overdue · Not acknowledged` when the handover is overdue and `Handover: <existing label>` otherwise.

The change is presentation only. Status, handover and isolation rules in `frontend/domain.js` stay untouched. A small pure helper decides the label text and variant, and unit tests cover it. Browser checks at 06:10 and 06:40 measure AC-1 and AC-2 on the current V2 (baseline) and on the candidate. The December 1 AC-3 revision specifies an automated browser check of SC-003 for Step 5.

## Technical Context

**Language/Version**: Plain ES modules (browser) and Node ≥ 20 for tests; Node 23.11 is installed locally.

**Primary Dependencies**: None. The app is static HTML, CSS and JS, and there is no package install.

**Storage**: N/A. Seeded in-memory state resets on reload.

**Testing**: `npm test` (`node --test tests/*.test.js`). The browser checks use the locally installed Google Chrome 158 (Chromium) in headless mode, driven over the DevTools protocol by a throwaway script in the session scratchpad. That script is not committed and adds no dependencies.

**Target Platform**: Shared shop-floor tablet. The reference viewport is Chromium at 768 × 1024 CSS px, portrait, 100% zoom.

**Project Type**: Static single-page web prototype. `npm run build` copies `frontend/` to `dist/v2/` and frozen `versions/v1/frontend/` to `dist/v1/`.

**Constraints**:
- Every label at least 14 px (target 16) with contrast of at least 7:1 (target 8:1).
- No clipping or horizontal scroll in the ~260 px sidebar.
- Both seeded rows visible in the first 1024 px.
- Domain rules unchanged.
- V1 checksums unchanged.

**Scale/Scope**: One list component in `render()` in `frontend/app.js` (the `<nav aria-label="Machines">` rows), plus row-scoped CSS.

## Constitution Check

The project has no `.specify/memory/constitution.md`, so no constitution gates apply. These project guardrails from the spec are used instead, and re-checked after design:

| Guardrail | Source | Status |
|---|---|---|
| Domain rules and strings unchanged; existing tests pass unmodified | FR-013, SC-004 | Pass: `domain.js` and `tests/domain.test.js` are not edited |
| Frozen V1 byte-identical | FR-014 | Pass: `versions/` is not touched, and `npm run build` verifies the checksums |
| Change limited to Open repairs rows (All machines may inherit) | Spec scope | Pass: CSS is scoped to `.machine`; the detail page, Pending closeout and history are not touched |
| Git limited to stage and commit | User instruction | Pass: no branch, checkout, push or remote commands |

## Design Decisions (research)

### D1. Separate the label decision from rendering

A new module, `frontend/row-labels.js`, exports a pure function:

```js
rowLabels(status, handover) -> {
  status:   {text, variant},   // variant: 'locked' | 'open' | 'closeout'
  handover: {text, overdue}
}
```

- `status` is the existing `status(e)` string from `app.js`.
- `handover` is the existing `D.handover(state, e)` result.
- When `handover.overdue` is true, the handover text is `Handover overdue · ${handover.label}`. In practice this is `Handover overdue · Not acknowledged`.
- Otherwise the text is `Handover: ${handover.label}`.

**Rationale**: The overdue rule stays where it is (`D.handover().overdue`); the helper only presents it. The helper can be unit tested in Node without a DOM. `domain.js` strings are untouched, so all F-04 tests keep passing.

**Alternative rejected**: Changing `handover().label` in `domain.js` to say "overdue". This would break existing tests and would also change the label wherever else it is shown, including the detail page and Pending closeout, which are out of scope.

### D2. Overdue wording in one handover label

The overdue state is a single handover label, `Handover overdue · Not acknowledged`, rather than a third badge.

**Rationale**:
- The handover label stays separate from the repair-status label, which keeps the two states independent (FR-002, FR-005).
- It says "overdue" explicitly (FR-003).
- It keeps V2's existing wording.
- It saves vertical space in a narrow sidebar.

The `Handover:` prefix on the non-overdue labels is a design choice so that `Current shift` is not mistaken for a repair status. It is not an acceptance criterion.

### D3. Visual treatment (row-scoped CSS)

All row labels use 16 px, weight 700, no letter-spacing, line-height 1.3, and `white-space: normal`. They are placed as block-level lines so they wrap instead of clipping.

| Label | Text colour | Background | Border | Contrast |
|---|---|---|---|---|
| `Locked out` | `#ffffff` | `#6e1d0c` (solid fill) | 2 px solid `#6e1d0c` | **11.39:1** |
| `Open` | `#19332d` | `#ffffff` | 2 px solid `#19332d` (outline) | **13.52:1** |
| `Awaiting closeout` | `#19332d` | `#ffffff` | 2 px dashed `#19332d` | **13.52:1** |
| Handover overdue | `#5c1f0a` | `#fdf0e8` | 2 px solid `#5c1f0a` | **11.36:1** |
| Handover, not overdue | `#19332d` | `#eef2ec` | none | **11.94:1** |

Each label has its own opaque background, so the effective background does not depend on whether the row is selected or overdue. The lowest ratio above is 11.36:1, which is above the 8:1 target.

The filled `Locked out` vs outlined `Open` treatment is the **optional** non-hue cue (FR-006). Acceptance relies only on the text. No icons are planned, to keep row height down.

The existing 4 px left border on `.machine.overdue` stays as an extra cue. The `Running` badge on All machines keeps its current style, because it has no repair to label.

### D4. Row layout in the 260 px sidebar

The status label moves to its own line directly under the machine name inside the `.machine-select` button. It is no longer squeezed to the right of the name, so a 16 px label never competes with the name for width. The handover label stays where V2 shows it, after the next-action and shift lines. Next-action text (`.machine p`, 11 px) and the shift/person line are not shrunk.

The row's full-width select button and its `data-action="select"` binding are unchanged, so tapping anywhere on the name or status still opens the repair.

**Risk**: Taller rows could push Press 12 below 1024 px. In V2 the sidebar header (title, h1, metrics, tabs) takes roughly the first 480 px. If the browser check shows the second row's labels below the fold, the fallback is to tighten the row's internal spacing only, keeping the text sizes and the aside header unchanged. Any such adjustment will be reported.

## Implementation Steps

1. **Baseline capture (no code change)**: Run the browser check (below) against the current V2 and record the 06:10 and 06:40 measurements. This gives the before values for AC-1 and AC-2.
2. **Add `frontend/row-labels.js`** with `rowLabels()` (D1, D2).
3. **Add `tests/row-labels.test.js`** covering:
   - `Locked out` + overdue gives the locked variant plus `Handover overdue · Not acknowledged`;
   - `Open` + overdue;
   - `Open` + not overdue (`Handover: Awaiting acknowledgment`), with no "overdue" text;
   - `Awaiting closeout` gives the closeout variant;
   - `Reacknowledgment required` (not overdue) carries no overdue text;
   - an integration-style case using `D.createState()` and `D.advanceClock` from 06:10 to 06:40, checking Press 12 and Molder 8 labels in both states.
4. **Edit `frontend/app.js`, the nav row template only**:
   - import `rowLabels`;
   - for rows with an open repair, render the status label under the name and replace the handover badge with the new handover label;
   - leave `Running` rows, the main-panel badge, `pendingView`, history and every action binding unchanged.
5. **Edit `frontend/styles.css`**: append row-scoped rules (`.machine .row-status`, `.row-status.locked|open|closeout`, `.machine .row-handover`, `.row-handover.overdue`) per D3 and D4. Do not modify the global `.badge`, `.warn` or `.danger` rules.
6. **Run the regression checks** (below), then the candidate browser check. Iterate on spacing only if FR-010 fails.
7. **Write `specs/001-cr4-status-legibility/verification.md`** with:
   - the baseline vs candidate measurement tables;
   - grayscale screenshot paths;
   - pass/fail per AC-1 and AC-2 at minimum and target level;
   - a Step 5 recording table for the revised AC-3 browser assertions.
8. **Stage and commit**: spec, checklist, plan, verification, code and tests in one commit on the current branch. `.specify/feature.json` is included so that later spec-kit commands can find the feature.

## Verification

### Regression checks (automated)

- `npm test`: all existing `tests/domain.test.js` tests pass unchanged, and the new `tests/row-labels.test.js` tests pass.
- `npm run build`: succeeds, which confirms the frozen V1 checksums (FR-014).
- `git diff --stat` shows no changes under `versions/`, `frontend/domain.js` or `tests/domain.test.js`.

### Browser checks: AC-1 and AC-2 at 06:10 and 06:40

Setup:
- `npm start` (builds `dist/` and serves `http://localhost:4183/v2/`);
- headless Chrome 158, viewport 768 × 1024 CSS px, deviceScaleFactor 1 (100% zoom), no throttling;
- fresh page load, default user, seeded records;
- click **Open repairs**.

Run the same script on baseline V2 (step 1) and the candidate (step 6).

**State A, 06:10 (fresh load)**: Expect Molder 8 = `Open` and Press 12 = `Locked out`, with no overdue cue on either row.

**State B, 06:40**: Click **+15 min** twice. Expect Molder 8 = `Open` and Press 12 = `Locked out` (unchanged), and both rows show `Handover overdue · Not acknowledged`.

In each state, for each Open repairs row, the script records:

| Check | How | Pass (min / target) |
|---|---|---|
| Fixture correct | Row status text and handover text | Matches the state A or B expectations above |
| AC-1 contrast | Computed `color` vs effective background (the label's own background, or the nearest opaque ancestor if transparent; lowest value if layered), using WCAG relative luminance, unrounded | ≥ 7:1 / ≥ 8:1 for `Open`, `Locked out` and the overdue label |
| AC-2 size | Computed `font-size` of each relevant label | ≥ 14 px / ≥ 16 px |
| AC-2 independence | Status label and handover label are separate elements, both present on the same row; the overdue text appears only in state B | Both present; overdue only when due |
| AC-2 clipping | For each label, `scrollWidth ≤ clientWidth` and `scrollHeight ≤ clientHeight`; the label's rect lies inside the row's rect | No clipping |
| AC-2 horizontal scroll | `document.documentElement.scrollWidth ≤ 768`; the nav and aside have no horizontal overflow | No horizontal scroll |
| FR-010 first viewport | Both rows' label rects have `bottom ≤ 1024` before any scrolling | Both rows visible |
| FR-011 preserved info | Each row still contains the name, nickname/line, next-action text (font-size unchanged at 11 px) and the shift/person line | Present |
| FR-012 navigation | Clicking each row's select button updates the main heading to that machine | Opens the repair |

**Grayscale check**:
- Enable `Emulation.setEmulatedVisionDeficiency('achromatopsia')` and capture full-viewport screenshots in states A and B for baseline and candidate.
- Save them to `specs/001-cr4-status-legibility/verification/` (four PNGs) for manual review that `Open`, `Locked out` and the overdue cue read from text alone.
- The same screenshots support the Step 5 setup.

### AC-3 browser verification (December 1 revision)

Use the same Chromium setup and seeded data. At 06:40, assert the visible repair and overdue text in both rows. Open Molder 8 with an eligible incoming-shift technician account and select **Acknowledge handover**. Assert that Molder 8 now shows its positive acknowledged state without the overdue cue and that Press 12 still shows both locked out and overdue. Use the same assertions on baseline V2 and the candidate. Save the visible text, pass/fail output, and before and after screenshots in the Step 5 evidence. All four row checks must pass. The former timed tablet criterion was used during the initial evaluation and is recorded in the group evidence.

## Project Structure

### Documentation (this feature)

```text
specs/001-cr4-status-legibility/
├── spec.md                 # approved spec
├── checklists/requirements.md
├── plan.md                 # this file
├── verification.md         # step 7: baseline vs candidate results, AC-3 template
└── verification/           # step 7: grayscale screenshots (baseline/candidate × 06:10/06:40)
```

`research.md`, `data-model.md`, `contracts/` and `quickstart.md` are not created. The design decisions are short and recorded above, there is no data model change (presentation only), and there are no external interfaces.

### Source Code (repository root)

```text
frontend/
├── app.js          # EDIT: nav row template only
├── styles.css      # EDIT: append row-scoped label rules
├── row-labels.js   # NEW: pure label helper
└── domain.js       # unchanged
tests/
├── domain.test.js      # unchanged
└── row-labels.test.js  # NEW
versions/v1/        # unchanged (frozen)
```

**Structure Decision**: Keep the existing flat static-app layout. A single new helper module is the smallest testable unit; no framework or build-step changes are needed.

## Complexity Tracking

No violations to justify.
