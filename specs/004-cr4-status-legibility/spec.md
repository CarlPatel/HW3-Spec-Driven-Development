# Feature Specification: CR-4 — Status legibility on the Open repairs list

**Feature Branch**: `a4-accumulated-timothy` (current branch; no feature branch created)

**Created**: 2026-11-30

**Status**: Draft

**Input**: Change request A4-CR-4 (Teo Salinas, night-shift technician): "On nights, with my tinted safety glasses on, the status badges and the overdue highlight on the open repairs list blur together. I have to lean right into the tablet to tell a locked-out press from one that's just open."

**Spec maintenance mode**: Accumulated changes (flow-forward). `specs/001-*`, `specs/002-*` and `specs/003-*` are frozen and remain in force. This spec is a **delta**: it states only what changes and what must not change. Existing behavior is cited by ID, not restated.

## Baseline this change builds on

| Earlier item | Source | Role in this change |
|---|---|---|
| REQ-05, FR-010 (status values Open / Locked out / Handled) | 002 | Status vocabulary is reused unchanged; only its presentation in the list changes |
| REQ-05, FR-011 (open-repairs list content) | 002 | All listed fields are kept; FR-028–FR-030 change how two of them are presented |
| REQ-07, FR-017 ("Not acknowledged" + highlight in the list) | 002 | The overdue state is kept. In the Open repairs list, the label is reworded to say that the handover is overdue (FR-029), and the highlight alone no longer carries the overdue state |
| REQ-07, FR-025 (overdue exactly 30 min after shift start; explicit acknowledgment) | 003 | Overdue rule and deadline are unchanged |
| REQ-06/09, FR-012–FR-015, FR-020–FR-022 (isolation, release, handover gates) | 002, 003 | Untouched; must not be weakened |
| Constitution IV (Floor-First Simplicity), V (Safety Before Uptime) | constitution 1.2.0 | Motivation: a misread lockout is a safety risk |

**Traceability (Constitution II)**: REQ-05 (G1.3.2), REQ-07 (G1.3.5), safety context REQ-06 (G2.1). Evidence: A4-CR-4 (Teo, night shift); existing G1.3.2 evidence T1-L85, T4-L109, T7-L24 and Teo's slow-tool warning T1-L81/T1-L83.

## User Scenarios & Testing *(mandatory)*

### Shared fixture (used by every scenario below)

A fresh session with seeded records, **Open repairs** selected. At the default demo time 06:10, Molder 8 is Open and Press 12 is Locked out, and neither is overdue. Advance the demo clock 15 minutes twice to 06:40. Both records are now overdue, and their repair statuses are unchanged. Visual checks use Chromium at 100% zoom with a 768 × 1024 CSS-px portrait viewport.

### User Story 1 — Tell a locked-out press from an open one at a glance (Priority: P1)

A night-shift technician wearing tinted safety glasses looks at the shared tablet and must tell, without leaning in, which press is under lockout and which is just open.

**Why this priority**: Misreading lockout is the safety risk named in the CR (Constitution V). It also decides which machine the technician walks to first.

**Independent Test**: At 06:10 in the fixture, view the list in grayscale emulation and confirm that each row's repair status is identified by readable text alone.

**Acceptance Scenarios**:

1. **Given** the fixture at 06:10, **When** the technician views Open repairs, **Then** Molder 8's row reads "Open" and Press 12's row reads "Locked out". Each label is visually distinct from the other without relying on hue.
2. **Given** the same view under grayscale or achromatopsia emulation, **When** the rows are inspected, **Then** "Open" and "Locked out" are still identifiable from text.

---

### User Story 2 — See overdue handover as its own cue, independent of repair status (Priority: P1)

The incoming technician must see that a handover is overdue as a separate readable cue, including on a locked-out row.

**Why this priority**: The CR reports that the overdue highlight and status badge "blur together". FR-017/FR-025 obligations are only useful if technicians can see them.

**Independent Test**: Advance the fixture to 06:40 and confirm that each row shows both its repair status and a separate overdue text cue.

**Acceptance Scenarios**:

1. **Given** the fixture at 06:40, **When** the list is viewed, **Then** Press 12's row shows "Locked out" and a separate overdue cue reading "Handover overdue" (optionally "Handover overdue · not acknowledged") together on the same row. Molder 8's row shows "Open" and its own "Handover overdue" cue.
2. **Given** the fixture at 06:10, **When** the list is viewed, **Then** no row shows the overdue cue (per FR-025 timing), and the acknowledgment state is still shown per FR-011.
3. **Given** the fixture at 06:40, **When** a current-shift technician acknowledges Press 12 per FR-016/FR-025, **Then** Press 12's overdue cue disappears and "Locked out" remains.

---

### User Story 3 — Existing list functions keep working (Priority: P2)

The legibility change must not remove information or break navigation.

**Why this priority**: This is a regression guard for FR-011 and the 003 gates.

**Independent Test**: Run the fixture at both times. Tap each row, then confirm that the repair opens and that the next action and other FR-011 fields are visible on the list.

**Acceptance Scenarios**:

1. **Given** either fixture state, **When** the technician taps a row, **Then** that machine's repair view opens as before.
2. **Given** either fixture state, **When** the list is viewed, **Then** machine, shift of latest entry, latest technician, next action and acknowledgment state (FR-011) are still present and readable.
3. **Given** the 003 regression scenario (scenario 7) and the 002/003 isolation scenarios, **When** they are re-run, **Then** the results are unchanged.

### Edge Cases

