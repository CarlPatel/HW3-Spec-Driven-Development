# Learning Log, Assignment 4

## 1. Change Impact and Prioritization (group)

We decide to rank the updated specs as status legibility first, per-lock handover review second, then saving records, and next-action visibility last. We prioritized status legibility because status legibility fits inside one list and could be easily measured and viewed by the user. Per-lock review and saving records both carry more risk since one changes a safety workflow and the other touches every record. We decided to put next-action visibility last because it is a change of approach contradicting what V2 has already promised.

The main trade-off of our decision is between bigger labels and room for the next action. To mitigate this we adopted taller, wrapped rows as long as everything stayed readable in its section.


## 2. Quality Requirement and Acceptance Criteria (group)

There are two independent places where the information is hard to read when wearing tinted eyewear on the floor. One is whether a press was locked out and when its handover was overdue. We used a 768 by 1024 portrait viewport to simulate a tablet screen. We then set a 7 to 1 contrast minimum from the small-text benchmark and aimed for 8 to 1 for extra margin to better fit the requirement. For text size, we set the text size to 14 px as the minimum and 16 px as the target to enhance readability while still keeping all necessary info on the row for quick access without having to scroll. We made separate text work in grayscale and everything fits without clipping or horizontal scrolling.

V2 had small 9 px labels with 4.89:1 to 5.33:1 contrast. It also said "Not acknowledged" even before the deadline passed, so it never clearly showed when a handover was late. We swapped the timed reading test for four simple browser checks on two rows, before and after acknowledgment. For V2, acknowledging worked but the overdue wording stayed unclear, so by making that more defined with “Handover Overdue” clearly labeled it and allows for clearer information to be understood by the user. 


## 3. Maintenance Mode Observations (each member)

Copy this block for each member.

### Member name, mode

Report every significant challenge or error you observed while the agent worked under your mode. No minimum number applies. For each challenge or error, explain:

- What happened, and at which stage (specify, plan, implement, validate).
- How you detected the problem.
- Whether the problem was an implementation defect, a requirements issue or a maintenance issue, and why you think so.
- What you did in response.

A run with few problems, or with none, is a valid finding. In that case, describe the checks you ran to look for problems and explain why you believe the mode handled this change well.

Then summarize your intervention notes and probe results. State what your mode preserved, and what your mode lost, duplicated or left in contradiction.

### Austin Huang, living spec

While writing the spec, my diff review showed that the old specs still looked current. I fixed this by marking them superseded. The same review also caught a requirements issue: the wording change had spread beyond the Open repairs list. I kept it so the wording would stay consistent. A later browser check found 9 px labels on the detail view, which are outside the scope of this change.

During planning and validation, Windows line endings caused problems twice. A proposed baseline copy would have broken the checksums on Linux, and the local build failed for the same reason. I identified this as a maintenance issue caused by tooling and dropped the baseline copy. I then built a clean export with Unix line endings that were built correctly.

The fresh-session probe got 4 of 5 answers fully right. The merged spec and its list of replaced rules kept both current and old rules easy to find. The probe found an out-of-date task status, wrong CSS class names, and an old file without a "superseded" label. I used the shared requirement and my own judgement about merging the specs and the build to perform my interventions to fix the tast status.

### Carl Patel, Discarded spec
The first implementation clause checked out the main branch where there were A3 artifacts and I couldn’t confirm that Claude had disregarded the spec. Therefore I immediately quit the session and switched over to a new session and new isolated branch. In this it reported a powershell (pwsh) problem saying it was unavailable when it wasn’t needed, but it quickly resolved itself. Neither of these were an implementation defect, just some start up troubles in following instructions. 

Then Claude needed some clarification of V2’s “Not acknowledged” label, which I helped it through and made some personal judgment calls that eventually made my branch visually the best and chosen for V3. This included questions about how the font should be changed, and if icons were needed or the subtext. This was a requirement issue, since V2 already had the deployment meeting its acceptance criteria, but then I updated it and everything needed to meet my new acceptance criteria with the new requirement. 

I also had some trouble with the spec.md files and plan.md files having contradictory statements, between draft and approved, but those I manually fixed. 

My fresh session probe only scored a 1/5, but with 4 partially answered, and it preserved the handover labels, row content and its location. The probe found no conflicting duplicate behavior outside the draft vs approved label, but that didn’t affect any functionality. It also missed some rationale for the legibility threshold and older row rules, but the results still ended up pretty fine and passed all the tests we defined for it.


## 4. Mode Comparison (group)

| Measure | Living spec | Accumulated changes | Discarded spec |
| --- | --- | --- | --- |
| Acceptance criteria met | 3/3 | 3/3 | 3/3 |
| Regressions found | 0 regressions found; 29/29 tests passed | 0 regressions found; 28/28 tests passed | 0 regressions found; 30/30 tests passed |
| Interventions by knowledge source | 4: shared criteria, V2 code, judgment and environment | 5: group requirements and mode chosen at initialize, over due wording, claude questions during session | 3: draft of the spec, draft of AC-2, review plan |
| Maintenance issues found | 9: windows checkout build issues (many issues, but ran on clean build), and some inconsistency in the measurement evidence references | 3: different overdue labels across views, missing threshold rational, and differences in expected vs actual text wrapping and contrast | 3: Initial use of git main checkout, and some terminal commands |
| Probe answers correct, out of 5 | 3/5 fully correct, 2 partial | 2/5 fully correct, 3 partial | 1/5 fully correct, 4 partial |
| Time spent, as reported | ~1 h 35 min implementation | ~2 h 15 min implementation | ~2 h implementation |

We chose the Discarded branch for the basis of V3 because it met all the acceptance criteria we created for it. It also passed all 30 automated tests and found no regressions. All modes were equivalent in terms of test and no regressions were found in any. They were also very similar in terms of interventions and maintenance issues found, all around 5 with the exception of One thing that isn’t shown in these numbers is the visual appeal, in which we had sat down together and each went through and tested all 3 modes assessing them on their visual attributes and usability that can’t really be tested by scripts or AI prompts. We all agreed that V3 was the cleanest and most usable.
The main difference between the modes was the amount of context a fresh Claude session could recover. The discard did score the lowest at 1/5, but we felt that was an ok tradeoff for its simpler usability. This could've come from user prompting to make changes rather than planning out extensive spec files first, but that would take a bit more research to figure out.

## 5. Reflection (group)

- Which decisions in this assignment required human judgment rather than the agent's judgment?
- On each branch, where would a new teammate, or a new agent session, find the truth about how the system is supposed to behave?
- What will the next change request cost under each mode? What will the tenth change request cost?
- Under what project conditions would the group choose each mode?
- What evidence from your work would the group show management to argue for or against adopting a single mode across the company?
