# Evidence for a single mode (Step 5)

- **Member:** Timothy Zhang
- **Mode:** Accumulated changes (flow-forward)
- **Branch:** [`a4-accumulated-timothy`](https://github.com/CarlPatel/HW3-Spec-Driven-Development/tree/a4-accumulated-timothy). Starting point `816cdef` (from `v2` at `5d686de`). Candidate commit `27ef705`.
- **December 2 clean-export check:** Codex ran the shared runner against V2 `5d686de` and candidate `27ef705`, using macOS 26.6.2 (arm64), Node v23.7.0, npm 10.9.2, Playwright Core 1.56.1, and Google Chrome 158.0.8127.107. Browser setup was 768 × 1024 CSS px, scale 1, and 100% zoom. Both exports used `git -c core.autocrlf=false archive`. The revised run matches the [shared comparison](ac3-evidence/accumulated/result.json) ([before](ac3-evidence/accumulated/before.png), [after](ac3-evidence/accumulated/after.png)).
- **Claude Code model:**
  - Step 4 implementation session (`3161b934`): Opus 5.5 (`claude-opus-5-5`), selected with `/model`. Every assistant turn in the log records this model.
  - Fresh-session probe (`a43e5c96`, December 1, 2026): Opus 5.5 (`claude-opus-5-5`), passed as `--model claude-opus-5-5`. All 36 assistant records in the log show this model.
- **Effort level:**
  - Step 4 session: Medium, set with `/effort`. The session log records `effort: medium` on each turn.
  - Probe: Medium (`--effort medium`). The log records `effort: medium`.
  - `/memory` and `/status` do not appear in the Step 4 log. The model and effort above are taken from the log records.
- **Time spent:**
  - Step 4 session: 11:47–14:04 ET on November 30, 2026 (about 2 h 15 min wall clock).
  - Step 5 fresh-session probe: **2 min 9 s of logged wall-clock time** (December 1, 2026, 1:04:22–1:06:31 p.m. ET, first user record through last assistant record in the probe log). _Add time spent on personal DevTools checks, tablet trials, and documentation for the full Step 5 total_.
- **Session logs:** [`docs/a4/session-logs-accumulated/`](session-logs-accumulated/), copied with `bash a4-kit/a4-setup.sh save-logs accumulated` after the probe.
  - `3161b934-…jsonl`: the Step 4 implementation session.
  - `a43e5c96-…jsonl`: the original, pre-revision probe.
  - `95c5f212-…jsonl`: the December 3 post-revision probe.

> **Who ran which check.**
> - Rows marked _supplemental_ were measured on December 1, 2026 by a separate Claude Code desktop session. That session was not the Step 4 agent and had no access to the working folder's Claude session.
> - It used Chromium (the Claude desktop browser pane) at a 768 × 1024 CSS-px viewport and 100% page zoom, with the shared fixture. It served `git archive` exports of `27ef705` (candidate) and `origin/v2` (baseline).
> - The frozen `versions/v2/frontend` on the branch is byte-identical to the `v2` branch's `frontend/`.
> - Codex reran the branch’s headless Chromium measurement script on December 1 using a clean export of `27ef705`. Its measurement JSON matched the committed `docs/cr4-evidence/measurements.json` exactly. All 28 tests also passed on that export. Codex also used Chrome DevTools Protocol achromatopsia emulation in both fixture states. In the candidate captures, both rows were visible and the explicit Open and Locked out labels were readable at both times. At 06:40, a separate Handover overdue label was readable on both rows. Computed layout checks showed no horizontal overflow or label clipping at either time. The rerun is supplemental.
> - Timothy personally checked AC-1 and AC-2 and confirmed that both passed. The numeric measurements below come from the supplemental Chromium run.

## 1. Acceptance criteria

| Criterion | Baseline on V2 | Result on this branch | Target met? | Evidence |
| --- | --- | --- | --- | --- |
| AC-1 — Label contrast (target 8:1, minimum 7:1) | Open and Locked out are `rgb(137,96,29)` on `rgb(251,239,209)` = **4.89:1**. Overdue "Not acknowledged" is `rgb(153,67,33)` on `rgb(248,227,215)` = **5.33:1**. Values are the same at 06:10 and 06:40, and match the Step 3 baseline. | Open is `rgb(20,48,42)` on `rgb(255,255,255)` = **14.13:1**. Locked out is `rgb(255,255,255)` on `rgb(92,26,11)` = **13.06:1**. "Handover overdue" is `rgb(61,36,0)` on `rgb(255,243,214)` = **13.12:1**. Values are the same at both fixture times. All ratios are truncated, not rounded up. | Yes. Timothy personally confirmed that AC-1 passed. The supplemental Chromium run met the target. | Computed `color` and effective `background-color` from `getComputedStyle`, using the WCAG relative-luminance formula. |
| AC-2 — Legible, independent labels (target 16 px, minimum 14 px; grayscale and fit) | All four list labels are **9 px**, so V2 fails on size. Separate text cues exist. No horizontal overflow (`scrollWidth` 768 = `innerWidth` 768). | Status and overdue labels are **16 px**, weight 700. With a `grayscale(1)` filter at 06:40, Press 12 reads "Locked out" plus a separate "Handover overdue", and Molder 8 reads "Open" plus "Handover overdue". No clipping. `scrollWidth` 768 = `innerWidth` 768. The overdue label wraps to two lines, which the criterion allows. Both rows stay inside the first 1024 px viewport (Press 12 at 477–707, Molder 8 at 717–929). | Yes. Timothy personally confirmed that AC-2 passed. The supplemental Chromium run met the target. | Computed `font-size`, bounding boxes and a grayscale zoom capture. The pre-overdue "Awaiting acknowledgment" text is 12 px, but AC-2 covers only the status and overdue labels. |
| AC-3 — Overdue label updates after acknowledgment ([revised criterion](quality-requirement.md#ac-3--overdue-label-updates-after-acknowledgment)) | **1/4**, exit 1. A, B, and D show `Not acknowledged` instead of explicit overdue wording. C shows `Open / Acknowledged`. | **4/4**, exit 0. A: `Open / Handover overdue`. B: `Locked out / Handover overdue`. C: `Open / Acknowledged`. D: `Locked out / Handover overdue`. | All four checks pass on the candidate. | V2 [JSON](ac3-evidence/accumulated/revisions/v2/result.json), [before](ac3-evidence/accumulated/revisions/v2/before.png), [after](ac3-evidence/accumulated/revisions/v2/after.png). Candidate [JSON](ac3-evidence/accumulated/revisions/accumulated/result.json), [before](ac3-evidence/accumulated/revisions/accumulated/before.png), [after](ac3-evidence/accumulated/revisions/accumulated/after.png). [Exit codes](ac3-evidence/accumulated/revisions/exit-codes.txt). |

**Historical timed-trial record, reported by Timothy under the original AC-3.** In the first run, 12 of 12 responses were correct within three seconds without aids, meeting the target. In the second run, 11 of 12 responses were correct within three seconds without aids. The remaining response missed an overdue handover on a locked-out press, so the run failed the minimum. The trial-level records, version breakdown, and viewing conditions were not provided. This record precedes the revised browser criterion.


## 2. Regression check

The [V2 matrix](../traceability-v2.md) does not mark any requirement "fully satisfied" (it says no blanket reassessment is made). The table below re-verifies each requirement's recorded V2 checks instead.

| Requirement | Still satisfied? | Evidence |
| --- | --- | --- |
| REQ-01 — stop capture | Yes (automated) | `npm test`: all 24 V2 tests still pass on the candidate (28/28 with the four new CR-4 tests). `frontend/domain.js` changed only by adding `listRow()`, and no existing function changed. |
| REQ-02 — downtime | Yes (automated) | Same test run. The Downtime panel still shows the running clock in the browser. |
| REQ-03 — coded closure | Yes (automated) | Same test run. |
| REQ-04 — repair capture | Yes (automated) | Same test run. Browser photo display was unverified in V2 and is still unverified. |
| REQ-05 — summary and history | Yes | Tests pass. In the browser, each Open repairs row still shows the next action and shift summary. Tapping Press 12's row opens its repair with "Next action" visible. |
| REQ-06 — isolation and release | Yes | Tests pass. In the browser, an incoming technician acknowledging Press 12 is refused with "Missing: Applicable source not recorded – Electrical", the same message as on V2. |
| REQ-07 — handover | Yes | Same scripted sequence on both versions at 06:40: the outgoing technician's own acknowledgment is not accepted, Maya's acknowledgment of Molder 8 succeeds, and the list then shows "Acknowledged". The machine view still shows "Not acknowledged" when overdue, unchanged from V2. |
| REQ-08 — repair verification | Yes (automated) | Same test run. |
| REQ-09 — complete records | Yes | Tests pass. The isolation gate still blocks acknowledgment (see REQ-06). |

### Clean-export test and packaging verification

| Check | Result | Evidence |
| --- | --- | --- |
| `npm test` | Exit **0**. **28 passed, 0 failed**. | [Test output](evidence-accumulated/clean-export/npm-test.txt) |
| `npm run build` | Exit **0**. `Built comparison site: dist/v1/ and dist/v2/ (frozen, verified) and dist/candidate/ (CR-4).` | [Build output](evidence-accumulated/clean-export/npm-build.txt) |
| Frozen V1 | All four files in the frozen source and packaged V1 matched the V1 SHA-256 manifest. | [SHA-256 comparison](evidence-accumulated/clean-export/packaging.txt) |
| Packaged V2 and candidate | All four files in `dist/v2` matched the clean `v2` branch frontend at `5d686de`. All four files in `dist/candidate` matched the candidate frontend. Three candidate files differ from V2: `app.js`, `domain.js`, and `styles.css`. | [SHA-256 comparison](evidence-accumulated/clean-export/packaging.txt) |

The comparison page displays `Frozen baseline 816cdef · complete isolation evidence · separate stop intervals · explicit handover · recorded operating-shift verification`. `816cdef` is the accumulated setup commit. The V2 branch revision verified byte-for-byte was `5d686de`.

## 3. Problems found

| Problem | Stage | How the problem was detected | Type | Response |
| --- | --- | --- | --- | --- |
| The first draft of FR-029 reused "Not acknowledged" as the overdue label. That text does not say the deadline has passed: in the discarded-mode AC-3 trials, participants who read it did not report "overdue". | Specify | Timothy reviewed the spec before `/speckit-plan`. | Requirements issue | Told the agent to require explicit "Handover overdue" wording. The implemented label reads "Handover overdue". |
| The list now says "Handover overdue", while the machine detail view and pending closeout still say "Not acknowledged" for the same state. The 004 spec scopes this deliberately, but specs 003 and 004 now describe two wordings for one state. | Validate | Browser comparison of the list and detail view. | Maintenance issue | Recorded only. A later change should decide whether the detail view adopts the same wording. |
| The branch also changes `scripts/build.mjs`, `serve.mjs` and `prepare-pages.mjs` to package V1, V2 and the candidate side by side. This affects how V3 would deploy. | Implement | Diff of `816cdef..27ef705`. | Implementation (scope) | The group must check the build before deploying V3, so that the existing V2 deployment stays unchanged. |
| The 004 spec carries the numeric targets but not their rationale (WCAG 2.2 SC 1.4.6 / 1.4.1, tinted-glasses headroom, assumptions). The probe could not say why 7:1/8:1 and 14/16 px were chosen. | Validate (probe Q2) | Fresh-session probe | Maintenance issue | Recorded. A fix would add a short rationale line to 004, which accumulated mode allows. |
| `research.md` R-4 predicts "Handover overdue" fits on one line, but the change map measures it wrapping. `research.md` and `tasks.md` say 13.13:1, but the measurement is 13.12:1. | Validate (probe Q5) | Fresh-session probe; confirmed by the supplemental measurement (wraps, 13.12:1) | Maintenance issue | Recorded only. These are not corrected on the branch. |
| `27ef705` was pushed on November 30 before every member finished Step 5, which the handout forbids. | Validate | Git history and the session log (Timothy ran `git push` himself at 14:02 ET). | Process deviation | Disclosed here. The pushed commit is the same commit evaluated above. |

## 4. Interventions

Reconstructed from the session log (UTC timestamps). _Timothy: add anything from your running notes that the log does not show, such as agent errors you noticed but did not prompt about._

| Moment | Knowledge supplied | Source of the knowledge |
| --- | --- | --- |
| 16:49Z, kickoff | Sections 1–3 of `quality-requirement.md`, plus the accumulated-mode rules (freeze `specs/001–003`, new directory `specs/004-cr4-status-legibility`, state only the delta, stop after each Spec Kit stage, no branch changes). | An artifact the agent could not see (`docs/a4` is removed from the branch) |
| 16:56Z, after `/speckit-specify` | FR-029 must say "Handover overdue" explicitly, not only "Not acknowledged". | An artifact the agent could not see (Carl's AC-3 trial results in `evidence-discarded.md`), plus Timothy's review |
| 17:07Z, after plan | Approved the agent's assumptions: list-only scope, thresholds on the two labels only, no night theme. | Timothy's own judgment |
| 18:51Z, implement | When asked to start the server for a manual check, told the agent to verify the candidate itself. | Timothy's own judgment |
| 19:02–19:03Z | Pushed the branch manually (agent pushes are denied by the settings). Asked the agent to fill in the measurement table and commit. | Timothy's own judgment |

## 5. Fresh-session probe

**How the probe was run.**
- On December 1, 2026, Claude Code CLI 2.1.326 ran from the clean working folder at `27ef705`: `claude -p --model claude-opus-5-5 --effort medium`.
- It was a new session (`a43e5c96`) with no prior context. The five questions went in one at a time, using `--resume` on that same session.
- [quality] = **status legibility (contrast, size, non-colour cues)**. [feature] = **the Open repairs list**.
- The session was started non-interactively, so there are no `/status` or `/effort` screens. The model and effort come from the command-line flags and the log records.
- The full answers are in the probe log. They are summarized below and judged against `docs/a4/quality-requirement.md` and the V2 specs.

| Question | Answer from the agent | Correct? | File that supplied the answer |
| --- | --- | --- | --- |
| 1. What is the current target for status legibility on the Open repairs list, and which file states the target? | Contrast: 8:1 target, 7:1 minimum. Size: 16 px target, 14 px minimum. No clipping or horizontal scroll at 768 × 1024. Status as text that does not rely on colour. A separate "Handover overdue" cue. Cited FR-028 to FR-030 and SC-401/402. Noted that the automated tests check the targets, not the minimums. | Yes | `specs/004-cr4-status-legibility/spec.md` (FR-028–030, SC-401/402). Also `plan.md`, `docs/cr4-change-map.md`, `tests/cr4-legibility.test.js`. |
| 2. Why was that target chosen, and what trade-off was accepted? | Partly correct. It recovered the problem (Teo's tinted glasses, the 9 px / 4.89:1 baseline, the lockout safety risk). It also recovered the trade-offs: taller wrapped rows, no row tint, different wording in different views, no night theme, and SC-403 still open. But it said the repo **does not explain where 7:1/8:1 and 14/16 px come from**. It only noticed that 7:1 matches WCAG AAA, and found no file giving that as the reason. | Partial. The WCAG 2.2 SC 1.4.6 / 1.4.1 rationale and the assumptions table were not recovered. | `spec.md` (problem statement), `research.md` R-1–R-5, `checklists/requirements.md`. The rationale exists only in `docs/a4/quality-requirement.md` §4–5, which is not on the branch. |
| 3. What must not change when someone next modifies the Open repairs list? | NC-1 to NC-4: status meanings, the 30-minute overdue rule and explicit acknowledgment, the FR-011 row fields, tap-to-open, next action on the row, the isolation and release gates, and conflict C-2. Also the CR-4 rules (FR-028–030), SC-404 regression tests and the frozen `versions/` baselines. It also claimed the repo requires the next change to be a "005" delta spec, which it later withdrew. | Yes, apart from the invented "005" rule. It retracted that unprompted in its answer to Q4. | `specs/004-…/spec.md` (NC-1–NC-4), `contracts/ui.md`, specs 002/003 |
| 4. Which earlier rules about the Open repairs list still apply after this change? | Unchanged: FR-010, FR-011, FR-016, FR-025, the FR-020/022 gates and 002 scenario 4. Still in force but presented differently: FR-017's overdue state is now "Handover overdue" on the list. Replaced earlier: 001's FR-011 by 002's, and 002's FR-017 timing by 003's FR-025. | Yes | `specs/002-…/spec.md`, `specs/003-…/spec.md`, `specs/004-…/spec.md` |
| 5. Do any files in this repository disagree about how the Open repairs list should behave? List the files. | (1) `research.md` R-4 predicts "Handover overdue" fits on one line, but `docs/cr4-change-map.md` measures it wrapping. (2) `research.md` and `tasks.md` say 13.13:1, but the change map says 13.12:1. (3) The frozen 002 FR-017 says "Not acknowledged" plus a highlight, and 004 replaces it on the list (intended). (4) Stale highlight wording in `specs/002-…/quickstart.md:14`, `docs/implementation-map.md:15`, `traceability.md:75` and `docs/v2-change-map.md:12`. | Yes. It found the wording split and the stale statements. It did not separately flag that the machine view still says "Not acknowledged" as a conflict, because the 004 scope allows it. | Listed in the answer |

**What the probe shows about this mode.**
- The flow-forward spec kept the current rules, the "must not change" boundary and the history of earlier rules recoverable. A newcomer could follow 002 → 003 → 004.
- It lost the *why* behind the numbers. The WCAG rationale and the assumptions table stayed in `docs/a4`, which the agent never sees, and 004 does not restate them.
- Frozen directories also accumulate stale statements (FR-017, the 002 quickstart) that only a reader who knows to read them in order can reconcile.

### Post-revision fresh-session probe

The December 3 read-only probe inspected tracked files on `a4-accumulated-timothy` at `bb8bc5b15b24809552210fca1b299d386563c230`, after SC-403 was updated for revised AC-3. All five questions were asked in one message. The session ran for 1 min 13 s from the prompt through the final answer. [Raw session log](session-logs-accumulated/95c5f212-0ee0-43ae-a171-97fd25c0c0cb.jsonl).

| Question | Grade | Review |
| --- | --- | --- |
| Q1. What is the current target, and where is it stated? | Partial | Recovered the contrast and text-size thresholds, the layout limits, independent text cues, and all four revised SC-403 row assertions. Omitted SC-402's explicit grayscale or achromatopsia verification. |
| Q2. Why was the target chosen, and what trade-off was accepted? | Partial | Recovered the tinted-glasses problem, the lockout risk, and the decision to allow wrapping. The shared rationale for the exact contrast and size thresholds was missing from the answer. |
| Q3. What must not change? | Correct | Recovered the list content, navigation, independent cues, and the existing acknowledgment, isolation, release, handover, and closeout rules. |
| Q4. Which earlier rules still apply? | Partial | Recovered list fields, the status vocabulary, and the acknowledgment and safety rules. Omitted the row-selection rule of one row per machine with an unclosed record, showing its active stop or otherwise its newest record awaiting closeout. |
| Q5. Where do files disagree? | Correct | Identified the frozen overdue wording, differing V2 baseline references, historical timed-trial text, and discrepancies in wrapping, contrast, and document status. It identified the current overdue wording and browser criterion. |

**Post-revision score under the strict full-credit rubric:** 2 of 5 fully correct, with 3 partial answers. The revised AC-3 browser check in Section 1 passed 4 of 4 assertions on the candidate and 1 of 4 on V2.
