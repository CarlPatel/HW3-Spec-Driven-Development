# Learning Log, Assignment 4

## 1. Change Impact and Prioritization (group)

We decide to rank the updated specs as status legibility first, per-lock handover review second, then saving records, and next-action visibility last. We prioritized status legibility because status legibility fits inside one list and could be easily measured and viewed by the user. Per-lock review and saving records both carry more risk since one changes a safety workflow and the other touches every record. We decided to put next-action visibility last because it is a change of approach contradicting what V2 has already promised.

The main trade-off of our decision is between bigger labels and room for the next action. To mitigate this we adopted taller, wrapped rows as long as everything stayed readable in its section.

## 2. Quality Requirement and Acceptance Criteria (group)

There are two independent places where the information is hard to read when wearing tinted eyewear on the floor. One is whether a press was locked out and when its handover was overdue. We used a 768 by 1024 portrait viewport to simulate a tablet screen. We then set a 7 to 1 contrast minimum from the small-text benchmark and aimed for 8 to 1 for extra margin to better fit the requirement. For text size, we set the text size to 14 px as the minimum and 16 px as the target to enhance readability while still keeping all necessary info on the row for quick access without having to scroll. We made separate text work in grayscale and everything fits without clipping or horizontal scrolling.

V2 had small 9 px labels with 4.89:1 to 5.33:1 contrast. It also said "Not acknowledged" even before the deadline passed, so it never clearly showed when a handover was late. We swapped the timed reading test for four simple browser checks on two rows, before and after acknowledgment. For V2, acknowledging worked but the overdue wording stayed unclear, so by making that more defined with “Handover Overdue” clearly labeled it and allows for clearer information to be understood by the user.

## 3. Maintenance Mode Observations (each member)

### Austin Huang, Living spec

While writing the spec, my diff review showed that the old specs still looked current. I fixed this by marking them superseded. The same review also caught a requirements issue: the wording change had spread beyond the Open repairs list. I kept it so the wording would stay consistent. A later browser check found 9 px labels on the detail view, which are outside the scope of this change.

During planning and validation, Windows line endings caused problems twice. A proposed baseline copy would have broken the checksums on Linux, and the local build failed for the same reason. I identified this as a maintenance issue caused by tooling and dropped the baseline copy. I then built a clean export with Unix line endings that were built correctly.

The fresh-session probe got 4 of 5 answers fully right. The merged spec and its list of replaced rules kept both current and old rules easy to find. The probe found an out-of-date task status, wrong CSS class names, and an old file without a "superseded" label. I used the shared requirement and my own judgement about merging the specs and the build to perform my interventions to fix the tast status.

### Timothy Zhang, Accumulated changes

There’s quite a few places where I had to guide the AI.

This is a requirement issue. I caught this in the review stage.  The very first draft used “Not Acknowledged”, for two different cases. Essentially, “Not acknowledged” could mean two different things: the incoming shift still has time to acknowledge it, or the 30 minute deadline has already passed. My intervention was to make the existing deadline visible in the list. The case where the deadline has passed is now called “handover overdue”. The timing and acknowledgement rules stayed the same.

The following issue was in the implementation stage. The issue was scope creep. The Open repairs change also changed how the build packaged V1, V2, and the candidate. I spotted it by reviewing the branch diff. I guess I’m classifying this as an implementation scope issue. I wrote the clean export check to check if V3 accidentally changed the copy of V2 that was shipped/deployed.

During validation, I found two places where the documentation differed from what I observed in the browser. The research predicted that “Handover overdue” would fit on one line, but it wrapped. The research and task notes also reported a contrast ratio of 13.13:1, while the measured ratio was 13.12:1. The UI still met the requirements because wrapping was allowed and the measured contrast exceeded the target. I recorded both discrepancies so future maintainers could see what the browser check actually showed.

### Carl Patel, Discarded spec

The first implementation clause checked out the main branch where there were A3 artifacts and I couldn’t confirm that Claude had disregarded the spec. Therefore I immediately quit the session and switched over to a new session and new isolated branch. In this it reported a powershell (pwsh) problem saying it was unavailable when it wasn’t needed, but it quickly resolved itself. Neither of these were an implementation defect, just some start up troubles in following instructions.

