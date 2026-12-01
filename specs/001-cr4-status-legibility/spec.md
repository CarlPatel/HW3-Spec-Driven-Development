# Feature Specification: CR-4 Night-Shift Status Legibility on Open Repairs

**Feature Branch**: `a4-discarded-carlpatel` (no new branch; spec directory is independent)

**Created**: 2026-11-29

**Status**: Draft

**Acceptance revision**: On December 1, the shared AC-3 changed from a timed tablet walkthrough to a browser check of the overdue label before and after acknowledging Molder 8. The historical implementation and fresh-session probe predate this revision.

**Input**: User description: "A4-CR-4 — Teo Salinas, night-shift technician: On nights, with my tinted safety glasses on, the status badges and the overdue highlight on the open repairs list blur together. I have to lean right into the tablet to tell a locked-out press from one that's just open. Reason: a technician who misreads a press's status at a glance can walk to the wrong machine first or misjudge whether a press is under lockout."

## Context: Current Behaviour (V2 baseline)

These facts come from the current code. They explain why the change is needed and give the baseline for comparison.

- Each **Open repairs** row shows a repair-status badge (`Open`, `Locked out`, or `Awaiting closeout`) and a separate handover badge (`Current shift`, `Awaiting acknowledgment`, `Reacknowledgment required`, `Not acknowledged`, or `Acknowledged`).
- `Open` and `Locked out` currently have **identical** styling: the same amber tint and the same 9 CSS px text. Only the word tells them apart.
- V2 already shows an overdue handover as text: the handover badge reads `Not acknowledged` in a rust tint, at 9 CSS px. The row also gets a 4 px orange left border as an extra visual cue. The text says the handover is unacknowledged but never says it is *overdue*, so the technician has to infer the overdue state from that wording together with the tint and border.
- Measured baseline contrast for the badge text: Open/Locked out **4.89:1**; overdue handover badge **5.33:1**. All badge text is **9 CSS px**. All of these fall short of AC-1 (≥7:1) and AC-2 (≥14 px).
- At a 768 × 1024 viewport the machine list sits in a sidebar about 260 CSS px wide.
- Fixture: at the default demo time (06:10, Day shift) Molder 8 is `Open` and Press 12 is `Locked out`, and both show `Awaiting acknowledgment`. After +15 min twice (06:40), both become overdue (`Not acknowledged`) and their repair statuses do not change.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Tell a locked-out press from an open one at a glance (Priority: P1)

An incoming night-shift technician wearing tinted safety glasses looks at **Open repairs** on the shared tablet from normal standing distance. They can tell which presses are under lockout and which are only open, without leaning in, zooming, opening the repair, or depending on colour.

**Why this priority**: Misjudging lockout is the safety-relevant failure named in the change request. It also determines which machine the technician walks to first.

**Independent Test**: Load the fixture at 06:10. Without colour (grayscale/achromatopsia emulation), confirm that Press 12 reads `Locked out`, Molder 8 reads `Open`, and the two status labels look different in more than hue. Measure label size and contrast.

**Acceptance Scenarios**:

1. **Given** the fixture at 06:10 on Open repairs, **When** the technician views the list, **Then** Press 12's row shows a text label "Locked out" and Molder 8's row shows a text label "Open", each at least 14 CSS px (target 16) with text contrast of at least 7:1 (target 8:1).
2. **Given** the same view under grayscale emulation, **When** the technician compares the two rows, **Then** "Locked out" and "Open" can each be read and told apart by their label text. An extra icon or badge styling difference is optional.
3. **Given** any row on Open repairs, **When** the technician selects it, **Then** that repair opens exactly as before.

---

### User Story 2 - See an overdue handover as its own explicit state (Priority: P1)

At a shift handover, the technician can see which repairs have an overdue handover. This cue is separate from the repair status, so a locked-out press with an overdue handover shows both facts on the same row.

**Why this priority**: The overdue highlight is the other half of the "blur together" complaint. The AC-3 browser check uses Press 12 to confirm that acknowledging another repair leaves this overdue state visible.

**Independent Test**: Advance the fixture to 06:40. Confirm that both rows show a separate, readable text cue saying the handover is overdue, next to an unchanged repair-status label. Repeat under grayscale.

**Acceptance Scenarios**:

