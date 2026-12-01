# Tasks — living spec 003 (V2 + A4-CR-4)

Legend: `[X]` done · `[ ]` to do · `[P]` can run in parallel · `[manual]` a human performs it in
a browser · `[human]` needs participants and cannot be done by the agent.

## V2 (F-01–F-05) — complete, still relevant
### Setup and specification
- [X] T001 Preserve V1 and Step 4 inputs in versions/v1/ and step4-evaluation/.
- [X] T002 Record approved F-01–F-05 refinements in spec.md, docs/goal-model.md and constitution.
- [X] T003 Generate plan.md, data-model.md and contracts/ui.md before implementation.
### US1 — Complete isolation records (F-01/F-02)
- [X] T004 [US1] Add source applicability and historical evidence gates in frontend/domain.js (REQ-02/06/09).
- [X] T005 [US1] Expose missing evidence and source decisions in frontend/app.js (REQ-06/09).
### US2 — Preserve separate stop intervals (F-03)
- [X] T006 [US2] Add active-stop and pending-closeout selectors in frontend/domain.js (REQ-01/02/08).
- [X] T007 [US2] Add pending closeout navigation in frontend/app.js (REQ-01/05).
### US3 — Explicit shift acceptance (F-04)
- [X] T008 [US3] Keep dated acknowledgment obligations across notes and critical changes in frontend/domain.js (REQ-07).
### US4 — Evidence-based verification (F-05)
- [X] T009 [US4] Add operating-shift evidence and repeat classification in frontend/domain.js and app.js (REQ-08).
### Validation and preservation
- [X] T010 Add revised regression checks in tests/domain.test.js for all findings.
- [X] T011 Package both frozen V1 and V2 with scripts/build.mjs and Pages workflow.
- [X] T012 Record technical validation and mappings in docs/v2-change-map.md and quickstart.md; preserve local v2 branch.

