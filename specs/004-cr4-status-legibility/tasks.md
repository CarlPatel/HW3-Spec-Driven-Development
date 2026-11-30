---
description: "Task list for CR-4 status legibility"
---

# Tasks: CR-4 — Status legibility on the Open repairs list

**Input**: `specs/004-cr4-status-legibility/` (spec.md, plan.md, research.md, data-model.md, contracts/ui.md, quickstart.md)

**Prerequisites**: plan.md, spec.md

**Tests**: Included. Plan and SC-404 call for automated checks in `tests/cr4-legibility.test.js`.

**Organization**: Tasks are grouped by user story. Every code change carries an `FR-028/029/030` + REQ comment (Constitution II).

**Hard limits**:
- Do not edit `specs/001-*`, `specs/002-*`, `specs/003-*` or `versions/v1/`.
- Do not create or switch branches.
- Use Git only to stage and commit.

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup — frozen V2 baseline (research R-7)

**Purpose**: Freeze the current V2 so that the ACs can compare V2 and the candidate under identical conditions. This MUST happen before any `frontend/` edit.

- [X] T001 Copy `frontend/index.html`, `frontend/app.js`, `frontend/domain.js` and `frontend/styles.css`, exactly as committed at 816cdef, into `versions/v2/frontend/`. Confirm that `git diff 816cdef -- frontend/` is empty first.
- [X] T002 Create `versions/v2/checksums.json` in the same format as `versions/v1/checksums.json` (`{"baseline":"<full sha of 816cdef>","files":{<file>: sha256}}`), plus a short `versions/v2/README.md` that states that it is frozen and why (CR-4 comparison baseline).
- [X] T003 Update `scripts/build.mjs`:
  - Verify the checksums for both `versions/v1` and `versions/v2` (throw `Frozen V2 changed: <file>` on mismatch).
  - Copy `versions/v2/frontend` → `dist/v2` and `frontend` → `dist/candidate`.
  - Add a third "Candidate (CR-4)" card to the index page and relabel the V2 card as the frozen baseline.
- [X] T004 [P] Update the log/console messages in `scripts/prepare-pages.mjs` and `scripts/serve.mjs` to mention `/candidate/`. Do not change any behavior.

**Checkpoint**: `npm run build` produces `dist/v1`, `dist/v2` and `dist/candidate`. `dist/v2` is byte-identical to 816cdef `frontend/`.

---

## Phase 2: Foundational — list-row selector (data-model `ListRow`)

**Purpose**: Provide the pure label derivation that US1 and US2 both render.

- [X] T005 Add `export function listRow(s, e)` to `frontend/domain.js`, near `handover`, with the comment `// FR-028/FR-029 (REQ-05/REQ-07), CR-4: list presentation only`. It returns the following fields:
  - `status`: `'Locked out'` if `activeLocks(e).length`, else `'Awaiting closeout'` if `e.firstGoodAt !== null`, else `'Open'`.
  - `statusKind`: `'locked'` iff `status === 'Locked out'`, else `'open'`.
  - `overdue`: `handover(s, e).overdue`.
  - `handoverText`: `'Handover overdue'` if `overdue`, else `handover(s, e).label`.

  Do not modify `handover()` or any other existing function.
- [X] T006 Create `tests/cr4-legibility.test.js` with shared helpers:
  - `fixture()`: `D.createState()`, returning state plus the rows for `m8` and `p12` via `D.openFor`.
  - `advance15(s)`: `D.advanceClock(s, s.now + 15*60000)`.
  - A WCAG `contrast(hexA, hexB)` helper (relative luminance, unrounded).
  - A `cssVar(name)` reader that parses `:root` custom properties from `frontend/styles.css`.

**Checkpoint**: `npm test` passes, and existing `tests/domain.test.js` is unchanged (SC-404).

---

## Phase 3: User Story 1 — Tell locked-out from open at a glance (P1) 🎯 MVP

**Goal**: The status label is readable text with a non-hue treatment, and "Locked out" is inverted and carries a padlock (FR-028, FR-030).

**Independent Test**: Load the fixture at 06:10 under achromatopsia emulation. Molder 8 reads "Open" (outlined) and Press 12 reads "Locked out" (dark fill plus padlock), both at 16 px.

- [X] T007 [P] [US1] In `tests/cr4-legibility.test.js`, test that at 06:10 `listRow` returns:
  - Molder 8: `{status:'Open', statusKind:'open', overdue:false, handoverText:'Awaiting acknowledgment'}`
  - Press 12: `{status:'Locked out', statusKind:'locked', overdue:false, handoverText:'Awaiting acknowledgment'}`
