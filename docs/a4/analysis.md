# Change request analysis (Steps 1 and 2)

**System:** Pressroom maintenance tracker. **Baseline:** Prototype V2, branch `v2`, commit `5d686de45c3263d8f670dc4550014cc834d6393e`. The checked-out frontend, tests, specs, goal model, and V2 matrix match that commit. All 24 existing domain tests passed with `npm test`.

**Sources:** Team C4 change request packet, [V2 traceability matrix](../traceability-v2.md), [merged goal model](../goal-model.md), [002 spec](../../specs/002-maintenance-reliability-safety/spec.md) for retained requirements, [003 spec](../../specs/003-v2-record-integrity/spec.md) for V2 revisions, [interview evidence](../../evidence/interview-evidence.csv), and [V2 domain tests](../../tests/domain.test.js). Ratings use the assignment scales. Side-effect ratings apply to the design choice described in each row.

## Step 1: Analysis of each request

### A4-CR-1 — Find the next action at handover

**From:** Teo Salinas, night-shift technician. He reports scrolling to find what remains to be done and repeating checks the last shift completed.

| Item | Answer |
| --- | --- |
| Quality and softgoal | Handover usability and findability. Extends G1.3.2 (open-repair state and history shown at the press) and supports G1.3 (continue a repair across shifts) and G6 (minimize tablet distraction). |
| Obstacle | The incoming technician cannot reliably see the recorded next action immediately on opening the press. At widths of 760 CSS pixels or less the full machine overview precedes the detail in a single column. The clock and page heading also precede the detail. The open-repair list has a separate copy of the next action. |
| Likelihood | **Medium (provisional)**. The layout provides a concrete narrow-viewport mechanism, and Teo reports scrolling during actual V2 use in C4. T1-L85 and T2-L34 establish at-press handover and immediate visibility as real workflow needs. The reported tablet dimensions, zoom, record, and reachability of the next action were not independently measured. |
| Criticality | **Minor**. A recorded action remains available by scrolling or reading the list. The cost is time and potentially redundant checks. |
| Classification | **Change of approach**. Retained FR-010 already requires a machine summary “above the full timeline” with the latest next action. FR-011 lists the action in open repairs, and SC-005 calls for identifying the next action and last worker within 30 seconds. V2 renders the detail action before handover, isolation, evidence, closeout, and the timeline. The DOM order does not support closeout being inserted above the action card. The request as read asks to make the same information easier to find. If a representative test fails SC-005, record a defect against that existing criterion. If the stakeholder requires zero scrolling under specified display conditions as a new guarantee, record that stricter interpretation as a change of intent. |
| Affected artifacts | REQ-05 / FR-010–011 and SC-005 (also traces to REQ-07); document any revised presentation or validation steps. [app.js](../../frontend/app.js) `render`, `eventView`, and open-repair list; [styles.css](../../frontend/styles.css) responsive layout; preserve `summary()` selection of the latest nonempty action. Retain the REQ-04/05 domain test and add a browser walkthrough on tablet viewports, including active and pending-closeout records, long notes, and a repair with no recorded action. |
| Side effect | A pinned or enlarged action card could push isolation status or acknowledgment controls lower on a compact screen (G2.1 / G6). **Medium / Minor** for the added navigation effort under the same constrained viewport Teo reports, assuming safety details remain reachable and gates stay intact (C4 CR-1 and CR-4). |
| Feasible in the prototype | **Yes.** Demonstrable with the existing mock records and a browser at agreed tablet sizes, followed by a timed handover task. Seeded Molder 8 already has a recorded next action. |
| Assumptions | “Open a press” means the current repair detail and a next action has been entered. Confirm viewport, orientation, zoom, selected record, and whether “spot” means quickly find or see without any scrolling. |

### A4-CR-2 — Keep shift records after reopening the tablet

**From:** Angela Novak, plant manager. She reports refreshes that erased stops, notes, and lockout records and forced a return to paper records.