*(The V2 user-story labels above follow the old V2 task grouping, not spec.md's story numbers.)*

## A4 living-spec maintenance
### Specification and planning
- [X] T013 Consolidate specs 001/002/003 into spec.md; mark 001, 002 and v1-spec-reference.md HISTORICAL — SUPERSEDED.
- [X] T014 Revise spec.md for A4-CR-4: REQ-10, FR-028, FR-010/011/017, SC-005/008, US3-4/6, US5, §6A AC-1–AC-3.
- [X] T015 Revise plan.md and tasks.md; fix the quickstart.md overdue label that now contradicts FR-017.

### Baseline for comparison (§6A shared setup)
- ~~T016~~ **DROPPED (user, 2026-11-29)**: no `versions/v2-baseline`. The baseline is the separately deployed `v2` branch.
- ~~T017~~ **DROPPED (user, 2026-11-29)**: `scripts/build.mjs` and the comparison index stay unchanged (autocrlf checksums would break the Linux Pages build).

### US5 — At-a-glance status in Open repairs (REQ-10)
- [X] T018 [US5] In frontend/domain.js, change the overdue `handover().label` to "Handover overdue" (FR-017). Export `repairStatus(e)` (moved unchanged from app.js) for FR-010/011/028.
- [X] T019 [US5] In tests/domain.test.js, **update the existing F-04 assertion from 'Not acknowledged' to 'Handover overdue'** (to be called out in the report). Add the §6A fixture test: 06:10 Molder 8 Open and Press 12 Locked out, neither overdue; 06:40 both "Handover overdue" with statuses unchanged. Add an Awaiting closeout status case and keep the 06:29 "Awaiting acknowledgment" check.
- [X] T020 [US5] In frontend/app.js, render each Open repairs and All machines row as one button holding separate `.row-status` and `.row-handover` text labels with state modifiers and visually hidden "Repair status:" / "Handover:" prefixes. Keep machine, shift, latest technician and next action. Use `D.repairStatus` in the list and the machine view. Change the Pending closeout overdue text to "Closeout · Handover overdue" (FR-011, FR-017, FR-028).
- [X] T021 [US5] In frontend/styles.css, add `:root` label tokens and set labels to 16 CSS px bold. Aim for at least 8:1 contrast on default, selected and overdue row backgrounds. Separate states by fill, outline and border weight, not hue. Let the row header wrap. Keep the overdue row border as a secondary cue (FR-028 items 1–4).
- [X] T022 [P] [US5] Update contracts/ui.md to list `repairStatus` and the Open repairs row's two-label structure, once T018/T020 land.

### Verification
- [X] T023 [P] Add tests/contrast.test.js: compute WCAG ratios for every label token against every row background in styles.css. Fail below 7:1 and print any pair below 8:1.
- [X] T024 Add scripts/a4-visual-check.mjs: headless local Chrome over the DevTools Protocol (Node built-in WebSocket, no packages) at **768 × 1024**, scale factor 1, 100% zoom. Run on the **candidate only**, in both fixture states (06:10, 06:40), and record that baseline values come from the group's shared V2 baseline. Record each label's computed color, effective background, font size, contrast and clipping, plus page horizontal overflow. Capture normal and achromatopsia screenshots into docs/a4-evidence/.
- [X] T025 [manual] *(done 2026-12-01 — measured and confirmed in DevTools; see docs/a4-evidence/ac1-contrast.md)* **AC-1** at 768 × 1024 in Chromium DevTools on baseline and candidate, both fixture states. Record computed text and effective background colors and unrounded WCAG ratios for Open, Locked out and Handover overdue in docs/a4-evidence/ac1-contrast.md. Cross-check against T024 and compare with 8:1 (target) and 7:1 (minimum).
- [X] T026 [manual] *(done 2026-12-01 — measured and confirmed in DevTools; see docs/a4-evidence/ac2-legibility.md)* **AC-2** at 768 × 1024 in Chromium DevTools on baseline and candidate, both fixture states. Record computed font sizes against 16/14 px. Under grayscale or achromatopsia emulation, confirm text identifies Open or Locked out and a separate "Handover overdue" cue. Confirm no clipping or horizontal scroll, including on the Press 12 locked-out and overdue row, and that each row still opens its repair. Record in docs/a4-evidence/ac2-legibility.md.
- [X] T027 **AC-3 (revised 2026-12-01, spec §6A)**: run the group runner `docs/a4/check-ac3.mjs` (group repository) against clean `git archive` exports of `v2` and this candidate, and record the JSON and before/after screenshots. Done: candidate 4/4, V2 1/4. *(The earlier timed tablet protocol in docs/a4-evidence/ac3-walkthrough.md is kept as history and was not run.)*
- [X] T028 Regression: run `npm test`. Run `npm run build` and report its result as-is; on this Windows autocrlf checkout it is expected to fail with "Frozen V1 changed", an environment issue. Do not edit versions/v1, its checksums.json or the checksum logic. Verify the V1 files against checksums.json with CRLF→LF normalization in memory only. Confirm US5-4 (tap Press 12, the full repair and next action open, handover and release unchanged) and US1–US4 behavior. *(2026-12-01: on a clean `git archive` export with core.autocrlf=false, `npm test` exited 0 (29/29) and `npm run build` exited 0 with the V1 checksums matching.)*

### Documentation and traceability
- [X] T029 [P] Record REQ-10 (goals G1.3.2, G1.3.5, G2.1; evidence A4-CR-4; no transcript line) in docs/goal-model.md, docs/traceability-v2.md and docs/v2-change-map.md. Leave the root traceability.md and the historical V2 browser evidence untouched.
- [X] T030 [P] Update README.md (V2 behavior) and quickstart.md with the A4-CR-4 walkthrough, a note that the baseline is the `v2` branch, and the scripted and manual check commands.
- [X] T031 [P] Amend .specify/memory/constitution.md (PATCH 1.2.0 → 1.2.1, dated note) so Principle I's scope wording includes REQ-10.

## Dependencies
(T018 → T019, T020 → T021 → T022) → (T023, T024) → T025, T026 → T027 → T028 → T029, T030, T031.
T023 can start once T021's tokens exist. T027 depends on the finished candidate. One agent executes;
`[P]` tasks touch different files.
