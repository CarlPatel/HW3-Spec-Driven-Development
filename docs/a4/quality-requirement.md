# Quality requirement (Step 3)

## 1. Selected change request

**A4-CR-4 — Teo Salinas, night-shift technician**

> On nights, with my tinted safety glasses on, the status badges and the overdue highlight on the open repairs list blur together. I have to lean right into the tablet to tell a locked-out press from one that's just open.

**Stated reason:** A technician who misreads a press's status at a glance can walk to the wrong machine first or misjudge whether a press is under lockout.

## 2. Requirement

When a technician scans **Open repairs** on the shared tablet under representative night-shift conditions, the list shall communicate each press's current repair status and overdue handover status independently, without requiring the technician to open a repair, move closer to the screen, or rely on hue. A locked-out press with an overdue handover shall communicate both states on the same row. The list shall preserve the existing repair information, navigation, handover rules, and isolation safeguards.

## 3. Acceptance criteria

**December 1 revision.** The original AC-3 used timed tablet trials. After branch implementation and initial evaluation, AC-3 was revised to use an automated browser check of the overdue label before and after acknowledgment. Record results for this revision separately. The original trial results remain in the mode evidence.

### Shared test setup

- Load a fresh V2 or candidate session, keep the seeded records, and select **Open repairs**. At the default demo time (06:10), Molder 8 is **Open** and Press 12 is **Locked out**, with neither overdue. Advance 15 minutes twice to 06:40. Both records should now be overdue, with their repair statuses unchanged. Treat this as a repeatable simulator fixture for a shift handover.
- For visual inspection use Chromium, 100% page zoom, and a 768 × 1024 CSS-pixel portrait viewport. Use the same browser, viewport, zoom, and fixture on both versions. Load the page before testing and use the built-in records without network throttling.

### AC-1 — Label contrast

- **What is measured:** Text-to-background contrast for Open, Locked out, and the indicator that means handover is overdue, across the two fixture states.
- **How the criterion is measured:** Manual inspection with Chromium DevTools. For each displayed label, record its computed text color and effective background in the fixture, then calculate WCAG relative-luminance contrast. If the background varies, use the lowest ratio under its text. Record each ratio without rounding up to pass.
- **Target:** Every label reaches 8:1.
- **Minimum acceptable:** Every label reaches 7:1.
- **Boundary:** Keep existing status meanings and the overdue deadline. Keep both states legible when they share a row. Preserve readable next-action text and access to repair details.

### AC-2 — Legible, independent labels

- **What is measured:** The technician can read separate repair and overdue handover labels on the Open repairs list. Inspect each relevant row in both fixture states at the shared viewport.
- **How the criterion is measured:** Manual inspection. Inspect the computed font size in DevTools, then enable grayscale or the achromatopsia emulation in Chromium. For each state, verify that text identifies Open or Locked out and that overdue handover has a separate readable text cue when due. Check that the labels fit without clipping or horizontal scrolling, including on the locked-out and overdue row.
- **Target:** Every relevant label is at least 16 CSS px, and all fixture rows pass the grayscale and layout checks.
- **Minimum acceptable:** Every relevant label is at least 14 CSS px, and all fixture rows pass the grayscale and layout checks.
- **Boundary:** Preserve access to the next action and other existing list information. Wrapping is acceptable. Keep both statuses visible together, and preserve the ability to open a repair from its row.

### AC-3 — Overdue label updates after acknowledgment

- **What is measured:** In **Open repairs**, the incoming technician sees the correct repair and handover labels before and after acknowledging Molder 8. Use the two seeded repairs in Chromium at 768 × 1024 CSS px, portrait, 100% zoom, without network throttling.
- **How the criterion is measured:** Automate the following through the prototype UI. Start a fresh run for each version. From 06:10, advance the demo clock twice by 15 minutes. At 06:40, check both rows. Open Molder 8 with an eligible incoming-shift technician account and select **Acknowledge handover**. Check both rows again. Use visible text in each named row, and save screenshots and pass/fail output before and after the action. Each teammate runs the same test personally against V2 and their candidate.
- **Target and minimum acceptable:** All four row checks below pass. An explicit overdue cue may include other wording as long as it contains **Handover overdue**. An **Acknowledged** check must match the positive state, not a substring of **Not acknowledged**.
- **Boundary:** Preserve the existing deadline, acknowledgment and isolation rules, clickable repair rows, readable next-action text, and unclipped labels. Checking the status uses only the list. Opening Molder 8 performs the existing acknowledgment action.

| Check | Point in the scenario | Row | Expected text |
| --- | --- | --- | --- |
| A | Before acknowledgment | Molder 8 | **Open** and **Handover overdue** |
| B | Before acknowledgment | Press 12 | **Locked out** and **Handover overdue** |
| C | After acknowledging Molder 8 | Molder 8 | **Open** and **Acknowledged**, with no overdue cue |
| D | After acknowledging Molder 8 | Press 12 | **Locked out** and **Handover overdue** |