1. **Given** the fixture at 06:40, **When** the technician views Open repairs, **Then** Press 12's row shows both "Locked out" and a separate text label stating the handover is overdue (e.g. "Handover overdue"), and Molder 8's row shows both "Open" and the same overdue label.
2. **Given** the fixture at 06:10, **When** the technician views Open repairs, **Then** no row shows the overdue label, and each row still shows its current handover state as readable text.
3. **Given** the fixture at 06:40 under grayscale emulation, **When** the technician views the list, **Then** the overdue state can be identified from text alone, and it does not depend on the coloured row border or any other hue-only cue.
4. **Given** an overdue row, **When** a technician acknowledges the handover through the existing repair view, **Then** the overdue label disappears from that row and the acknowledged state is shown, following the unchanged handover rules.

---

### User Story 3 - Keep everything else on the list usable (Priority: P2)

The larger, higher-contrast labels must not push out or clip the information technicians already rely on, especially on the narrow tablet sidebar.

**Why this priority**: The CR boundary requires preserving the next action, row navigation, and other list information. A legibility fix that hides the next action or forces horizontal scrolling would be a regression.

**Independent Test**: At 768 × 1024, 100% zoom, inspect both fixture states. Check for clipping, horizontal scrolling, readable next-action text, and that both seeded rows are inside the starting viewport.

**Acceptance Scenarios**:

1. **Given** the 768 × 1024 viewport at 06:40, **When** the list renders, **Then** every label on the locked-out-and-overdue row is fully visible (wrapping allowed), and neither the page nor the list scrolls horizontally.
2. **Given** either fixture state, **When** the list renders, **Then** each row still shows the machine name, nickname and line, the latest next action, and the last shift/person, and the next-action text remains readable.
3. **Given** a fresh load at 768 × 1024 with Open repairs selected, **When** the page first appears, **Then** both seeded rows (Molder 8 and Press 12), including their status labels, are inside the starting viewport without scrolling.

---

### Edge Cases

- **Locked out + overdue on one row**: Both labels appear together, each readable and distinct. Neither replaces nor hides the other.
- **`Awaiting closeout` repairs** (production resumed, record still open) may also appear on Open repairs. This status is not part of the AC fixture. As a design choice, its label uses the same larger, higher-contrast treatment and stays distinguishable from `Locked out` by its text.
- **`Reacknowledgment required`** (an isolation change after acknowledgment, before the 30-minute deadline) is not overdue. It shows as handover text without the overdue label. Once the deadline passes without re-acknowledgment, the overdue label appears.
- **Acknowledged after the deadline**: The overdue label clears. The label follows the existing domain rule and is not latched.
- **Current-shift repair** (stopped during this shift): It has no inherited handover obligation, so the overdue label never appears.
- **Selected row**: The selected row has a different background. Contrast requirements apply against the effective background of every row state (normal, selected, overdue, selected + overdue).
- **Long machine names / nicknames**: Text wraps inside the row. Labels must not overlap or clip.
- **All machines tab**: Not part of the required change. Repair rows there may inherit the improvement if they share rendering with Open repairs. If they do, `Running` rows must stay distinct from repair rows and keep their Report stop action.
- **Narrow layouts (≤760 px)**: These are outside the measured viewport but must not regress into clipping or horizontal scrolling.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Each row on Open repairs MUST show the repair's current status (`Open`, `Locked out`, or `Awaiting closeout`) as a visible text label, using the same status meanings as today.
- **FR-002**: Each row MUST show the handover state as a text label that is separate from the repair-status label.
- **FR-003**: When a repair's handover is overdue (as determined by the existing handover rules), the row MUST show a text cue that explicitly says the handover is overdue. Colour, border, or position alone MUST NOT be the only overdue cue.
- **FR-004**: When the handover is not overdue, the row MUST NOT show the overdue cue.
- **FR-005**: A locked-out repair with an overdue handover MUST show both the `Locked out` label and the overdue cue on the same row at the same time.
- **FR-006**: Under grayscale or achromatopsia emulation, `Open` and `Locked out` MUST be identifiable by their label text alone (AC-2). An extra non-hue cue, such as a symbol, fill vs. outline, or weight, is optional and is not an acceptance requirement.
- **FR-007**: On Open repairs, the `Open` and `Locked out` labels and the overdue-handover cue MUST each render at no less than 14 CSS px, with a target of 16 CSS px, at 100% zoom (AC-2).
- **FR-008**: The text of the `Open` and `Locked out` labels and the overdue-handover cue MUST have a contrast ratio of no less than 7:1, with a target of 8:1, against their effective background. Where the background varies (for example a selected or overdue row), the lowest ratio counts (AC-1).
- **FR-009**: At a 768 × 1024 CSS px viewport and 100% zoom, all labels MUST be fully visible, with wrapping allowed. The list and page MUST NOT scroll horizontally.
- **FR-010**: At a 768 × 1024 viewport on fresh load with Open repairs selected, both seeded repair rows and their labels MUST be within the initial viewport.
- **FR-011**: Each row MUST continue to show the machine name, nickname, line, latest next action, and last shift/person. The next-action text MUST remain readable and MUST NOT shrink below its current size.
- **FR-012**: Selecting a row MUST continue to open that machine's repair. All existing actions (acknowledge, lock/verify/remove, release, close, report stop) MUST stay reachable through the existing interface.
- **FR-013**: The change MUST NOT alter repair-status rules, the 30-minute handover deadline, acknowledgment rules, lockout/isolation safeguards, release or closeout rules, or recorded data. All existing domain tests MUST continue to pass unchanged.
- **FR-014**: The frozen V1 prototype MUST remain byte-for-byte unchanged, to preserve the earlier comparison version. AC-3 compares baseline V2 with the candidate.

