# Evidence for a single mode (Step 5)

- **Member:** Carl Patel
- **Mode:** Discarded spec
- **Branch:** `a4-discarded-carlpatel`, implementation commit `10410c6`. Personal AC-3 run used `5df0cae`, which updates specification and verification documentation. The frontend is identical to `10410c6`.
- **Claude Code model:** Opus 5.5 (`claude-opus-5-5`) in every session, the group's agreed model. Every assistant record in each log shows this model.
  - Step 4 implementation session (`88bc801d`, 2026-11-29, 20:22–21:08 UTC): Opus 5.5.
  - Fresh-session probe (`0504cee5`, 2026-11-29, 21:19–22:00 UTC): Opus 5.5.
  - Post-revision fresh-session probe (`89fee335`, 2026-12-03, 18:07–18:08 UTC): Opus 5.5.
- **Effort level:** Medium in all three sessions, the group's agreed level. Every assistant record in each log shows `effort: medium`.
- **Time spent:** 2 hours
- **Session logs:** [Discarded session logs](session-logs-discarded/), including the original probe and the post-revision rerun.

## 1. Acceptance criteria

| Criterion | Baseline on V2 | Result on this branch | Target met? | Evidence |
| --- | --- | --- | --- | --- |
| AC-1 — Label contrast | Shared Step 3 baseline from V2 CSS is 4.89:1 for repair status and 5.33:1 for overdue handover. | Codex measured 13.52:1 (Open), 11.39:1 (Locked out), and 11.36:1 (overdue). | Yes. Carl personally checked the criterion and confirmed it passed. | [Browser verification](#supplemental-browser-verification-by-codex). |
| AC-2 — Legible, independent labels | Shared Step 3 baseline is 9 CSS px. | Codex measured 16 CSS px, with readable grayscale text, no detected clipping or horizontal overflow, and both states visible together on Press 12 at 06:40. | Yes. Carl personally checked the criterion and confirmed it passed. | [Browser verification](#supplemental-browser-verification-by-codex). |
| AC-3 — Overdue label updates after acknowledgment | **1/4**. Only Molder 8 after acknowledgment passed. | **4/4**. All row checks passed. | **Yes.** Carl’s personal rerun confirmed the supplemental result. | [Revised shared procedure](quality-requirement.md#ac-3--overdue-label-updates-after-acknowledgment) and [personal browser run](#carl-patels-personal-ac-3-run). |

### Revised AC-3 browser run

Codex ran the same [Playwright check](check-ac3.mjs) against clean frontend exports of V2 (`5d686de`) and the discarded candidate (`10410c6`) on December 1. Each run used a fresh headless Chromium 158.0.8127.37 page at 768 × 1024 CSS px and 100% zoom. The check advanced the seeded clock to 06:40, read both rows, acknowledged Molder 8 as an eligible incoming technician, and read both rows again.

| Check | V2 | Discarded candidate |
| --- | --- | --- |
| A. Molder 8 before | Open / Not acknowledged — **Fail** | Open / Handover overdue · Not acknowledged — **Pass** |
| B. Press 12 before | Locked out / Not acknowledged — **Fail** | Locked out / Handover overdue · Not acknowledged — **Pass** |
| C. Molder 8 after | Open / Acknowledged — **Pass** | Open / Handover: Acknowledged — **Pass** |
| D. Press 12 after | Locked out / Not acknowledged — **Fail** | Locked out / Handover overdue · Not acknowledged — **Pass** |

- V2 evidence: [before](ac3-evidence/v2/before.png), [after](ac3-evidence/v2/after.png), [assertions](ac3-evidence/v2/result.json).
- Discarded candidate evidence: [before](ac3-evidence/discarded/before.png), [after](ac3-evidence/discarded/after.png), [assertions](ac3-evidence/discarded/result.json).

To repeat, make Playwright available to Node (or set `PLAYWRIGHT_MODULE_PATH` to its absolute module entry point) and install Playwright Chromium (or set `CHROME_PATH` to a local Chrome executable). Run `node docs/a4/check-ac3.mjs <frontend-directory> <output-directory> <commit>` from the group checkout for both V2 and your branch. Use clean exports or clean checkouts of the commits under evaluation. The runner writes two screenshots and a JSON report and exits with code 1 if any row fails. Record the personal run separately.

### Carl Patel’s personal AC-3 run

On December 1, Carl ran the shared browser check on clean exports of V2 (`5d686de`) and his Discarded candidate (`5df0cae`). Both used Chromium 158.0.8127.37 at 768 × 1024 CSS px, 100% zoom, and demo time 06:40.

- **V2 1/4.** Check C passed after Molder 8 was acknowledged. A, B, and D failed because the overdue rows read **Not acknowledged**. [JSON](ac3-evidence/discarded/revision/v2/result.json), [before](ac3-evidence/discarded/revision/v2/before.png), [after](ac3-evidence/discarded/revision/v2/after.png).
- **Discarded 4/4.** Both rows showed **Handover overdue** before acknowledgment. Afterward, Molder 8 showed **Open** and **Handover: Acknowledged**, while Press 12 still showed **Locked out** and **Handover overdue**. [JSON](ac3-evidence/discarded/revision/candidate/result.json), [before](ac3-evidence/discarded/revision/candidate/before.png), [after](ac3-evidence/discarded/revision/candidate/after.png).

### Original AC-3 timed trials

The following results are from the original criterion, before the December 1 revision. They do not count toward the revised browser check.

 [Trial Data.csv](https://chatgpt.com/library?file_id=libfile_d34269d7dd08819193ffb01d8ac9e56c&account_id=personal) contains 12 rows per version, all reporting 3 seconds and no aids. Both versions scored 12/12 on repair status alone and 0/12 on explicitly identifying both required statuses. On each version, seven answers omitted handover status and five said “Not acknowledged” without stating whether it was overdue. Even counting all five as shorthand for overdue, each version would score 5/12, below the 10/12 minimum. The CSV does not document the prescribed tablet, tinted eyewear, lighting, brightness, or viewing distance.

## 2. Regression check

The [V2 matrix](../traceability-v2.md) records technical checks and remaining validation for REQ-01 through REQ-09. It does not assign a blanket fully satisfied status. Carl personally rechecked the V2 requirements and scenarios on the Discarded candidate.

| Requirement | Still satisfied? | Evidence |
| --- | --- | --- |
| V2 requirements and scenarios rechecked by Carl | Pass | Carl reported no regressions across the requirements and scenarios he rechecked. [Supplemental Codex checks](#supplemental-browser-verification-by-codex) cover row navigation, next-action display, handover acknowledgment, and the test suite. |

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

The probe ran against candidate `10410c6` before AC-3 was revised. Its answers refer to the specification at that commit.

| Question | Answer from the agent | Correct? | File that supplied the answer |
| --- | --- | --- | --- |
| 1. What is the current target for status legibility on the Open repairs list, and which file states the target? | At 768 × 1024 and 100% zoom, target 16 CSS px and 8:1 contrast. Minimum 14 CSS px and 7:1. The tablet target is 12 of 12 correct in 3 seconds. The minimum is 10 of 12 in 5 seconds with zero locked-out rows mistaken for open or overdue states missed on locked-out rows. | Mostly. The thresholds match, but the answer omits grayscale and layout requirements and the condition that qualifying timed trials use no zooming, leaning closer, or opening the repair. | `spec.md` FR-007–008 and SC-001–003. |
| 2. Why was that target chosen, and what trade-off was accepted? | Tinted safety glasses make the old badges hard to distinguish. Larger labels use more vertical space, and the plan avoids adding a third badge. The branch did not recover the rationale for the numeric size and contrast thresholds. | Partial. The usability rationale and density trade-off match the shared document. The 7:1 enhanced contrast benchmark and the team's reasons for the size and contrast choices were not recovered. | `spec.md` CR-4 context and User Story 1. `plan.md` D1–D4. The numeric rationale is in the group repo's `quality-requirement.md`, Section 5. |
| 3. What must not change when someone next modifies the Open repairs list? | Preserve row context, next-action text, navigation, separate labels, layout, handover and release rules, domain tests, and frozen V1. Keep styling scoped to the list. | Yes. These are consistent with the shared boundaries and the candidate's spec. | `spec.md` FR-002–005, FR-009–014, and SC-004. `plan.md` implementation steps. |
| 4. Which earlier rules about the Open repairs list still apply after this change? | Repair status, the 30-minute handover deadline, acknowledgment, isolation, release, and closeout still apply. Earlier project documents were removed. Code and tests retain some original requirement IDs and executable rules. | Mostly. The preserved rules are correct. The answer focuses on domain behavior and does not enumerate all earlier list display obligations, such as showing next action and latest technician. It did recover those display boundaries in answer 3. | `spec.md` FR-013 and state definitions. `README.md`, `frontend/domain.js`, and `tests/domain.test.js`. Earlier list obligations appear in V2's retained FR-011. |
| 5. Do any files in this repository disagree about how the Open repairs list should behave? List the files. | No behavior conflict found. The spec's Draft status conflicts with the plan's approved wording, and the plan describes the ignored feature pointer as committed. The baseline and frozen V1 deliberately describe or show older behavior. | Yes. Both discrepancies are about project records rather than the required list behavior. | `spec.md`, `plan.md`, `.specify/.gitignore`, `verification.md`, and `versions/v1/frontend/`. |

### Post-revision fresh-session probe

The read-only rerun inspected a clean checkout of `a4-discarded-carlpatel` at `65d7eb56c0495d963e593378c59a2dc65c15e6cc`. [Raw Claude session log](session-logs-discarded/89fee335-1737-4565-aa6a-256977f47a1b.jsonl).

| Question | Grade | Review |
| --- | --- | --- |
| Q1. What is the current target for status legibility on the Open repairs list, and which file states the target? | Partial | Recovered the size and contrast thresholds, grayscale and layout checks, and the revised browser check. It cited SC-003 but did not state the four expected row outcomes or explicitly say that all four must pass. |
| Q2. Why was that target chosen, and what trade-off was accepted? | Partial | Recovered the tinted-glasses problem and the trade-off between larger labels and row density. The branch did not supply the shared rationale for the enhanced contrast benchmark, contrast headroom, or the exact size thresholds. |
| Q3. What must not change when someone next modifies the Open repairs list? | Correct | Recovered the independent cues, row content, navigation, and the existing domain and safety rules. |
| Q4. Which earlier rules about the Open repairs list still apply after this change? | Partial | Recovered status and handover rules, but missed V2's row-selection rule: one row per machine with an unclosed record, showing its active stop or otherwise its newest record awaiting closeout. The claim that only timed AC-3 was replaced also overlooks the old overdue presentation. |
| Q5. Do any files in this repository disagree about how the Open repairs list should behave? List the files and describe each disagreement. | Partial | Found the stale baseline wording, Draft versus approved, the untracked feature pointer described as committed, and the broad pending heading despite the completed AC-3 run. The two cited candidate commits have identical frontend files, and evidence stored in the group checkout is a provenance limitation. The browser runner matches the full positive acknowledgment label with an optional Handover prefix. It does not use a substring match. Pending closeout is outside the change scope. |

**Post-revision score under the strict full-credit rubric:** 1 of 5 fully correct, with 4 partial answers. The rerun recovered the revised AC-3 from the branch. The personal browser result remains V2 1/4 and Discarded 4/4.

## Supplemental browser verification by Codex

Compared the frontend from the original `v2` ref with candidate `10410c6` at 768 × 1024 in the browser. The measurements below are Codex observations. Carl confirmed that AC-1 and AC-2 passed in his personal checks. His personal AC-3 results appear above.

| Check | Original V2 | Candidate |
| --- | --- | --- |
| AC-1 — Contrast calculated from browser-computed colors | Open and Locked out 4.89:1, overdue handover 5.33:1 | Open 13.52:1, Locked out 11.39:1, overdue handover 11.36:1. All exceed the 8:1 target. |
| AC-2 — Computed font size and layout at 06:10 and 06:40 | 9 CSS px. No horizontal overflow. | 16 CSS px. No horizontal overflow or measured label clipping. Both rows' labels fit in the viewport. At 06:40, Press 12 shows Locked out and Handover overdue together. In a follow-up at the same viewport, Codex visually inspected both times with a CSS grayscale filter applied to temporary copies. The labels remained readable at both times. V2 still showed “Not acknowledged” without explicit overdue wording. The candidate explicitly showed “Handover overdue” at 06:40. The filter served as the grayscale check. |

On the candidate, clicking Press 12 opened its repair and displayed the next action. Acknowledging Molder 8 cleared its overdue cue while Press 12 stayed overdue. All 30 tests passed and the build succeeded, including the frozen V1 checksum verification.