**Supplemental comparison.** The [shared browser runner](check-ac3.mjs) produced V2 **1/4**, Living **4/4**, Accumulated **4/4**, and Discarded **4/4**. The [evidence folder](ac3-evidence/) holds the four assertion reports and screenshots. Each member still records their personal Step 5 run in their mode evidence.

## 4. Supporting analysis

Teo's task is to pick the correct press and understand its status from the list during handover. The floor decision has two separate inputs. The repair state tells him whether the press is recorded as open or locked out. The handover state tells him whether acknowledgment is overdue. Both can apply simultaneously. V2 uses the same warning styling for Open and Locked out, adds small text labels, and distinguishes overdue using both a border and a separate label. Tint and low light can make color differences harder to use. Increasing label legibility and retaining explicit wording address the visual obstacle. The browser check verifies that the explicit cues track the correct repair across an acknowledgment.

AC-1 adopts the 7:1 small-text benchmark from [WCAG 2.2 SC 1.4.6, Contrast (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html). AC-2 applies [WCAG 2.2 SC 1.4.1, Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html). AC-3 verifies the state shown in the browser. Recognition speed and readability through specific eyewear remain unverified by these checks. Scope and related obligations trace to G6.1, REQ-05/FR-010–011, and REQ-07/FR-017 and FR-025. See the [change request analysis](analysis.md) and [V2 matrix](../traceability-v2.md).

## 5. Assumptions

| Assumption | Reason | Evidence that would overturn the assumption |
| --- | --- | --- |
| A 768 × 1024 CSS-pixel portrait viewport at 100% zoom is a useful initial tablet proxy. | It provides a fixed, repeatable layout for both versions. The actual tablet configuration was not specified in the packet. | Teo or the team identifies a different device, orientation, or standard zoom. |
| A 7:1 minimum and 8:1 target are appropriate first-pass contrast thresholds. | 7:1 is the enhanced small-text benchmark. The 8:1 target provides headroom given the complaint about viewing conditions. | Representative trials show that these levels are insufficient or that a different threshold is needed to preserve other list information. |
| 14 CSS px minimum and 16 CSS px target balance readability and row density. | Both increase V2's 9px label size while keeping the benchmark practical for the tablet list. These are project thresholds. | The actual tablet or walkthrough shows that labels are still too small or that the thresholds make the row difficult to scan. |
| All four row checks must pass. | The two rows cover open and locked-out repairs before and after one successful acknowledgment. Any incorrect row can mislead the incoming technician. | A stakeholder scenario needs a different starting state, more repairs, or another handover transition to cover the intended behavior. |

## 6. Trade-off

Compact list density gives ground to status legibility (G6.1). Larger labels or a separate overdue label may wrap and reduce the number of repairs visible at once. Teo's report supports using extra row space because he needs to choose the right press without leaning closer. Preserve the next-action summary and navigation for continuity across shifts (G1.3.2), and verify that the fixture rows remain in the tablet viewport. The team should confirm this trade-off with the shared browser layout. Representative tablet usability remains open.

## 7. Baseline on Prototype V2

Baseline commit `5d686de45c3263d8f670dc4550014cc834d6393e` on `v2`. Domain fixture check confirmed Press 12 has one active lock and Molder 8 has none, and both show **Not acknowledged** after the overdue threshold. The contrast and text-size measurements below come from the V2 list markup and stylesheet, with contrast calculated using relative luminance.

| Criterion | Result on V2 | Passes? | Evidence |
| --- | --- | --- | --- |
| AC-1 | Open and Locked out use the warning palette at **4.89:1** (`#89601d` on `#fbefd1`). The overdue label uses the danger palette at **5.33:1** (`#994321` on `#f8e3d7`). | No | [List rendering](../../frontend/app.js) and [badge CSS](../../frontend/styles.css). Both ratios fall below 7:1. Repeat the computed-color check in Chromium for the team's record. |
| AC-2 | V2 has separate text cues for visible statuses and overdue acknowledgment. Each measured label uses **9 CSS px**. | No | [Badge CSS](../../frontend/styles.css) and [list markup](../../frontend/app.js). The size check fails on its own. Grayscale and fit still need the tablet-viewport walkthrough. |
| AC-3 | **1/4** row checks passed in the supplemental Chromium run. Molder 8 correctly changed to **Acknowledged** after the action. The three overdue checks failed because the row displayed **Not acknowledged**. | **No** | [V2 browser assertions](ac3-evidence/v2/result.json) and [comparison procedure](evidence-discarded.md#revised-ac-3-browser-run). |