### Key Entities

- **Repair (open event)**: A machine's unclosed downtime record. It has a derived repair status (`Open`, `Locked out` when any lock is active, `Awaiting closeout` when the first good part is recorded) and a derived handover state.
- **Handover state**: Derived from the current shift, when the repair stopped, and acknowledgments. Its label is one of the existing labels plus an `overdue` flag, which is set when a prior-shift repair is unacknowledged 30+ minutes into the shift. This feature only changes how the state is presented, not how it is derived.

## Success Criteria *(mandatory)*

### Measurable Outcomes

These restate the change request's acceptance criteria. The design aims for the **Target**, and **Minimum** is the pass threshold.

- **SC-001 (AC-1, Label contrast)**: In both fixture states (06:10 and 06:40), the text-to-background contrast of every `Open`, `Locked out`, and overdue-handover label is ≥ 8:1 (target), and never below 7:1 (minimum). Ratios are recorded unrounded, and the lowest ratio is used wherever the background varies.
- **SC-002 (AC-2, Legible, independent labels)**: Every relevant label is ≥ 16 CSS px (target), and never below 14 CSS px (minimum). Every fixture row passes the grayscale check: text identifies Open/Locked out, and a separate readable overdue cue appears when due. Every row passes the layout check: no clipping, no horizontal scrolling, including the locked-out + overdue row.
- **SC-003 (AC-3, Overdue label updates after acknowledgment)**: In Chromium at 768 × 1024 CSS px and 100% zoom, advance the seeded fixture to 06:40. Before acknowledging, Molder 8 shows `Open` and `Handover overdue`, and Press 12 shows `Locked out` and `Handover overdue`. Open Molder 8 and acknowledge the handover with an eligible incoming-shift account. Molder 8 shows `Open` and the positive `Acknowledged` state with no overdue cue. Press 12 still shows `Locked out` and `Handover overdue`. All four row checks must pass at both target and minimum. Use visible row text, save before and after screenshots and assertions, and preserve FR-009 and FR-011–013.
- **SC-004 (Boundary preservation)**: All existing automated domain tests pass unchanged. A participant can open any repair from its row and find its next action through the existing interface. The frozen V1 checksum check passes.

## Assumptions

- **Scope**: The required change covers the Open repairs list only. The same repair rows may inherit the improvement under All machines if they share rendering, but this is neither required nor measured there. The repair detail page (including its status badge), the Pending closeout card, and machine history are outside the change and stay as they are.
- **Overdue wording**: The overdue cue will read "Handover overdue" or an equally explicit phrase. The existing handover label text (e.g. `Not acknowledged`) may be kept alongside it. Domain-level label strings stay unchanged because tests depend on them.
- **The 768 × 1024 portrait viewport** is the reference layout for AC-1 through AC-3. Wider desktop layouts must not regress but are not separately measured.
- **There is no dark/night theme**. The fix is achieved within the existing light theme. Adding a theme is out of scope.
- **AC-3** uses browser automation to verify the visible state before and after acknowledgment. It does not measure technician recognition speed or simulate the physical viewing conditions.
- **Non-overdue labels (design choice, not an acceptance criterion)**: The non-overdue handover labels (`Current shift`, `Awaiting acknowledgment`, `Acknowledged`, `Reacknowledgment required`) and `Awaiting closeout` will use the same larger, higher-contrast treatment, so the row reads consistently and "not overdue" is easy to confirm. Acceptance is still judged only by AC-1 through AC-3.
- **No branch is created** for this feature, because the user restricted Git use to staging and committing. The spec lives in `specs/001-cr4-status-legibility/`.
