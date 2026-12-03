# Post-revision fresh-session probe answers

Session `feb678db-197c-479e-858c-f0532ded9f24` · Claude Code 2.1.333 (VS Code extension) · Opus 5.5 · effort medium · 2026-12-03, 19:11 to 19:23 UTC (about 12 min).

**Checkout inspected:** `HW3-Spec-Driven-Development`, branch `a4-living-gtmancobrar`, commit `fd4266e29b9b371702237d29ca94469c31a2e817`, clean working tree. The probe used only tracked files and was read-only. The session opened in the parent folder, but the probe did not read the files there (it is not a git checkout). The same session was later used to write up this evidence. That later work happened after the probe answers below and did not change them.

The answers below are condensed from the session reply. All paths are relative to the branch root. Line numbers refer to `fd4266e`.

## 1. Current target for status legibility

`specs/003-v2-record-integrity/spec.md` is the stated current spec (line 5). The target is set by REQ-10 / FR-028 (lines 362–366) and §6A (lines 456–484):

| | Target (design goal) | Minimum acceptable (pass) |
|---|---|---|
| AC-1 contrast | every label ≥ 8:1 | every label ≥ 7:1 |
| AC-2 size, grayscale, layout | ≥ 16 CSS px, plus the grayscale and layout checks | ≥ 14 CSS px, same checks |
| AC-3 browser check | all four row checks A–D pass | same |

SC-008 (line 434) makes the minimums plus all of AC-3 the pass condition. The reference setup is Chromium, 100% zoom, 768 × 1024 CSS px portrait, with the seeded states at 06:10 and 06:40 (lines 451–454). §7 (lines 490–497) records both targets met and AC-3 at 4/4 (V2: 1/4).

## 2. Why that target, and what trade-off was accepted

- **Why:** Teo Salinas's change request A4-CR-4. Tinted safety glasses make the badges and the overdue highlight blur together, and misreading a status risks walking to the wrong machine or misjudging lockout (spec lines 438–442, 239–240; `docs/goal-model.md` lines 170–178).
- **Not documented:** no tracked file explains the 8:1 / 7:1 or 16 / 14 px values. The probe noted that 7:1 matches WCAG AAA, but marked that as its own inference.
- **Trade-offs it cited:**
  - AC-1 to AC-3 check the browser state, not recognition speed through eyewear on a physical tablet (lines 486–488, 500–501). The commit message for `fd4266e` (from the commit log, not a tracked file) records that the timed-trial AC-3 was replaced.
  - Minimum passes and the target is aspirational (SC-008).
  - Wrapping is allowed instead of clipping (FR-028 item 4; line 470).
  - Next-action text stays at 11 px (`docs/a4-evidence/ac2-legibility.md` lines 44–45).

## 3. What must not change

- Presentation only: status meanings, the 30-minute deadline (FR-025), handover and release rules (FR-014–016, FR-020–022) and the isolation safeguards (FR-028 closing paragraph, line 369; line 401; line 446).
- FR-028 items 1–5: two separate text labels; text identifies each state and hue only reinforces; the 14 px and 7:1 floors; both labels visible on a row that is both locked out and overdue; the row keeps machine, shift, technician and next action, and opens the repair.
- FR-017: "Handover overdue" wherever the acknowledgment state is shown, distinguished by text.
- FR-011: one row per machine with an unclosed record.
- The AC boundaries (lines 462, 470, 476–477), including that "Acknowledged" must not match inside "Not acknowledged".

## 4. Earlier rules that still apply

- FR-025 and US3-7: shift-dated obligation, overdue at 30 minutes, notes never clear it, operators cannot acknowledge, critical isolation changes require a new acknowledgment.
- FR-016: one-action acknowledgment. FR-014 / FR-015: release and good-part gates. FR-020–022: lockout completeness.
- FR-024: the row shows the active stop, otherwise the newest record awaiting closeout. A-6 keeps V2's Pending-closeout listing.
- US3-6: the 06:29 / 06:30 boundary, with the label renamed.
- The overdue row's left border stays as a secondary cue (`plan.md` line 73; `.machine.overdue` in `styles.css`).
- No longer in force: R-18 to R-21 (lines 586–589) replace 002 FR-017 ("Not acknowledged" plus an undefined highlight), FR-011, FR-010 and SC-005.

## 5. Files that disagree

| # | Files | Disagreement | Which rule is current |
|---|---|---|---|
| 1 | 002 `spec.md` line 224, `v1-spec-reference.md` line 224, 001 spec | Overdue is "Not acknowledged" with an undefined highlight. | Each is bannered HISTORICAL — SUPERSEDED. 003 FR-017 wins (R-18). |
| 2 | Root `traceability.md` line 75 | "06:30 is Not acknowledged." | V1 evaluation, kept immutable (`plan.md` lines 116–118), but it has no superseded banner. |
| 3 | `docs/v2-evidence/final-interval-check.txt`, `docs/v2-change-map.md` line 12 | V2 output showing "Not acknowledged". | Historical evidence kept on purpose (T029). Change map line 14 records the rename. |
| 4 | Spec §6A AC-3 (line 475), `quickstart.md` lines 32–33, T027 | They cite `docs/a4/check-ac3.mjs` and recorded AC-3 output, but neither is tracked on this branch. | The spec says the runner is in the group repository, so the 4/4 result can't be checked from this branch. |
| 5 | Spec §7 line 495 vs. `visual-check.md`, `ac1-contrast.md` line 35 | §7 says "every label ≥ 12.588:1", but "Awaiting acknowledgment" measures 11.961:1, and FR-028 item 3 covers each label. | Still passes 8:1. The §7 wording holds only for AC-1's three labels. |
| 6 | Spec lines 459 and 467 and `plan.md` lines 104–105 vs. `ac1-contrast.md` line 3 and `ac2-legibility.md` line 3 | The spec calls for manual inspection, but every measured row is credited to a "Step 5 scripted check". The manual confirmation appears only in the header text. | The branch holds no separate manual record. |
| 7 | Constitution II vs. REQ-10 | Every requirement must cite transcript evidence; REQ-10 has none. | The gap is acknowledged (`goal-model.md` lines 167–168; spec line 118), not resolved. |

The probe found no disagreement between the current spec, plan, tasks, UI contract, README, CSS and tests on the label vocabulary, size or contrast thresholds.