- [X] T008 [P] [US1] In `tests/cr4-legibility.test.js`, test the token contrast from `frontend/styles.css`. Each must be ≥ 8 (expected about 14.13 and 13.06):
  - `--status-open-fg` vs `--status-open-bg`
  - `--status-locked-fg` vs `--status-locked-bg`
- [X] T009 [US1] In `frontend/styles.css`, add the `:root` tokens with these exact values:
  - `--status-open-fg:#14302a; --status-open-bg:#ffffff; --status-open-border:#14302a`
  - `--status-locked-fg:#ffffff; --status-locked-bg:#5c1a0b`

  Add these classes:
  - `.row-labels`: `display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; min-width:0`.
  - `.status-label`: `display:inline-flex; align-items:center; gap:6px; font-size:16px; font-weight:700; line-height:1.25; padding:4px 10px; border-radius:6px; white-space:normal; overflow-wrap:anywhere; max-width:100%`.
  - `.status-open`: open fg/bg and a `2px solid var(--status-open-border)` border.
  - `.status-locked`: locked fg/bg and a `2px solid var(--status-locked-bg)` border.
  - `.status-label svg`: `width:16px; height:16px; flex:none`.

  Comment: `FR-028/FR-030 (REQ-05)`.
- [X] T010 [US1] In `frontend/app.js`, update the machine-list row markup (the `nav[aria-label="Machines"]` map):
  - Remove the status `badge(...)` from inside the `machine-select` button.
  - Inside the button, after the name/nickname span, render `<span class="row-labels">` containing the status label from `D.listRow(state,e)`: `<span class="status-label status-${statusKind}">${lockSvg if locked}${esc(status)}</span>`.
  - Make the button stack vertically (adjust `.machine-select` to `flex-direction:column; align-items:flex-start` in `frontend/styles.css`).
  - Keep `data-action="select"` and `data-machine`.
  - Define the padlock as an inline SVG constant with `aria-hidden="true" focusable="false"` and `fill="currentColor"`.
  - Rows for machines without an open event (All machines tab) keep the existing "Running" `good` badge.

**Checkpoint**: US1 is verifiable on its own (quickstart AC-1/AC-2 status checks at 06:10).

---

## Phase 4: User Story 2 — Overdue handover as its own cue (P1)

**Goal**: A separate "Handover overdue" label appears when FR-025 makes the handover overdue, shown together with the status label, including on locked-out rows (FR-029, FR-030).

**Independent Test**: Advance the fixture to 06:40. Each row shows its status label plus "Handover overdue" (dashed outline plus triangle). Acknowledging Press 12 removes only its overdue label.

- [X] T011 [P] [US2] In `tests/cr4-legibility.test.js`, write the following tests:
  - After two `advance15` calls (06:40): both rows have `overdue:true` and `handoverText:'Handover overdue'`, with statuses unchanged (`'Open'` and `'Locked out'`).
  - After `D.acknowledge(s, p12Event, <current-shift Technician from D.USERS whose shift matches D.shiftAt(s.now)>)`, Press 12 has `overdue:false`, `handoverText:'Acknowledged'` and `status:'Locked out'`.
  - `D.handover(s,e).label` is still `'Not acknowledged'` when overdue, so the machine view is unchanged.
- [X] T012 [P] [US2] In `tests/cr4-legibility.test.js`, test that the contrast of `--overdue-fg` vs `--overdue-bg` is ≥ 8 (expected about 13.13). Also test that the `font-size` declared for `.status-label` and `.overdue-label` in `frontend/styles.css` is ≥ 16px.
- [X] T013 [US2] In `frontend/styles.css`, add the tokens `--overdue-fg:#3d2400; --overdue-bg:#fff3d6; --overdue-border:#3d2400`. Add `.overdue-label` with the same metrics as `.status-label` (16px/700, inline-flex, wrap-safe), overdue fg/bg and a `2px dashed var(--overdue-border)` border. Keep `.machine.overdue` border-left as the extra cue. Comment: `FR-029/FR-030 (REQ-07)`.
- [X] T014 [US2] In `frontend/app.js`, inside the same `.row-labels`, when `row.overdue` is true, render `<span class="overdue-label">${warnSvg}Handover overdue</span>` after the status label. `warnSvg` is an inline triangle-with-exclamation SVG (`aria-hidden="true" focusable="false"`, `currentColor`). When the row is not overdue, render `handoverText` as plain secondary text where the old acknowledgment badge was. Remove the old `badge(h.label, h.overdue?'danger':'')` from list rows only.

