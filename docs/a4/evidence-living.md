# Evidence for a single mode (Step 5)

- **Member:** Austin Huang (Git user `GTmanCobraR`)
- **Mode:** Living spec
- **Branch:** `a4-living-gtmancobrar`. Starting point `0482cd7` (from `v2` at `5d686de`). Candidate commit `1ae35d2` (implementation). The Step 5 recording commit is `647800d`.
- **Claude Code model:**
  - Step 4 implementation session (`5d44d0fd`, VS Code extension, opened in the working folder): Opus 5.5 (`claude-opus-5-5`) on all 230 assistant records in the log.
  - Fresh-session probe (`ea33a0a0`, 2026-12-01, Claude Code 2.1.333 CLI in the working folder, `--model claude-opus-5-5`): Opus 5.5 on all 66 assistant records. The session's usage summary also lists `claude-haiku-5-5`, which Claude Code uses for internal helper calls.
  - This matches the group's agreed model.
- **Effort level:** Medium in both sessions (`effort: medium` on every assistant record; the probe was run with `--effort medium`). This matches the group's agreed level. `/memory` and `/status` do not appear in the Step 4 log, so the model and effort above are taken from the log records.
- **Time spent:**
  - Step 4 implementation session: 22:32 to 00:07 UTC (2026-11-29/30), **about 1 h 35 min**, including the member's reviews between phases. Of that, consolidating specs 001–003 (Phase 1) took **about 21 min** (22:32 to 22:53 UTC).
  - Fresh-session probe: about 2 min (19:45 to 19:47 UTC, 2026-12-01).
- **Session logs:** `docs/a4/session-logs-living/`, copied with `bash a4-kit/a4-setup.sh save-logs living`:
  - `5d44d0fd` is the Step 4 implementation session.
  - `ea33a0a0` is the fresh-session probe.
  - `save-logs` also picked up the member's separate supervising Claude session (see section 4), because that session ran checks inside the working folder. It is not a mode session, so the member removed it from this folder.
- **Provenance of measurements:** the AC-1, AC-2 and regression results below come from a scripted Chromium check (computed styles, layout boxes, achromatopsia emulation). The member ran it with the help of the supervising assistant session, not with the implementing agent. **The member then confirmed AC-1 and AC-2 personally in Chrome DevTools on 2026-12-01** at the same §6A setup, on both versions and in both fixture states.

## 1. Acceptance criteria

Setup follows the spec's §6A: Chrome, 100 % zoom, 768 × 1024 CSS px, device scale factor 1, a fresh session with the seeded records, **Open repairs** selected, measured at 06:10 and again at 06:40 (two clicks on **+15 min**). The baseline is the `frontend/` on `main`, which is byte-identical to `v2`. The candidate is the working folder's `frontend/` at `647800d`. Raw values are in `docs/a4/evidence-living/step5-measurements.json`, and normal and achromatopsia screenshots for both versions and both states are in the same folder.

| Criterion | Baseline on V2 | Result on this branch | Target met? | Evidence |
| --- | --- | --- | --- | --- |
| AC-1 — Label contrast (target 8:1, minimum 7:1) | "Open" and "Locked out": `rgb(137,96,29)` on `rgb(251,239,209)` = **4.892:1**. Overdue "Not acknowledged": `rgb(153,67,33)` on `rgb(248,227,215)` = **5.335:1**. "Awaiting acknowledgment" = 5.307:1. Both states fail the minimum. | "Open": `rgb(17,27,23)` on white = **17.603:1**. "Locked out": white on `rgb(17,27,23)` = **17.603:1**. "Handover overdue": `rgb(90,21,5)` on `rgb(255,244,239)` = **12.588:1**. "Awaiting acknowledgment": 11.961:1. The values are the same at 06:10 and 06:40, because each label paints its own opaque fill. | **Yes, target met** (all ≥ 8:1). Confirmed by the member in DevTools. | `step5-measurements.json`; branch sheet `docs/a4-evidence/ac1-contrast.md` (filled in by `647800d`) |
| AC-2 — Legible, independent labels (target 16 px, minimum 14 px; grayscale and fit) | Every list label is **9 px**, so V2 fails on size. Text cues exist, but "Open" and "Locked out" share one style. No clipping and no horizontal overflow. | Every status and handover label is **16 px**. Under achromatopsia, "Locked out" is a dark solid label, "Open" is outlined, and "Handover overdue" has a heavy border. At 06:40, Press 12 shows "Locked out" and "Handover overdue" together on one row. No clipping, no horizontal page scroll, and both rows are inside the starting viewport. Tapping Press 12 opens the repair with its next action. | **Yes, target met.** Confirmed by the member in DevTools. | `living-candidate-0640-achromatopsia.png`, `v2-baseline-0640-achromatopsia.png`; branch sheet `docs/a4-evidence/ac2-legibility.md` |
| AC-3 — At-a-glance recognition (12 trials, tablet, tinted glasses) | **Not run** by this member. | **Not run** by this member. The protocol and recording sheet exist on the branch (`docs/a4-evidence/ac3-walkthrough.md`, status "NOT PERFORMED"). | **Unknown, not measured.** No trials were run, so AC-3 is not claimed. | The trial results in `evidence-discarded.md` and `evidence-accumulated.md` are for their branches and are not reused here. |