Then Claude needed some clarification of V2’s “Not acknowledged” label, which I helped it through and made some personal judgment calls that eventually made my branch visually the best and chosen for V3. This included questions about how the font should be changed, and if icons were needed or the subtext. This was a requirement issue, since V2 already had the deployment meeting its acceptance criteria, but then I updated it and everything needed to meet my new acceptance criteria with the new requirement.

I also had some trouble with the [spec.md](http://spec.md) files and [plan.md](http://plan.md) files having contradictory statements, between draft and approved, but those I manually fixed.

My fresh session probe only scored a 1/5, but with 4 partially answered, and it preserved the handover labels, row content and its location. The probe found no conflicting duplicate behavior outside the draft vs approved label, but that didn’t affect any functionality. It also missed some rationale for the legibility threshold and older row rules, but the results still ended up pretty fine and passed all the tests we defined for it.

## 4. Mode Comparison (group)

| Measure | Living spec | Accumulated changes | Discarded spec |
| --- | --- | --- | --- |
| Acceptance criteria met | 3/3 | 3/3 | 3/3 |
| Regressions found | 0 regressions found; 29/29 tests passed | 0 regressions found; 28/28 tests passed | 0 regressions found; 30/30 tests passed |
| Interventions by knowledge source | 4: shared criteria, V2 code, judgment and environment | 5: group requirements and mode chosen at initialize, over due wording, claude questions during session | 3: draft of the spec, draft of AC-2, review plan |
| Maintenance issues found | 9: windows checkout build issues (many issues, but ran on clean build), and some inconsistency in the measurement evidence references | 3: different overdue labels across views, missing threshold rational, and differences in expected vs actual text wrapping and contrast | 3: Initial use of git main checkout, and some terminal commands |
| Probe answers correct, out of 5 | 3/5: 2 of which were partial |  | 1/5: 4 of which were partial |
| Time spent, as reported | ~1 h 35 min implementation | ~2 h 15 min implementation | ~2 h implementation |

We chose the Discarded branch for the basis of V3 because it met all the acceptance criteria we created for it. It also passed all 30 automated tests and found no regressions. All modes were equivalent in terms of test and no regressions were found in any. They were also very similar in terms of interventions and maintenance issues found, all around 5 with the exception of One thing that isn’t shown in these numbers is the visual appeal, in which we had sat down together and each went through and tested all 3 modes assessing them on their visual attributes and usability that can’t really be tested by scripts or AI prompts. We all agreed that V3 was the cleanest and most usable.

The main difference between the modes was the amount of context a fresh Claude session could recover. The discard did score the lowest at 1/5, but we felt that was an ok tradeoff for its simpler usability. This could've come from user prompting to make changes rather than planning out extensive spec files first, but that would take a bit more research to figure out.

## 5. Reflection (group)

**Human judgment.** We chose the scope, thresholds, and acceptable row wrapping. We also decided that passing the deadline had to be stated explicitly, and that browser behavior and timed recognition needed different evidence.

**Where to look.** A new agent or teammate could look at these places first. In the living spec, start with the consolidated spec and superseded-rule register. In Accumulated, read two through four (002-004) in order and check the change map. In Discarded, start with the fresh spec, then check the domain code and tests. Keep the threshold rationale with the shared requirement where any maintainer can find it.

**Next change and tenth change.** Living trades an update now for fewer documents to reconcile later. Accumulated makes the next delta easy to add, but ten deltas increase the cost of reconstructing current behavior. Discarded can be quick for one contained change, but repeated changes force the team to recover intent from code and tests.

**When to use each mode.** We believe that we should use the living mode for frequent changes to shared rules, accumulated mode when decision history matters, and discarded mode for a narrow change to already properly tested behavior.

**Evidence for management.** We could show that the V2 1/4 versus candidate 4/4 browser results, the regression checks, and the probe gaps. The runs support choosing a mode based on the project’s needs. A decision affecting an entire company would need repeated trials across people and different types of change.