**Checkpoint**: Fixture rows at 06:40 meet the spec US2 scenarios 1–3.

---

## Phase 5: User Story 3 — Existing list functions keep working (P2)

**Goal**: NC-1 to NC-4 hold: FR-011 content, row navigation, the gates and the other views are unchanged.

**Independent Test**: Tap each row in both fixture states. The repair opens, and the next action, shift/technician line and acknowledgment state are present. `npm test` passes.

- [X] T015 [US3] In `frontend/app.js`, confirm that each list row still renders the next action (`sum.next`), `sum.shift · sum.last` and the acknowledgment state (FR-011). Confirm that the machine header badge, the pending-closeout badges, the history badges and the handover card in the machine view are untouched. Fix any regression introduced by T010/T014.
- [X] T016 [US3] In `frontend/styles.css`, make sure the row does not overflow at 768 px: `.machine`, `.machine-select` and `.row-labels` use `min-width:0`, and no `white-space:nowrap` or fixed width applies to the labels. Leave the existing `@media` breakpoints unchanged except as needed for wrapping.
- [X] T017 [US3] Run `npm test` and `npm run build`. All tests must pass, including the unchanged `tests/domain.test.js`, and the build must report both frozen versions verified.

---

## Phase 6: Polish & Cross-Cutting

- [X] T018 Headless browser verification of the candidate at 768×1024. If no browser is available, record that and leave the check to the manual quickstart.
  - At 06:10 and 06:40, record each label's computed `color`, `background-color` and `font-size`, and compute the unrounded contrast ratio.
  - Confirm `scrollWidth <= innerWidth`.
  - Confirm that both rows are inside the initial viewport.
  - Confirm that clicking each row opens the repair.
  - Use the same measurements for `dist/v2` as the baseline.
  - Save any screenshots to `docs/cr4-evidence/`.
- [X] T019 [P] Create `docs/cr4-change-map.md` with these contents:
  - An FR-028/029/030 ↔ REQ-05/07 ↔ goal ↔ code location ↔ test/check map.
  - The AC-1/AC-2 measurement table filled from T018, with V2 vs candidate and unrounded ratios.
  - An empty AC-3/SC-403 trial table (12 rows, with columns for participant, version, press, answer, time, aids, conditions) marked **NOT RUN**.
  - A note that SC-403 must not be claimed until the human trials are run.
- [X] T020 [P] Add a one-line pointer to CR-4 in `docs/implementation-map.md`. Do not touch the root `traceability.md`, which is user-supplied and immutable.
- [X] T021 Mark completed tasks `[X]` in this file. Then stage the changed files explicitly by path (`frontend/`, `versions/v2/`, `scripts/`, `tests/cr4-legibility.test.js`, `docs/`, `specs/004-cr4-status-legibility/`, `.specify/feature.json`) and commit on the current branch with a message referencing A4-CR-4 and FR-028–030. Do not push.

---

## Dependencies & Execution Order

- Phase 1 (T001–T004) must finish before any `frontend/` edit, because the baseline must be the untouched V2.
- Phase 2 (T005–T006) blocks US1 and US2.
- US1 (T007–T010) and US2 (T011–T014) both edit `frontend/app.js` and `frontend/styles.css`, so run US1 first and then US2. Their test tasks (T007/T008, T011/T012) can be written in parallel with each other.
- US3 (T015–T017) follows US1 and US2.
- Polish (T018–T021): T018 comes before T019, T020 can run in parallel, and T021 runs last.

## Parallel Examples

- Phase 1: T004 runs alongside T003.
- US1: T007 and T008, both test cases in the same new test file but in independent `test()` blocks, are written before T009/T010.
- US2: T011 and T012 are written before T013/T014.
- Polish: T019 and T020.

## Implementation Strategy

1. **MVP**: Phase 1 + Phase 2 + US1. Locked-out vs open is distinguishable without hue at 16 px. This addresses the safety-critical part of the CR.
2. **Increment**: US2 adds the independent overdue label, which completes FR-029.
3. **Guard**: US3 regression checks, then evidence and docs, then a single commit.

## Requirement coverage

| Requirement / criterion | Tasks |
|---|---|
| FR-028 | T005, T007, T009, T010 |
| FR-029 | T005, T011, T013, T014 |
| FR-030 / SC-401 / SC-402 | T008, T012, T009, T013, T016, T018 |
| NC-1 to NC-4 / SC-404 | T005 (no rule change), T011 (machine-view label), T015, T017 |
| SC-403 (human) | T019 (template only, NOT RUN) |
| Comparison setup | T001–T004 |