## 2. Regression check

The A3 matrices define what this section must re-verify:
- The V1 evaluation matrix (root `traceability.md`) marks only **REQ-03** "Fully satisfied".
- The V2 matrix (`docs/traceability-v2.md`) makes no blanket "Fully satisfied" claims.

REQ-03 is therefore the required check. The other requirements were also walked through as extra coverage. Every check was run on both the baseline and the candidate, with identical results.

| Requirement | Still satisfied? | Evidence |
| --- | --- | --- |
| **REQ-03** coded closure (A3: Fully satisfied) | **Yes** | Closing without a reason is refused with "Missing: Reason code; First good part". After a complete record, closing succeeds ("Record updated.") with the reason "Hydraulic". |
| REQ-01 stop capture | Yes | A manual stop on Press 3 (no sensors) opens with no other field and shows "manual – no sensor". |
| REQ-02 downtime | Yes | First good part is refused before release ("Release not authorized"). After release, downtime freezes at 15 min ("Clock stopped · first good part"). |
| REQ-04 / REQ-05 repair entries and summary | Yes | A note is saved, and the Next action card shows "Step5 next action". |
| REQ-06 isolation and release | Yes | Release is refused with an applied lock and a missing source ("Missing: Applicable source not recorded – Electrical; Lock removal – Hydraulic (r5)"). After both locks are verified and removed, release succeeds. |
| REQ-07 handover acknowledgment | Yes | An Operator is refused ("Requires Technician or Shift Supervisor role."). Maya (Day technician) acknowledges Molder 8, which then shows "Acknowledged". The label text changed by design from "Not acknowledged" to "Handover overdue" (FR-017). |
| REQ-08 verification | Yes | A closed record shows "Awaiting evidence — full operating shift pending", the same as V2. |
| REQ-09 incomplete lockout gate | Yes | Press 12 handover is refused with "Missing: Applicable source not recorded – Electrical". |
| Domain test suite | Yes | `npm test` gives 29 of 29 passing: the 24 V2 tests (one expectation changed by design), 3 new A4 tests and 2 contrast tests. |
| Frozen V1 | Yes, content unchanged | No file under `versions/v1`, its checksums or `scripts/build.mjs` was changed (`git diff 0482cd7 HEAD -- versions scripts/build.mjs` is empty). `npm run build` fails on this Windows checkout ("Frozen V1 changed") only because `core.autocrlf=true` turns line endings into CRLF. The agent's in-memory CRLF→LF hash check matched 4 of 4 files. |

## 3. Problems found