| Item | Answer |
| --- | --- |
| Quality and softgoal | Durability of maintenance records. Add proposed softgoal **G5.1 — Retain committed press records across tablet reload or reopen** under G5 in the [goal model](../goal-model.md#assignment-4-proposed-softgoals). It supports G1.1 (complete downtime history), G1.3 (handover), and G3/G3.4 (audit-ready, complete records). |
| Obstacle | Refreshing or reopening replaces the in-memory event state with the initial demo records, so work recorded during the shift is lost. |
| Likelihood | **High**. Reload is an ordinary browser operation and deterministically reinitializes state from `createState()`. The app explicitly displays “Records reset when you reload.” C4 reports this occurring during night shifts. A repeatable check is to add a distinctive note or report a stop on an unused press, reload the page, and look up the same record. |
| Criticality | **Major**. Previously captured electronic downtime and isolation history cannot be recovered from V2 after reload. Paper can provide backup information when available, but the electronic audit trail is incomplete. |
| Classification | **Change of intent**. The 003 spec explicitly says the prototype “is client-only, resets on reload.” The request reverses that lifecycle rule and extends the records in REQ-01/04/06 beyond one page session. |
| Affected artifacts | 003 scope and assumptions, new durability requirement, and matrix links to REQ-01/04/06 and dependent REQ-02/03/05/07/08/09. [app.js](../../frontend/app.js) state initialization, successful writes, reset handling, and photo payloads. [domain.js](../../frontend/domain.js) state reconstruction, event IDs, demo clock, timestamps, and relationship fields. Add browser reload/reopen checks for active and closed events, photos if in scope, isolation history and snapshots, and a new event after restoration. Retain the current lifecycle and release-gate domain tests. |
| Side effect | Saving on each change could slow stop or lock recording on a tablet when records contain large photos (G4/G4.3). **Medium / Minor (provisional)** for extra wait if writing synchronously in a photo-heavy session. The app accepts photos up to 5 MiB and T1-L85 describes photo capture in normal work. The frequency of large sessions and resulting delay still need measurement. |
| Feasible in the prototype | **Yes.** Same-browser, same-profile persistence can be demonstrated in the client-only prototype with browser storage and synthetic records. Recovery across tablets or after browser data is cleared needs a different storage scope and cannot be demonstrated by a device-local solution. |
| Assumptions | Reopening means the same tablet, browser profile, and site. “Entered” means successfully committed records, including linked safety and handover evidence, with draft text and photos requiring explicit scope decisions. Accidental refresh differs from deliberate demo reset. Confirm whether shared devices, cross-device recovery, retention, or storage failures are part of the expectation. |

### A4-CR-3 — Review each active lock during handover

**From:** Rob Kessler, EHS coordinator. He reports that technicians accept handover without reviewing the individual locks still applied.

| Item | Answer |
| --- | --- |
| Quality and softgoal | Safety and handover assurance. Refines G2.1/G2.1.1 (control and document hazardous energy), G1.3.5 (incoming-shift responsibility), and G3.4 (complete isolation evidence). The goal concerns the handover record and review flow in the simulator. |
| Obstacle | With complete isolation evidence, an eligible incoming user can acknowledge the whole record with one action without explicitly reviewing any individual active lock. |
| Likelihood | **High**. The UI offers one “Acknowledge handover” button. `acknowledge()` checks eligibility and isolation evidence, then snapshots current locks. The REQ-06/09 domain test confirms a single call accepts a two-lock handover, consistent with Rob's report. Seeded Press 12 needs its missing applicable source addressed to demonstrate acceptance, so use a fully verified two-source fixture. |
| Criticality | **Major**. An incoming technician who skips the review can miss which sources remain recorded as isolated. The current handover cannot establish that the technician reviewed each lock, which is the safeguard Rob seeks. |
| Classification | **Change of intent**. Retained FR-016 describes acknowledgment “with one action,” and SC-005 includes one-tap acknowledgment. FR-025 in 003 requires explicit acknowledgment of the dated shift and reacknowledgment on critical changes. FR-022 permits handover with verified active locks. None requires the incoming user to review each lock before accepting. CR-3 introduces that condition for locked-out handovers. |
| Affected artifacts | REQ-07 / FR-016–017, FR-025, and SC-005; preserve REQ-06/09 and FR-021–023 evidence and release rules. [app.js](../../frontend/app.js) handover and energy views; [domain.js](../../frontend/domain.js) `acknowledge`, `activeLocks`, `handover`, and isolation fingerprint. Update tests for locked and unlocked handovers, omitted review of one active lock, removed historical locks, and a changed snapshot between review and acceptance. Retain role and release-gate tests. |
| Side effect | Requiring a separate interaction for each active lock increases tablet work during shift change (G4/G6). **High / Minor** when implemented as per-lock confirmation because any eligible multi-lock handover needs more interactions, while the technician can still complete it. C4 CR-3 and the existing two-lock fixture establish the relevant flow. |
| Feasible in the prototype | **Yes.** The prototype can show active locks, require recorded review, and bind it to a dated handover and current isolation snapshot. Physical verification and whether a person actually inspected a lock are outside what the simulator can demonstrate. |
| Assumptions | “Go over” means confirming each currently applied lock shown in the app. It does not grant release authority or replace zero-energy verification. Confirm whether supervisors follow the same flow, what evidence each lock review needs, and whether unlocked handovers retain the one-action flow. |

### A4-CR-4 — Distinguish open, locked-out, and overdue states at night

**From:** Teo Salinas, night-shift technician. He reports squinting or leaning into the screen while wearing tinted safety glasses to distinguish open from locked out.

| Item | Answer |
| --- | --- |
| Quality and softgoal | Visual accessibility and status legibility. Add proposed softgoal **G6.1 — Distinguish repair and handover states at a glance under normal night-shift viewing conditions** in the [goal model](../goal-model.md#assignment-4-proposed-softgoals). It supports G6 (minimize distraction), G1.3.2 (show repair state), and G2.1 (communicate isolation). |
| Obstacle | The Open repairs list renders both Open and Locked out with the same warning badge class. Badges use 9px text, and overdue status adds a colored border plus a separate “Not acknowledged” badge. There are text cues, but they require reading small labels under the reported viewing conditions. Overdue acknowledgment and lockout can both apply to one record. |
| Likelihood | **Medium**. The shared style and small text are verified in the source, and C4 describes the specific night-shift eyewear conditions in which Teo has difficulty. Device brightness, tint, lighting, and recognition performance were not reproduced. |
| Criticality | **Minor for the reported readability obstacle**. Teo can distinguish the state by leaning closer, at extra effort. Mistaking isolation status is a more serious downstream consequence, but the packet does not establish that the underlying LOTO gates fail. |
| Classification | **Change of intent**. FR-010 requires status on the machine view, FR-011 lists acknowledgment state, and FR-017 requires overdue highlighting, with overdue logic refined by FR-025. V2 supplies those labels and highlights. Running the same workflow with a defined requirement for reliable at-a-glance discrimination through tinted glasses adds a quality obligation beyond those display rules. |
| Affected artifacts | REQ-05 / FR-010–011 and REQ-07 / FR-017/025, plus a new accessibility or legibility requirement and its checks. [app.js](../../frontend/app.js) `status`, `badge`, and list rendering; [styles.css](../../frontend/styles.css) badge text, styles, and overdue indicator. Include mixed states and overlapping locked-out/overdue status in browser tests, and preserve the existing dated-shift and overdue domain checks. |
| Side effect | Bigger or more detailed badges may reduce the space for next-action text or fit fewer repairs on a tablet (G1.3.2/G6). **Medium / Minor** on smaller tablet layouts if rows grow or wrap. The narrow layout and Teo's existing scrolling complaint support the condition. Navigation remains possible. |
| Feasible in the prototype | **Partly.** The prototype can demonstrate distinct text, shapes or icons, and measured visual contrast, with a representative tablet walkthrough to assess night-shift recognition. A CSS inspection alone does not establish readability through specific safety eyewear. |
| Assumptions | Scope is the Open repairs list. “Overdue” means handover acknowledgment past the existing deadline, a dimension independent of whether a press is open or locked out. Confirm representative eyewear, lighting, screen brightness, distance, and which combinations users must recognize. |

### Goal model additions


The original A3 goal IDs and history are preserved in the model. Its Assignment 4 section records the two proposed softgoals above for team review.

## Step 1: Comparison of requests

| Pair | Relationship | Reason |
| --- | --- | --- |
| A4-CR-1 and A4-CR-2 | Independent | A visible next-action summary can be demonstrated with seeded records, and durability can be checked after reload without moving it. Retention still helps the action remain available across a refresh. |
| A4-CR-1 and A4-CR-3 | Conflict | Placing a full per-lock review in the first screen can compete with the quick next-action summary and add scroll. This is a layout and task-effort conflict, not a conflict between the information the two workflows need. |
| A4-CR-1 and A4-CR-4 | Reinforce | Both make incoming-shift information easier to scan: A4-CR-4 helps pick the right press, and A4-CR-1 makes the next action easy to locate once it is open. Larger labels may still compete for space on a compact layout. |
| A4-CR-2 and A4-CR-3 | Reinforce | Durable isolation records retain the locks the incoming user must review after a refresh, and review creates stronger handover evidence worth retaining. The review flow can be demonstrated within a single session. |
| A4-CR-2 and A4-CR-4 | Independent | Restoring a saved record and distinguishing its displayed status require separate behaviors and can each be evaluated without the other change. |
| A4-CR-3 and A4-CR-4 | Reinforce | Distinguishable lockout and overdue states help the incoming technician identify the press that needs review, and per-lock review then records what was accepted. |

## Step 2: Ranking and selection

This is a proposed team decision. The ranking considers likelihood and criticality, implementation and verification effort, and how clearly the change can be demonstrated in V2 and V3.

| Rank | Request | Reason for the rank |
| --- | --- | --- |
| 1 | A4-CR-4 — Night-shift status legibility | Medium likelihood and Minor observed criticality. The change can be scoped to the Open repairs list. The same fixtures can show the difference in a side-by-side comparison, including a repair that is both locked out and overdue. The main trade-off is fitting clearer labels and cues into compact rows. |
| 2 | A4-CR-3 — Per-lock handover review | High likelihood and Major criticality. The change gives a clear workflow demo, but review needs to stay tied to the current isolation snapshot and respect role and reacknowledgment rules. It also adds interactions on every multi-lock handover. |
| 3 | A4-CR-2 — Record persistence | High likelihood and Major criticality. Reload makes the failure easy to demonstrate, but durable records span photos, event history, isolation evidence, acknowledgments, and reset behavior. That broader scope creates more regression risk and makes the visible difference mostly apparent after a reload. |
| 4 | A4-CR-1 — Next-action visibility | Medium provisional likelihood and Minor criticality. A layout adjustment could be small and visible. The current analysis classifies the request as a change of approach because the spec already promises a next-action summary and a timed handover outcome. It is therefore ineligible for Step 2 under that reading. |

**Selected request:** A4-CR-4. The current spec requires status labels and overdue highlighting. The new intent is for technicians to reliably distinguish repair status and overdue acknowledgment at a glance under representative night-shift tablet conditions. Keeping the two states independently recognizable gives the team a visible comparison and a user outcome it can measure.

**Why the team chose the selected request over each of the other requests:**

- **Over A4-CR-1.** Both can improve the interface within a small scope. A4-CR-4 adds a quality obligation beyond the existing display requirements and qualifies as a change of intent.
- **Over A4-CR-2.** A4-CR-4 offers a visible change during ordinary use and can be demonstrated with existing records. A4-CR-2 requires verifying that the full record remains consistent after restoration, including related evidence.
- **Over A4-CR-3.** A4-CR-3 offers a meaningful workflow change and higher criticality. A4-CR-4 can deliver a clear before-and-after comparison with fewer changes to domain behavior and fewer safety-related regressions to check.

**Conflicts between requests, and which request takes priority:** A4-CR-1 and A4-CR-3 can compete for space on the initial detail screen if per-lock review is displayed there. If both proceed later, prioritize required lock review before acknowledgment while keeping the next action easy to find. For the selected work, A4-CR-4 takes sprint priority. In the list, clearer status indicators can compete with the space available for next-action text. Preserve readable next-action text and access to the existing details while improving status recognition. The proposed priorities and both goals remain recorded in the goal model.

**Team agreement.** No disagreement remained. The team agreed to implement A4-CR-4 and later unanimously selected the Discarded branch for Prototype V3.
