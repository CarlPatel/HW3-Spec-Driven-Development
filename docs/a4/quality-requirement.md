# Quality requirement (Step 3)

## 1. Selected change request

**A4-CR-4 — Teo Salinas, night-shift technician**

> On nights, with my tinted safety glasses on, the status badges and the overdue highlight on the open repairs list blur together. I have to lean right into the tablet to tell a locked-out press from one that's just open.

**Stated reason:** A technician who misreads a press's status at a glance can walk to the wrong machine first or misjudge whether a press is under lockout.

## 2. Requirement

When a technician scans **Open repairs** on the shared tablet under representative night-shift conditions, the list shall communicate each press's current repair status and overdue handover status independently, without requiring the technician to open a repair, move closer to the screen, or rely on hue. A locked-out press with an overdue handover shall communicate both states on the same row. The list shall preserve the existing repair information, navigation, handover rules, and isolation safeguards.

## 3. Acceptance criteria

### Shared test setup

- Load a fresh V2 or candidate session, keep the seeded records, and select **Open repairs**. At the default demo time (06:10), Molder 8 is **Open** and Press 12 is **Locked out**, with neither overdue. Advance 15 minutes twice to 06:40. Both records should now be overdue, with their repair statuses unchanged. Treat this as a repeatable simulator fixture for a shift handover.
- For visual inspection use Chromium, 100% page zoom, and a 768 × 1024 CSS-pixel portrait viewport. Use the same browser, viewport, zoom, and fixture on both versions. Load the page before testing and use the built-in records without network throttling. For AC-3 use the same physical tablet, habitual glasses, brightness, ambient lighting, and viewing distance for both versions.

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

### AC-3 — At-a-glance recognition on a tablet

- **What is measured:** Correct recognition and time to state both the repair and overdue status for one named machine on each trial, with tinted safety glasses and representative night-shift viewing conditions.
- **How the criterion is measured:** Manual timed walkthrough. Prepare six full-size list views per version using the fixture, balancing named presses and including both overdue and non-overdue rows. Include Press 12 in its locked-out and overdue state. Randomize trial order and alternate version order across two participants acting as incoming technicians. For each trial, name the press before revealing the list, start timing on reveal, and stop when the participant has stated both statuses. Record the answer, elapsed time, and whether the participant moves closer, zooms, or opens the repair. Keep both seeded rows in the starting viewport. Record tablet, browser, brightness, lighting, eyewear, and starting viewing distance.
- **Target:** All 12 trials are correct within 3 seconds without moving closer, zooming, or opening the repair.
- **Minimum acceptable:** At least 10 of 12 trials are correct within 5 seconds without those aids, with zero locked-out rows misidentified as open and zero overdue states missed on locked-out rows.
- **Boundary:** Preserve the existing handover and release workflow. A participant can still open the full repair and find the next action through the existing interface.

## 4. Supporting analysis

Teo's task is to pick the correct press and understand its status from the list during handover. The floor decision has two separate inputs. The repair state tells him whether the press is recorded as open or locked out. The handover state tells him whether acknowledgment is overdue. Both can apply simultaneously. V2 uses the same warning styling for Open and Locked out, adds small text labels, and distinguishes overdue using both a border and a separate label. Tint and low light can make color differences harder to use. Increasing label legibility and retaining explicit wording address the visual obstacle, while the timed task checks whether a user can actually distinguish the two states.

AC-1 adopts the 7:1 small-text benchmark from [WCAG 2.2 SC 1.4.6, Contrast (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html). AC-2 applies [WCAG 2.2 SC 1.4.1, Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html). AC-3 measures recognition in the reported conditions, since browser contrast and grayscale checks alone cannot predict performance through specific eyewear. Scope and related obligations trace to G6.1, REQ-05/FR-010–011, and REQ-07/FR-017 and FR-025. See the [change request analysis](analysis.md) and [V2 matrix](../traceability-v2.md).

## 5. Assumptions

| Assumption | Reason | Evidence that would overturn the assumption |
| --- | --- | --- |
| A 768 × 1024 CSS-pixel portrait viewport at 100% zoom is a useful initial tablet proxy. | It provides a fixed, repeatable layout for both versions. The actual tablet configuration was not specified in the packet. | Teo or the team identifies a different device, orientation, or standard zoom. |
| A 7:1 minimum and 8:1 target are appropriate first-pass contrast thresholds. | 7:1 is the enhanced small-text benchmark. The 8:1 target provides headroom given the complaint about viewing conditions. | Representative trials show that these levels are insufficient or that a different threshold is needed to preserve other list information. |
| 14 CSS px minimum and 16 CSS px target balance readability and row density. | Both increase V2's 9px label size while keeping the benchmark practical for the tablet list. These are project thresholds. | The actual tablet or walkthrough shows that labels are still too small or that the thresholds make the row difficult to scan. |
| Two participants and six trials each are enough for a repeatable prototype comparison. | Twelve trials let both participants see both repair statuses and overdue states. Ten timely correct trials allow two ordinary slow or incorrect responses subject to the locked-out safeguards. | More varied responses or shifts indicate the comparison is too sensitive to participant familiarity, trial order, or fixture size. |
| Three seconds is the initial at-a-glance target and five seconds is the minimum acceptable time. | Teo is reading two brief states after being told which press to find. The wider minimum allows time to find its row. | Teo's walkthrough or observations of normal tablet use show that these limits are too strict or too lenient. |

## 6. Trade-off

Compact list density gives ground to status legibility (G6.1). Larger labels or a separate overdue label may wrap and reduce the number of repairs visible at once. Teo's report supports using extra row space because he needs to choose the right press without leaning closer. Preserve the next-action summary and navigation for continuity across shifts (G1.3.2), and verify that the fixture rows remain in the tablet viewport. The team should confirm this trade-off with the representative layout and walkthrough.

## 7. Baseline on Prototype V2

Baseline commit `5d686de45c3263d8f670dc4550014cc834d6393e` on `v2`. Domain fixture check confirmed Press 12 has one active lock and Molder 8 has none, and both show **Not acknowledged** after the overdue threshold. The contrast and text-size measurements below come from the V2 list markup and stylesheet, with contrast calculated using relative luminance.

| Criterion | Result on V2 | Passes? | Evidence |
| --- | --- | --- | --- |
| AC-1 | Open and Locked out use the warning palette at **4.89:1** (`#89601d` on `#fbefd1`). The overdue label uses the danger palette at **5.33:1** (`#994321` on `#f8e3d7`). | No | [List rendering](../../frontend/app.js) and [badge CSS](../../frontend/styles.css). Both ratios fall below 7:1. Repeat the computed-color check in Chromium for the team's record. |
| AC-2 | V2 has separate text cues for visible statuses and overdue acknowledgment. Each measured label uses **9 CSS px**. | No | [Badge CSS](../../frontend/styles.css) and [list markup](../../frontend/app.js). The size check fails on its own. Grayscale and fit still need the tablet-viewport walkthrough. |
| AC-3 | Pending representative tablet and tinted-glasses walkthrough. The packet describes the problem without timings or recognition rates. | Pending | Run AC-3 on V2 with the team, record the 12 results and conditions, and revise the criterion if V2 already passes. |
