# Evidence for a single mode (Step 5)

- **Member:** Carl Patel
- **Mode:** Discarded spec
- **Branch:** `a4-discarded-carlpatel`, candidate commit `10410c6`
- **Claude Code model:** Opus 5.5
- **Effort level:** Medium
- **Time spent:** 1 hour
- **Session logs:** Export pending. From the group repo, run `bash a4-kit/a4-setup.sh save-logs discarded` after exiting Claude.

## 1. Acceptance criteria

| Criterion | Baseline on V2 | Result on this branch | Target met? | Evidence |
| --- | --- | --- | --- | --- |
| AC-1 — Label contrast | Shared Step 3 baseline from V2 CSS is 4.89:1 for repair status and 5.33:1 for overdue handover. | Personal check pending. | Pending | [Shared procedure and baseline](quality-requirement.md). |
| AC-2 — Legible, independent labels | Shared Step 3 baseline is 9 CSS px. | Personal size, grayscale, and layout checks pending. | Pending | [Shared procedure and baseline](quality-requirement.md). |
| AC-3 — At-a-glance recognition | Personal tablet trials pending. | Personal tablet trials pending. | Pending | [Shared timed walkthrough](quality-requirement.md#ac-3--at-a-glance-recognition-on-a-tablet). |

## 2. Regression check

The [V2 matrix](../traceability-v2.md) records technical checks and remaining validation for REQ-01 through REQ-09. It does not assign a blanket fully satisfied status. Record the individual rerun results below.

| Requirement | Still satisfied? | Evidence |
| --- | --- | --- |
| V2 requirements and scenarios rechecked by Carl | Pending | Add requirement IDs, check procedures, and observed outcomes after the personal rerun. |

## 3. Problems found

| Problem | Stage | How the problem was detected | Type | Response |
| --- | --- | --- | --- | --- |
| Initial implementation used the group checkout on `main`, where A3 artifacts were available. | Implement | Claude reported committing the two frontend files as `b7cfffe` on `main`. The files actually read in that session were not verified. | Maintenance issue | The patch was transferred locally as `7244849`. The discarded-mode rerun started from setup commit `06ef9b9`, removed remaining A3 context in `249f8fc`, and produced a fresh spec, plan, and implementation in `10410c6`. |
| PowerShell was unavailable for the Spec Kit template resolver. | Specify | Claude reported `pwsh not found`. | Maintenance issue | Claude used the checked-in core spec template directly and paused for review. |
| Spec approval state and plan disagree. | Validate | The fresh-session probe found that the spec says Draft and the plan says approved. | Maintenance issue | Recorded as a documentation inconsistency. |
| Plan incorrectly lists the feature pointer as committed. | Validate | The probe found that `.specify/feature.json` is ignored and untracked. | Maintenance issue | Recorded the discrepancy between the plan and the committed checkout. |

## 4. Interventions

| Moment | Knowledge supplied | Source of the knowledge |
| --- | --- | --- |
| Spec review | Clarified that V2 already displayed Not acknowledged, that the required scope was Open repairs, and that the existing shared criteria controlled acceptance. | Claude's draft in the isolated checkout and `docs/a4/quality-requirement.md` in the group checkout. |
| Spec approval | Made a separate icon or styling cue optional. Required both status texts to remain distinguishable in grayscale. | Claude's draft and shared AC-2. |
| Plan approval | Directed Claude to use Molder 8 for the positive acknowledgment check and Press 12 for the combined locked-out and overdue display check. | The seeded fixture and existing acknowledgment behavior. |

## 5. Fresh-session probe

| Question | Answer from the agent | Correct? | File that supplied the answer |
| --- | --- | --- | --- |
| 1. What is the current target for status legibility on the Open repairs list, and which file states the target? | At 768 × 1024 and 100% zoom, target 16 CSS px and 8:1 contrast. Minimum 14 CSS px and 7:1. The tablet target is 12 of 12 correct in 3 seconds. The minimum is 10 of 12 in 5 seconds with zero locked-out rows mistaken for open or overdue states missed on locked-out rows. | Mostly. The thresholds match, but the answer omits grayscale and layout requirements and the condition that qualifying timed trials use no zooming, leaning closer, or opening the repair. | `spec.md` FR-007–008 and SC-001–003. |
| 2. Why was that target chosen, and what trade-off was accepted? | Tinted safety glasses make the old badges hard to distinguish. Larger labels use more vertical space, and the plan avoids adding a third badge. The branch did not recover the rationale for the numeric size and contrast thresholds. | Partial. The usability rationale and density trade-off match the shared document. The 7:1 enhanced contrast benchmark and the team's reasons for the size and contrast choices were not recovered. | `spec.md` CR-4 context and User Story 1. `plan.md` D1–D4. The numeric rationale is in the group repo's `quality-requirement.md`, Section 5. |
| 3. What must not change when someone next modifies the Open repairs list? | Preserve row context, next-action text, navigation, separate labels, layout, handover and release rules, domain tests, and frozen V1. Keep styling scoped to the list. | Yes. These are consistent with the shared boundaries and the candidate's spec. | `spec.md` FR-002–005, FR-009–014, and SC-004. `plan.md` implementation steps. |
| 4. Which earlier rules about the Open repairs list still apply after this change? | Repair status, the 30-minute handover deadline, acknowledgment, isolation, release, and closeout still apply. Earlier project documents were removed. Code and tests retain some original requirement IDs and executable rules. | Mostly. The preserved rules are correct. The answer focuses on domain behavior and does not enumerate all earlier list display obligations, such as showing next action and latest technician. It did recover those display boundaries in answer 3. | `spec.md` FR-013 and state definitions. `README.md`, `frontend/domain.js`, and `tests/domain.test.js`. Earlier list obligations appear in V2's retained FR-011. |
| 5. Do any files in this repository disagree about how the Open repairs list should behave? List the files. | No behavior conflict found. The spec's Draft status conflicts with the plan's approved wording, and the plan describes the ignored feature pointer as committed. The baseline and frozen V1 deliberately describe or show older behavior. | Yes. Both discrepancies are about project records rather than the required list behavior. | `spec.md`, `plan.md`, `.specify/.gitignore`, `verification.md`, and `versions/v1/frontend/`. |

## Supplemental browser verification by Codex

Compared the frontend from the original `v2` ref with candidate `10410c6` at 768 × 1024 in the browser. These are Codex observations. The personal Step 5 results above remain pending.

| Check | Original V2 | Candidate |
| --- | --- | --- |
| AC-1 — Contrast calculated from browser-computed colors | Open and Locked out 4.89:1, overdue handover 5.33:1 | Open 13.52:1, Locked out 11.39:1, overdue handover 11.36:1. All exceed the 8:1 target. |
| AC-2 — Computed font size and layout at 06:10 and 06:40 | 9 CSS px. No horizontal overflow. | 16 CSS px. No horizontal overflow or measured label clipping. Both rows' labels fit in the viewport. At 06:40, Press 12 shows Locked out and Handover overdue together. Grayscale emulation was not run in this check. |
| AC-3 — Timed physical tablet trial | Not run. | Not run. |

On the candidate, clicking Press 12 opened its repair and displayed the next action. Acknowledging Molder 8 as Maya cleared its overdue cue while Press 12 stayed overdue. All 30 tests passed and the build succeeded, including the frozen V1 checksum verification.