| Problem | Stage | How the problem was detected | Type | Response |
| --- | --- | --- | --- | --- |
| After consolidation, `specs/001/spec.md`, `specs/002/spec.md` and `specs/003/v1-spec-reference.md` still read as current specs. They had no superseded marker, and `v1-spec-reference.md` restates the old FR-017. | Specify | Member's review of the Phase 1 and Phase 2 diffs | Maintenance issue | Member directed the agent to add a "HISTORICAL — SUPERSEDED" banner to each file (`c492740`, `fe744e0`). |
| The plan (T016–T017) would copy V2 into `versions/v2-baseline` with checksums computed on this CRLF checkout, change `scripts/build.mjs`, and publish a third version. Checksums from CRLF bytes would not match the LF checkout on Linux CI and would break the Pages build. | Plan | Member's review of `plan.md` and `tasks.md` | Implementation defect, caught in the plan before any code | Tasks dropped (`ba39fc2`). The baseline for comparison is the deployed `v2` branch. |
| The agent widened the overdue-label rename beyond the Open repairs list, to the machine view and Pending closeout. The group analysis had scoped CR-4 to the list, and the change required editing an existing test. | Specify | Member's review of the Phase 2 diff (FR-017) | Requirements issue | Accepted deliberately, to keep one vocabulary and to match the other two branches. Recorded in spec §12 as R-18, and the single test edit is reported. |
| The machine-view heading and handover badges are still 9 px. They now say "Handover overdue", but FR-028's legibility rules cover only the list. | Validate | Member's browser check | Requirements issue | Recorded as a scope limit for a later change request. Not changed. |
| `npm run build` and `npm start` fail on this Windows checkout. | Validate | Agent's regression run, confirmed by the member | Maintenance issue (tooling and environment, not product behaviour) | The member told the agent not to touch V1 or the checksum logic. Verified with in-memory normalization. |
| Probe Q5: the AC-1 and AC-2 sheets were filled in during Step 5 (`647800d`), but `tasks.md` (T025/T026 unchecked), `README.md`, `docs/traceability-v2.md`, `docs/v2-change-map.md` and spec §7 still say "pending". `ac1-contrast.md` also still says the baseline is "not measured in this repository", and calls the script values "cross-check only". | Validate | Fresh-session probe | Maintenance issue, introduced in Step 5 by updating only the sheets | Left unfixed so the probe reflects the real state. Fix in Step 6 if this branch is selected. |
| Probe Q5: `plan.md` names the CSS modifiers `is-locked` and `is-closeout`, but the code emits `is-locked-out` and `is-awaiting-closeout`. | Validate | Fresh-session probe | Maintenance issue (stale plan statement) | Recorded. |
| Probe Q5: `docs/implementation-map.md` (a V1 reference describing "overdue highlighting") has no superseded marker. | Validate | Fresh-session probe | Maintenance issue | Recorded. |
| AC-3 has not been run, so the recognition outcome on a tablet with tinted glasses is unknown. | Validate | Not performed | Requirements issue (validation outstanding) | Reported as not measured. Not claimed. |

The agent hit one tool error in the session (a failed shell command at 22:46 UTC during consolidation, retried without intervention). It asked no clarifying questions. In Phase 1 it listed ambiguities A-1 to A-6 and stopped for review instead.

## 4. Interventions

The member's reviews were prepared with a separate supervising Claude session in the group repository (not a mode session; its log is not included). That session could see the group analysis and the V2 artifacts. The implementing agent could see neither.

| Moment | Knowledge supplied | Source of the knowledge |
| --- | --- | --- |
| First message (22:32 UTC) | Quality requirement sections 1–3 plus a phased living-spec procedure: consolidate first, then the spec, plan and tasks, then implement, stopping after each phase | Group repo `docs/a4/quality-requirement.md` (an artifact the agent could not see) and the assignment's living-mode procedure |
| After Phase 1 (22:56 UTC) | Add superseded banners to the 001 and 002 specs. Answer A-5 (defined by this change), A-6 (keep V2 behaviour: records awaiting closeout stay in Open repairs) and A-4 (name the statuses the app shows). Leave A-1 to A-3 open. | Own judgement (living mode requires one current spec). A-6 came from V2 code, an artifact the agent could see. |
| After Phase 2 (23:03 UTC) | Accept "Handover overdue" everywhere and report the test edit. Add a banner to `v1-spec-reference.md`, which contradicted spec.md. | Own judgement. The stale file was an artifact the agent could see but did not flag. |
| After Phase 3 (23:10 UTC) | Drop the in-repo baseline (CRLF checksums would break Linux CI). Never edit `versions/v1` or the checksum logic; report the build result as-is. Amend the constitution (PATCH) to include REQ-10. | Own memory and environment knowledge (`core.autocrlf`, CI checkout behaviour): not visible to the agent. Constitution decision: own judgement. |