- A locked-out row that is overdue must show both labels. Neither label may replace or hide the other, and wrapping onto another line is acceptable.
- Labels must not clip or cause horizontal scrolling at 768 CSS px, including on the longest row (locked out and overdue).
- Rows in other repair states (for example "Awaiting closeout") use the same legible treatment so that no state becomes the illegible exception. The status values themselves do not change.
- The All machines tab may show the same rows. This change does not require visual changes there, but must not break it.

## Requirements *(mandatory)*

### Functional Requirements

FR numbering continues from 003 (last: FR-027).

- **FR-028 (REQ-05; modifies presentation of FR-010/FR-011)**: In the Open repairs list, each row MUST show its repair status (Open / Locked out / other FR-010 values) as a text label that can be identified without relying on hue. "Locked out" MUST be visually distinguishable from "Open" by more than color, for example by wording plus a non-hue cue such as weight, shape or an icon.
- **FR-029 (REQ-07; modifies presentation of FR-017)**: When FR-025 makes a row's handover overdue, the row MUST show a separate text cue that states explicitly that the handover is overdue, i.e. that the FR-025 deadline has passed. The cue reads "Handover overdue" and MAY be followed by "· not acknowledged". "Not acknowledged" alone MUST NOT be used as the overdue cue, because it does not say that the deadline has passed. The cue MUST be distinct from the repair status label. The row highlight MAY remain, but it MUST NOT be the only overdue signal. Both labels MUST appear together on a locked-out, overdue row.
- **FR-030 (REQ-05/07)**: The repair status label and the overdue cue in the Open repairs list MUST each reach at least a 7:1 text-to-background contrast ratio (target 8:1). They MUST also be rendered at at least 14 CSS px (target 16 CSS px). Labels MUST fit without clipping or horizontal scrolling at a 768 CSS-px-wide viewport. Wrapping is allowed.

### Must not change

- **NC-1**: Status meanings and values (FR-010), the overdue deadline and acknowledgment rules (FR-016, FR-017, FR-025), and the list's information content (FR-011) are unchanged.
- **NC-2**: Selecting a row still opens that machine's repair. The next action remains readable on the list, and the full repair view remains reachable.
- **NC-3**: Isolation, release, handover and closure gates (FR-012–FR-015, FR-020–FR-024) and the release workflow are unchanged. No safety gate is bypassed (Constitution V).
- **NC-4**: Unresolved conflict C-2 and the other preserved conflicts in 003 stay as recorded (Constitution VI).

### Key Entities

No new data. The change only affects how the existing repair status (FR-010) and handover state (FR-017/FR-025) appear in the list.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-401 (AC-1, contrast)**: Measure contrast in both fixture states for every displayed "Open", "Locked out" and overdue label. Use the computed text color against the effective background, apply WCAG relative-luminance contrast, and use the lowest ratio when the background varies. Do not round up. **Target** ≥ 8:1; **minimum** ≥ 7:1.
- **SC-402 (AC-2, size, independence, layout)**: Every relevant label meets the size requirement: **target** ≥ 16 CSS px, **minimum** ≥ 14 CSS px. Under grayscale or achromatopsia emulation, every fixture row identifies Open or Locked out by text and shows a separate overdue text cue when due. No label clips and no horizontal scroll occurs at 768 × 1024.
- **SC-403 (revised AC-3, overdue label updates after acknowledgment)**: In Chromium at 768 × 1024 CSS px and 100% zoom, start with a fresh fixture and advance from 06:10 to 06:40. Before acknowledgment, the Open repairs list shows Molder 8 as **Open / Handover overdue** and Press 12 as **Locked out / Handover overdue**. Use an eligible incoming-shift technician to acknowledge Molder 8. Afterward, Molder 8 shows **Open / Acknowledged** with no overdue cue, and Press 12 still shows **Locked out / Handover overdue**. Target and minimum: all four visible row assertions pass. Save the pass/fail JSON and before/after screenshots.
- **SC-404 (regression)**: All existing automated domain tests pass, and 003 acceptance scenario 7 plus the 002/003 isolation scenarios are unchanged.

[Revised team AC-3](https://github.com/CarlPatel/HW3-Spec-Driven-Development/blob/11f5731def28790e3fd3b9162a006956b9b756b1/docs/a4/quality-requirement.md#ac-3--overdue-label-updates-after-acknowledgment) is verified using the [shared Chromium runner](https://github.com/CarlPatel/HW3-Spec-Driven-Development/blob/11f5731def28790e3fd3b9162a006956b9b756b1/docs/a4/check-ac3.mjs) on clean V2 and candidate exports. The previous timed technique is historical.

## Assumptions

- "Relevant labels" in SC-401/402 means the repair status label and the overdue handover cue on each Open repairs row. Other row text, such as the next action and shift/technician line, must stay readable but is not held to the 7:1 / 14 px thresholds.
- The overdue cue wording in the Open repairs list changes from FR-017's "Not acknowledged" to "Handover overdue" (optionally "· not acknowledged"), per user review on 2026-11-30. The non-overdue acknowledgment states ("Awaiting acknowledgment", "Acknowledged") keep their FR-011 wording. Overdue labels outside this list (machine view, pending closeout) are out of scope.
- The change applies to the Open repairs list, as the CR scopes it. Similar badges elsewhere (machine header, pending closeout, history) are out of scope and may stay as they are.
- A single light theme is kept. No separate night mode or user-controlled theme is added, because the constitution excludes features beyond the selected scope.
- The 768 × 1024 viewport stands in for the shared tablet (Constitution: desktop and tablet-width layouts).
