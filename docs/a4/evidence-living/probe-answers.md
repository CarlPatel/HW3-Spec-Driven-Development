# Fresh-session probe answers

Session ea33a0a0-1de2-480e-b18f-71e7eaae00c0 · Opus 5.5 · effort medium · 33 turns · 115 s

## 1. Current target for status legibility

The governing file is **`specs/003-v2-record-integrity/spec.md`**: FR-028 (REQ-10) and §6A. That spec calls itself "the single authoritative statement of the rules in force." Each Open repairs row shows two separate text labels: repair status (Open / Locked out / Awaiting closeout) and acknowledgment state (including "Handover overdue"). Each target comes with a lower pass mark:

| Criterion | Target | Minimum acceptable |
|---|---|---|
| AC-1 contrast (WCAG, lowest ratio under the text) | 8:1 | 7:1 |
| AC-2 label size | 16 CSS px, passes grayscale and layout checks | 14 CSS px, same checks |
| AC-3 tablet recognition | 12/12 trials correct within 3 s with no aids | ≥10/12 within 5 s; no locked-out row called open; no overdue missed on a locked-out row |

These are measured in Chromium at 100% zoom, 768 × 1024 CSS px portrait, at 06:10 and 06:40. SC-008 says the minimum levels are what must pass and the targets are the design goal. `plan.md`, `README.md` and `frontend/styles.css` (header comment) repeat the 16 px / 8:1 design aim.

## 2. Why that target, and what trade-off was accepted

**Why:** spec.md §6A records Teo Salinas's change request A4-CR-4. With tinted safety glasses on, the badges and the overdue highlight blur together. The stated reason is that a technician who misreads a status "can walk to the wrong machine first or misjudge whether a press is under lockout." The "Why this priority" note for User Story 5 says the same.

**What is not documented:** no file explains why these particular numbers were picked (8:1 vs 7:1, 16 px vs 14 px). The 7:1 floor happens to match the WCAG AAA level, but nothing in the repo says so. I won't invent a reason.

**Trade-offs that are recorded:**
- **Wrapping over clipping.** Labels may wrap onto more lines, so rows get taller rather than truncated (FR-028 item 4, AC-2 boundary, `plan.md` styling section).
- **Presentation only.** No status meanings or rules were changed to make the list easier to read (FR-028 closing paragraph).
- **Next-action text left small.** It stays at 11 px, because FR-028 only requires it to be "readable" (`docs/a4-evidence/ac2-legibility.md`).
- **No transcript evidence.** The constitution's traceability check is marked PARTIAL because no interview line backs the request (`plan.md`, `docs/goal-model.md`).
- **No baseline copy in this repo.** The comparison baseline is the separately deployed `v2` branch, because checksums from this Windows checkout would break the Linux Pages build (`plan.md` Decisions, `tasks.md` T016/T017).

## 3. What must not change next time

From spec.md FR-028 (closing paragraph and items 1–5), §6A REQ-10, FR-011 and FR-017:
- Status meanings, the 30-minute overdue deadline (FR-025), the handover and release rules (FR-014–FR-016, FR-020–FR-022) and the isolation safeguards.
- Two independent text labels on every row. Hue may reinforce a state but must never be the only cue. Labels stay at least 14 px and at least 7:1 contrast. Both stay fully visible, even on a row that is locked out and overdue, with no clipping, truncation or horizontal scrolling.
- The row keeps machine, shift of latest entry, latest technician and readable next action, and tapping the row still opens the repair.
- Which rows appear (FR-011): one row per machine with any unclosed record. The row is the machine's active stop if it has one; otherwise it is the newest record awaiting closeout.
- The list and the machine view keep one shared vocabulary for status and acknowledgment (FR-010, FR-017).

On process, `.specify/memory/constitution.md` requires behaviour changes to go into spec.md first, and requirement IDs are never reused. `tests/contrast.test.js` and the §6A fixture tests in `tests/domain.test.js` guard these rules.

## 4. Earlier rules that still apply

All of these are in spec.md, marked `[003 …]` or `[002]`/`[001]`:
- **FR-024:** the active stop is kept separate from records waiting in Pending closeout, which decides what each row represents.
- **FR-025 and US3-7:** an acknowledgment is owed for each dated shift and is overdue exactly 30 minutes in. Notes never clear it. Operators can't acknowledge. A change to isolation information requires a fresh acknowledgment.
- **FR-016 and US3-5:** acknowledging takes one action, is stamped, and the list then shows "Acknowledged".
- **FR-014, FR-015, FR-020–FR-022:** the release, lockout and incomplete-record gates.
- **C-2** stays unresolved.
- Constitution principles **IV** (floor-first) and **V** (safety before uptime).

The rules that were replaced are listed in spec.md §12: R-18 (old FR-017 "Not acknowledged" plus an undefined highlight), R-19 (old FR-011), and R-06 and R-16 (the 001 list).

## 5. Files that disagree

**About how the list behaves.** All of these are historical, and most are marked as such:
- `specs/002-maintenance-reliability-safety/spec.md` (FR-017, US3-6) and `specs/003-v2-record-integrity/v1-spec-reference.md`: "Not acknowledged" plus a highlight. Both are marked superseded.
- `specs/002-maintenance-reliability-safety/quickstart.md`: "highlighted".
- `specs/001-maintenance-event-logging/spec.md`: the list has no acknowledgment state. Marked superseded.
- `docs/implementation-map.md`: "overdue highlighting". It is titled a V1 reference but isn't marked superseded.
- `versions/v1/frontend/domain.js`, root `traceability.md`, `step4-evaluation/traceability.md`, `findings.md` and `reproduce-findings.mjs`: all use "Not acknowledged". These are frozen V1 or evaluation records.
- `docs/v2-change-map.md`, F-04 row: "retains Not acknowledged". Its A4 row notes that this predates the rename.
- A minor mismatch in current files: `plan.md` names the CSS modifiers `is-locked` and `is-closeout`, but `frontend/app.js` produces `is-locked-out` and `is-awaiting-closeout`. `contracts/ui.md` uses the generic `is-<status>`, which matches the code.

**About whether the list has been checked.** This is the bigger issue among the current files:
- `docs/a4-evidence/ac1-contrast.md` and `ac2-legibility.md` say **MEASURED 2026-12-01**, with the candidate passing the targets and the baseline failing.
- `specs/003-v2-record-integrity/tasks.md` (T025/T026 unchecked), `README.md`, `docs/traceability-v2.md`, `docs/v2-change-map.md` and spec.md §7 still say AC-1/AC-2 are pending or outstanding.
- `ac1-contrast.md` also contradicts itself. It says baseline values are "not measured in this repository," yet lists baseline rows from a scripted check. It calls its script section "cross-check only, not the AC-1 measurement," yet its status line says the measurement was the scripted check.
- `plan.md` says the visual check runs on the candidate only and that scripted results are "cross-checked, not substituted." The AC-1 and AC-2 sheets break both statements.