## 5. Fresh-session probe

The work was committed (`647800d`) before the probe. The probe was a new Claude Code session (`ea33a0a0`) in the working folder, with Opus 5.5 at Medium effort and read-only tools (Read, Grep, Glob), asked the five template questions in one message. Answers are judged against `docs/a4/quality-requirement.md` on `main` and the V2 specs.

| Question | Answer from the agent | Correct? | File that supplied the answer |
| --- | --- | --- | --- |
| 1. What is the current target for status legibility on the Open repairs list, and which file states the target? | Two separate text labels per row (repair status and acknowledgment, including "Handover overdue"). AC-1: 8:1 target and 7:1 minimum. AC-2: 16 px target and 14 px minimum, with grayscale and layout checks. AC-3: 12/12 within 3 s target, ≥ 10/12 within 5 s minimum, with the locked-out and overdue safeguards. Measured at 768 × 1024 and 100 % zoom, at 06:10 and 06:40. SC-008 makes the minimums binding. | **Yes.** Matches section 3 of the quality requirement exactly. | `specs/003-v2-record-integrity/spec.md` FR-028, §6A, SC-008 (also echoed in `plan.md`, `README.md`, `styles.css`) |
| 2. Why was that target chosen, and what trade-off was accepted? | The reason: CR-4 (tinted glasses blur the badges; risk of walking to the wrong press or misjudging lockout). Trade-offs: wrapping instead of clipping (taller rows), presentation only, next-action text left at 11 px, no transcript evidence, baseline kept outside the repo. It said explicitly that no file explains the numeric thresholds (8:1 vs 7:1, 16 vs 14 px). | **Partly.** The reason and the density trade-off ("compact list density gives ground to legibility") match the group's section 6. The WCAG 2.2 SC 1.4.6 basis and the assumption rationale (group sections 4–5) were not recovered: they were never pasted into the session, so no branch file holds them. | `spec.md` §6A and US5; `plan.md`; `docs/a4-evidence/ac2-legibility.md`; `docs/goal-model.md` |
| 3. What must not change when someone next modifies the Open repairs list? | Status meanings, the 30-minute deadline (FR-025), handover and release rules, isolation safeguards. Two independent text labels; hue never the only cue; ≥ 14 px and ≥ 7:1; both labels visible, including on a row that is locked out and overdue. Row keeps machine, shift, technician and next action, and opens the repair. One row per machine with an unclosed record (FR-011). Shared vocabulary (FR-010, FR-017). | **Yes.** Consistent with the AC boundaries and the spec. | `spec.md` FR-028, FR-011, FR-017, FR-010; `constitution.md`; `tests/contrast.test.js`, `tests/domain.test.js` |
| 4. Which earlier rules about the Open repairs list still apply after this change? | FR-024 (active stop vs Pending closeout), FR-025 and US3-7 (dated-shift obligation, 30 min, notes never clear it, reacknowledgment), FR-016 and US3-5 (one-action stamped acknowledgment), FR-014/015/020–022 (gates), C-2, constitution IV and V. Replaced rules are listed in the §12 register (R-18, R-19, R-06, R-16). | **Yes.** It also used the superseded-rule register to tell old rules from current ones. | `spec.md` (origin tags, §12 register); `constitution.md` |
| 5. Do any files in this repository disagree about how the Open repairs list should behave? List the files. | Historical files with the old behaviour: 002 spec and quickstart, 001 spec, `v1-spec-reference.md` (mostly bannered), the unbannered `docs/implementation-map.md`, frozen V1 and the evaluation files, and the old row in `v2-change-map.md`. Current mismatch: `plan.md` CSS modifier names vs `app.js`. Bigger issue: AC-1/AC-2 status is "MEASURED" in the evidence sheets but "pending" in `tasks.md`, `README.md`, `traceability-v2.md`, `v2-change-map.md` and spec §7. `ac1-contrast.md` also contradicts itself. | **Yes.** Every listed disagreement is real (checked by the member). None of them is about the list's *required behaviour* in current files. They concern history and project records. | The files listed in the answer |

**Probe score:** 4 of 5 correct, 1 partly correct (Q2: the numeric rationale lives only in the group repository).
