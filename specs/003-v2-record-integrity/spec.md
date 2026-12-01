# Feature Specification: Downtime, Handover and Lockout Records at the Press (current, consolidated)

**Feature directory**: `specs/003-v2-record-integrity/`

**Status**: Current living specification. This is the single authoritative statement of the rules in force.

**Consolidated**: 2026-11-29 (A4 living-spec maintenance, Phase 1: consolidation only, with no behavior change).

**Revised**: 2026-11-29 for change request **A4-CR-4** (at-a-glance status legibility in Open repairs; §6A, REQ-10, FR-028). Affected rules were rewritten in place, and their previous wording is recorded only in the register in §12.

**Revised**: 2026-12-01 — the group revised AC-3 (§6A) from a timed tablet trial to an automated browser check of the Open repairs labels before and after acknowledgment. SC-005, SC-008 and §7 were updated to match. The previous AC-3 wording is recorded in the §12 register (R-22).

**Lineage**: `001-maintenance-event-logging` (V1 draft, 2026-11-15) → superseded by
`002-maintenance-reliability-safety` (V1, 2026-11-15, baseline `bef8e6c`) → conflicting parts
superseded by `003-v2-record-integrity` (V2, 2026-11-18, findings F-01–F-05). The 001 and 002
files stay unchanged as history. `v1-spec-reference.md` in this directory is a byte-identical
copy of the 002 spec.

**Citation key**: `T#-L#` is a transcript and CSV line (header = line 1), as defined in
`docs/goal-model.md` §1. `M:`, `C:` and `P:` followed by a goal ID refer to a goal in that
teammate's combined model. `F-0x` is a Step 4 finding in `step4-evaluation/findings.md`.

### How to read this document

Each rule carries an origin tag so that its history can be traced:

| Tag | Meaning |
|-----|---------|
| `[001]` | Introduced in 001 and carried unchanged through 002 and 003. |
| `[002]` | Introduced or reworded in 002 and still in force unchanged. |
| `[002→003 F-0x]` | Introduced in 002 and revised by 003. The text shown is the current combined rule. |
| `[003 F-0x]` | Introduced in 003. |
| `[A4-CR-4]` | Introduced or rewritten by change request A4-CR-4. The text shown is the only current statement of that rule. |
| ~~struck text~~ **REMOVED** | Superseded during the 001→002→003 consolidation. Kept visible so the change is not lost (Constitution VI). See §12 for the full register. |

Where 003 extended a 002 FR without restating it, the 002 sentence stays and a
**"V2 revision"** note points to the FR in 003 that now governs. The FR-021–FR-027 texts are
reproduced verbatim from 003 so that their meaning does not drift.

---

## 1. Problem `[002]`

An injection-molding plant runs presses across three shifts (Day 06–14, Swing 14–22, Night 22–06).
Today the downtime, repair and lockout records are split across paper, technician notebooks,
sensor history and verbal handovers (T2-L45, T2-L59, T3-L29). Because of this:

- Events are closed without reason codes (T2-L16, T5-L83).
- The next shift repeats checks that were already done. Molder 8 lost nearly an hour this way
  (T2-L40) and so did Press 12 (T1-L44).
- Lockout records are left incomplete across shift changes (T6-L30, T6-L73).
- Nobody records whether a fix actually held (T1-L90, T9-L20).

Three stakeholders are affected:

- **Teo Salinas** (night-shift technician) needs fast capture at the press with gloves on.
- **Angela Novak** (plant manager) needs complete, auditable downtime data.
- **Rob Kessler** (EHS coordinator) needs every isolation controlled and recorded.

## 2. Stakeholder Goals in Scope (15) `[002]`

Goals use the merged `G#.#` scheme of `docs/goal-model.md`. Parent goals (G1, G2, G3, G4) give
context and are not counted. *(Supersedes the 001 table of 5 goals; see R-01 in §12.)*

| # | Goal | Statement | Owner | Model refs | Evidence | REQ |
|---|------|-----------|-------|-----------|----------|-----|
| 1 | G1.1 | Complete downtime and repair event tied to the machine | Angela | M:G-41 C:G-39 P:G-30 | T2-L80, T2-L63 | REQ-01, REQ-02 |
| 2 | G1.1.1 | Event opens automatically when a sensor detects a stop | Angela | M:G-51 C:G-7 | T2-L63, T2-L80 | REQ-01 |
| 3 | G1.1.2 | Stop reported manually when the press has no sensor | Teo | M:G-105, G-15 | T1-L92, T3-L24 | REQ-01 |
| 4 | G1.1.3 | Downtime measured in minutes from stop to first good part | Angela | M:G-46, G-52, G-53 P:G-33 | T2-L9, T2-L14, T10-L13 | REQ-02 |
| 5 | G1.2 | Event closed only with reason code and times | Angela | M:G-47, G-55 C:G-40, G-82 P:G-31, G-32 | T2-L16, T5-L83, T10-L13 | REQ-03 |
| 6 | G1.2.1 | Reason code picked from a short quick list | Angela, Teo | M:G-54 | T2-L9, T4-L35 | REQ-03 |
| 7 | G1.3.1 | Open-repair state recorded while the repair is open | Teo, Angela | M:G-65 C:G-7..G-12 P:G-9, G-10 | T1-L29, T2-L34, T2-L40 | REQ-04 |
| 8 | G1.3.2 | Open-repair state and history shown at the press | Teo | M:G-10 C:G-3, G-4 P:G-15 | T1-L85, T4-L109, T7-L24 | REQ-05 |
| 9 | G1.3.5 | Incoming shift acknowledges the handover | Rob, Angela | M:G-32 C:G-103 P:G-26, G-53 | T1-L47, T10-L11, T11-L22 | REQ-07 |
| 10 | G1.9 | Fix verified only after the next full shift without a repeat fault; otherwise reopened | Teo | M:G-9, G-19, G-20 C:G-11, G-29 P:G-19 | T1-L34, T1-L90, T9-L22 | REQ-08 |
| 11 | G2.1 | Hazardous energy controlled: lock per energy source, zero energy verified | Rob | M:G-83, G-84, G-85, G-102 C:G-87, G-98 P:G-49 | T3-L14, T3-L50, T6-L64 | REQ-06 |
| 12 | G2.1.1 | Release only after every lock is removed and a shift supervisor authorizes it | Rob, Angela | M:G-82, G-87, G-88 C:G-58 P:G-38, G-50, G-73 | T3-L57, T5-L76, T11-L14, T11-L22 | REQ-06 |
| 13 | G3.4 | Incomplete lockout records cannot be closed or handed over | Rob | M:G-114 C:G-101, G-102 P:G-52 | T6-L96, T6-L98, T6-L111 | REQ-09 |
| 14 | G4.1 | Quick note or photo instead of long typing | Teo | M:G-36 C:G-12, G-13 P:G-11, G-12 | T1-L81, T1-L85, T4-L82 | REQ-04 |
| 15 | G4.3 | Required fields never block opening an event or isolating a machine | Teo, Angela | M:G-37 | T1-L83, T2-L16 | REQ-01, REQ-06 |

### Why these 15 `[002]`

The rating criteria come from the HW3 handout. **Core**: without it the system has no purpose.
**User-facing**: a stakeholder touches it on the floor. **Uncertain**: stakeholders disagree, or
the evidence is incomplete.

| Goal(s) | Core | User-facing | Uncertain | Reason |
|---------|:----:|:-----------:|:---------:|--------|
| G1.1, G1.1.1, G1.1.3 | ✔ | ✔ | | Angela's "one feature first" (T2-L80). Every other goal attaches to this event. |
| G1.1.2 | ✔ | ✔ | ✔ | I-1: Angela assumes sensors exist. Teo has 1990s presses without them (T1-L92). |
| G1.2, G1.2.1 | ✔ | ✔ | ✔ | C-1 and C-4: required code vs. low effort and free notes. |
| G1.3.1, G1.3.2 | ✔ | ✔ | | Named in all three teammate models. Caused the lost hour on Molder 8 and Press 12. |
| G1.3.5 | | ✔ | ✔ | I-3: verbal vs. recorded handover. Rob asks for acknowledgment (T11-L22). |
| G1.9 | | ✔ | ✔ | I-2: "done" means first good part (Angela) or a full shift without a repeat (Teo). |
| G2.1, G2.1.1 | ✔ | ✔ | ✔ | Rob's top priority (T3-L5). C-2: uptime vs. safety hold. |
| G3.4 | ✔ | ✔ | | Rob: incomplete LOTO records must not be handed off or closed (T6-L111). |
| G4.1, G4.3 | | ✔ | ✔ | The quality side of C-1. Without these, Teo goes back to his notebook (T1-L81). |

### V2 refinements and traceability `[003]`

| Finding | Revised requirements | Goal | Interview evidence |
|---|---|---|---|
| F-01 | REQ-06/09, FR-012–014/020; FR-021–022 | G2.1, G2.1.1, G3.4 | T3-L14, T6-L64/L81/L98/L111 |
| F-02 | REQ-02/06, FR-005/015; FR-023 | G1.1.3, G2.1.1 | T2-L9/L14, T11-L14/L22 |
| F-03 | REQ-01/02/08, FR-003/018–019; FR-024 | G1.1, G1.1.1, G1.1.3, G1.9 | T2-L14/L16/L63/L80 |
| F-04 | REQ-07, FR-016–017; FR-025 | G1.3.5 | T1-L47, T10-L11, T11-L22 |
| F-05 | REQ-08, FR-018–019; FR-026–027 | G1.9 | T1-L34/L90, T9-L22 |

The user approved all five findings on 2026-11-18. They are **team-approved prototype
assumptions, not stakeholder-confirmed operating or safety policy** (see §9).

### A4 change requests `[A4-CR-4]`

| Change request | Stakeholder | Revised requirements | Goals | Evidence |
|---|---|---|---|---|
| A4-CR-4 | Teo Salinas (night-shift technician) | New REQ-10 / FR-028; FR-010, FR-011, FR-017; SC-005; new SC-008; US3-4, US3-6; new US5 | G1.3.2, G1.3.5, G2.1 (quality: G4) | Change request A4-CR-4 (§6A). No transcript line was supplied for it. |

---

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 - Record a machine stop as one complete downtime event (Priority: P1) `[002]`

A press stops. An event opens with the stop time, either from the sensor or by someone tapping
"Report stop". The technician works the problem without filling in a form. The operator confirms
the first good part, and downtime appears in minutes. The event closes only with a reason code.
If the press stops again after production has resumed, a new stop interval opens, and the earlier
record waits in Pending closeout without losing its data.

**Why this priority**: Angela named it as the one feature to build first (T2-L80). Every other
story attaches to this event.

**Independent Test**: Simulate a sensor stop on Press 17 and confirm first good part. Try to
close without a reason code (refused), then close with one.

**Acceptance Scenarios**:

1. **(REQ-01)** `[001]` **Given** Press 17 has sensors and is running, **When** a sensor stop is simulated at 02:14, **Then** an open event for Press 17 appears with stop time 02:14, source "sensor", and no required fields.
2. **(REQ-01)** `[002]` **Given** Old Blue has no sensors, **When** a technician taps "Report stop", **Then** an event opens with the current time, source "manual – no sensor", and no sensor-fault or missing-data warning. *(001 used Press 3; see R-05.)*
3. **(REQ-01, FR-024)** `[001]` **Given** Press 17 already has an active stop (no first good part yet), **When** another sensor stop is simulated, **Then** no second event opens and the existing event is shown. *(003 narrowed "open event" to "active stop". See FR-024.)*
4. **(REQ-02)** `[001]` **Given** an event stopped at 02:14 with no lockout, **When** the operator confirms first good part at 03:02, **Then** downtime shows 48 minutes and the clock stops.
5. **(REQ-02)** `[002]` **Given** an event stopped at 02:14 without first good part, **When** the demo clock reads 02:44, **Then** the event shows a running downtime of 30 minutes.
6. **(REQ-02)** `[002]` **Given** an event stopped at 02:14, **When** a first-good-part time of 02:10 is entered, **Then** it is rejected because it is earlier than the stop time.
7. **(REQ-03)** `[001]` **Given** first good part is confirmed and no reason code is set, **When** the technician taps Close, **Then** closing is refused and "Reason code" is listed as missing.
8. **(REQ-03)** `[001]` **Given** no first good part is confirmed, **When** the technician taps Close, **Then** closing is refused and "First good part" is listed as missing.
9. **(REQ-03)** `[001]` **Given** first good part is confirmed, **When** "Hydraulic" is picked from the list and Close is tapped, **Then** the event closes showing stop time, first-good-part time, 48 minutes and "Hydraulic".
10. **(REQ-01/02/08, FR-024)** `[003 F-03]` **Given** a stop at 06:55 and a good part at 07:10 with no reason, **When** a stop occurs at 07:25, **Then** a new running interval is created. The first record keeps its 15 minutes in Pending closeout. Another stop signal is deduplicated into the new interval. Closing the first record leaves the new interval active.

---

### User Story 2 - Lock out, verify and release the machine safely (Priority: P1) `[002→003 F-01/F-02]`

Before opening the press, the technician records a lock on each energy source with one tap each
and confirms zero energy. Once LOTO is used, every energy source of the machine counts as
applicable unless a Shift Supervisor excludes it with a reason. After the repair, each removal is
recorded and a Shift Supervisor authorizes release. Until then the press cannot be confirmed as
producing and the event cannot close. An incomplete lockout record cannot be handed to the next
shift, and it stays incomplete after removal: a missing verification cannot be backfilled.

**Why this priority**: Rob's top priority is zero injuries (T3-L5). "No lock, no work"
(T6-L140). The event in Story 1 cannot finish on a locked-out press. *(001 ranked this story P2;
see R-02.)*

**Independent Test**: On an open event, apply two locks and try first good part (blocked).
Remove the locks, authorize as supervisor, then confirm first good part (allowed).

**Acceptance Scenarios**:

1. **(REQ-06)** `[002]` **Given** an open event on Press 12, **When** Teo taps "Lock applied" for Hydraulic and Electrical and confirms zero energy, **Then** each lock shows "Teo, <time>, zero energy verified" and Press 12 shows "Locked out".
2. **(REQ-06, G4.3)** `[002]` **Given** a press is down, **When** a technician records a lock before any reason code or note exists, **Then** the lock is saved without asking for other fields.
3. **(REQ-06)** `[001]` **Given** locks are applied, **When** the operator tries to confirm first good part, **Then** it is blocked with "Release not authorized".
4. **(REQ-06)** `[001]` **Given** all locks are removed, **When** a Technician taps "Authorize release", **Then** it is refused because only a Shift Supervisor may authorize release.
5. **(REQ-06)** `[001]` **Given** one lock is still applied, **When** the Shift Supervisor tries to authorize release, **Then** it is refused and the remaining lock is listed.
6. **(REQ-06)** `[002]` **Given** all locks are removed (one by a different technician than the applier) and every lock cycle has complete verification evidence (FR-022), **When** the Shift Supervisor authorizes release, **Then** release is recorded with name and time, both lock names are kept, and first good part becomes available.
7. **(REQ-09)** `[001]` **Given** locks are still applied, **When** the technician taps Close, **Then** closing is refused and "Lockout not released" is listed as missing.
8. **(REQ-09)** `[002]` **Given** a lock is applied without zero-energy confirmation, **When** the incoming technician tries to acknowledge the handover, **Then** acknowledgment is refused and "Zero-energy verification – Hydraulic" is listed as missing.
9. **(REQ-09)** `[002]` **Given** both locks are applied with zero energy confirmed, **When** the incoming technician acknowledges the handover, **Then** it is accepted, and the acknowledgment lists each lock that is still applied with its applier.
10. **(REQ-06/09, FR-022)** `[003 F-01]` **Given** an unverified Electrical lock, **When** it is removed, **Then** release and close list its missing verification. The historical omission remains visible and cannot be backfilled.
11. **(REQ-06/09, FR-021)** `[003 F-01]` **Given** only Hydraulic is recorded on a two-source press, **When** release or handover is attempted, **Then** missing Electrical is listed. A supervisor can exclude the never-locked Electrical source with a reason, and a technician cannot. Verified active applicable locks can be handed over.
12. **(REQ-02/06, FR-023)** `[003 F-02]` **Given** removal and release at 14:00, **When** first good part is entered at 12:00, **Then** it is refused, and 14:00 succeeds. The earlier-than-stop and future-time checks remain. A fresh lock invalidates release.

---

### User Story 3 - Hand over an open repair so the next shift does not start from zero (Priority: P2) `[002→003 F-04]`

While a repair is open, the technician adds short entries with a note or photo. The incoming
technician sees the status, tests done and next action first, then explicitly acknowledges the
handover. A note never stands in for that acknowledgment.

**Why this priority**: All three teammate models include it. It prevents the lost hour on
Molder 8 (T2-L40) and Press 12 (T1-L44). It depends on Story 1.

**Independent Test**: As night technician, add an entry with a next action. Switch to day
technician, open the machine, read the summary and acknowledge.

**Acceptance Scenarios**:

1. **(REQ-04)** `[002]` **Given** an open event on Molder 8, **When** Teo adds "Temporary seal installed" as temporary repair and "Pressure test" as next action with a photo, **Then** the entry shows "Teo, <time>, Night", the photo and the next action.
2. **(REQ-04, G4.1)** `[001]` **Given** an open event, **When** a technician saves an entry with only a photo, **Then** it is saved. **When** they save an entry with no text and no photo, **Then** it is not saved.
3. **(REQ-05)** `[001]` **Given** Molder 8 has an open repair logged on Night shift, **When** the day technician opens Molder 8, **Then** the top of the view shows status "Open", next action "Pressure test", who worked on it and tests done, followed by the full timeline.
4. **(REQ-05, REQ-10)** `[A4-CR-4]` **Given** open repairs on Molder 8 (Night) and Press 12 (Swing), **When** any user opens the Open repairs list, **Then** each row shows machine, repair status, shift of last entry, last technician, next action and acknowledgment state, presented as FR-028 requires.
5. **(REQ-07)** `[002]` **Given** Molder 8's last entry is from Night shift, **When** the Day technician taps "Acknowledge handover" at 06:10, **Then** the record shows their name and 06:10, and the list shows "Acknowledged".
6. **(REQ-07, FR-017)** `[A4-CR-4]` **Given** Day shift starts at 06:00 and Molder 8 is not acknowledged, **When** the demo clock reads 06:29, then 06:30, **Then** at 06:29 it shows "Awaiting acknowledgment" and at 06:30 the overdue handover cue "Handover overdue".
7. **(REQ-07, FR-025)** `[003 F-04]` **Given** a handover that became overdue at 06:30, **When** a current-shift technician adds a note, **Then** it stays overdue with zero acknowledgments. An explicit acknowledgment clears it, and the next shift owes its own acknowledgment. A changed isolation snapshot requires a fresh acknowledgment.

---

### User Story 4 - Verify that the fix held (Priority: P3) `[002→003 F-05]`

Closing an event ends the downtime clock but does not mean the fix is verified. The repair is
verified only after recorded operation covers a complete shift with no new stop. If a stop with
the same reason occurs first, the repair is reopened.

**Why this priority**: It implements both sides of I-2. Teo: "Fixed means it ran a full shift
without me" (T1-L90). It depends on closed events with reason codes (Story 1).

**Independent Test**: Close a Hydraulic event during Night shift and advance the clock through
Day shift with no new stop (verified). Repeat with a second Hydraulic stop (reopened).

**Acceptance Scenarios**:

1. **(REQ-08)** `[002→003]` **Given** a Hydraulic event on Press 17 closed with first good part at 03:02 (Night), **When** the demo clock reads 13:59, **Then** the repair is not yet verified. It shows an awaiting label from FR-027 ("No matching recurrence observed — awaiting a full operating shift" or "Awaiting evidence"). *(002's literal label "Awaiting verification" is replaced; see R-14.)*
2. **(REQ-08)** `[002→003]` **Given** the same event and no new stop of any reason on Press 17, **When** the clock reaches 14:00 (end of Day shift), **Then** the repair shows "Verified — recorded full Day shift". *(002's condition "no new Hydraulic event" is tightened to "no new stop"; see R-13.)*
3. **(REQ-08)** `[002]` **Given** the same event, **When** a new Hydraulic stop opens on Press 17 at 10:15, **Then** the earlier repair shows "Reopened — repeat fault" and the new event links to it.
4. **(REQ-08)** `[002→003]` **Given** the same event, **When** a new Electrical/Heater stop opens on Press 17 at 10:15, **Then** the earlier repair is not reopened. The stop does interrupt operating evidence, so the repair is also not Verified at 14:00 (FR-026).
5. **(REQ-08, FR-026/027)** `[003 F-05]` **Given** a good part at 06:10, **When** an unrelated stop occurs at 07:00 with no later good part, **Then** the repair cannot be Verified at 22:05. If production resumes at 15:00, the Night shift 22–06 can qualify at 06:00 the next day. A matching stop before that completion reopens the repair, and an uncoded stop keeps the classification pending. With a good part at exactly 06:00, Day can qualify by 14:00.

---

### User Story 5 - Read each press's repair and handover status at a glance (Priority: P2) `[A4-CR-4]`

On night shift, wearing tinted safety glasses, a technician scans Open repairs on the shared
tablet. Without opening a repair, leaning in or relying on color, they can tell a locked-out press
from one that is just open, and see whether its handover is overdue. A locked-out press with an
overdue handover shows both facts on the same row.

**Why this priority**: A technician who misreads a status can walk to the wrong machine first or
misjudge whether a press is under lockout (A4-CR-4). The story builds on the list in Story 3 and
on the lockout state in Story 2.

**Independent Test**: Use the shared fixture in §6A. Inspect Open repairs at 06:10 and at 06:40
in grayscale at 768 × 1024, then tap Press 12.

**Acceptance Scenarios** (fixture and measurement method in §6A):

1. **(REQ-10)** **Given** a fresh session with the seeded records at 06:10, **When** the technician selects Open repairs, **Then** the Molder 8 row reads "Open" and the Press 12 row reads "Locked out", each with an acknowledgment-state label that is not the overdue cue.
2. **(REQ-10, FR-017)** **Given** the same session advanced 15 minutes twice to 06:40, **When** the technician looks at Open repairs, **Then** Molder 8 reads "Open" with "Handover overdue", and Press 12 reads "Locked out" with "Handover overdue" on the same row. Neither repair status has changed.
3. **(REQ-10)** **Given** the 06:40 state at 768 × 1024 with grayscale or achromatopsia emulation, **When** each row is inspected, **Then** text alone identifies each repair status and each overdue cue, and every label is at least 14 CSS px, reaches at least 7:1 contrast, and is neither clipped nor causing horizontal scrolling (AC-1, AC-2).
4. **(REQ-10, REQ-05)** **Given** the 06:40 state, **When** the technician taps the Press 12 row, **Then** the full repair opens with its next action, and the handover and release workflow is unchanged.

---

### Regression scenario `[003]`

R. No-field manual and sensor opening, reason-list closure, note- or photo-only input, role
restrictions, history, automatic stamps and the unresolved C-2 all remain preserved.

### Edge Cases

- A sensor stop on a machine that already has an active stop does not create a duplicate (US1-3). `[001→003]`
- A stop after first good part opens a separate interval, even when the earlier record still awaits a reason or closure (US1-10, FR-024). `[003 F-03]`
- A first-good-part time earlier than the stop time, in the future, or earlier than the latest release or any recorded removal is rejected (US1-6, US2-12, FR-023). `[001→003 F-02]`
- A reason code chosen before first good part is kept, and closing still waits for first good part. `[001]`
- A lock may be removed by a different person than the applier, and both names are recorded (US2-6). `[001]`
- Release authorization by a non-supervisor is refused (US2-4). `[001]`
- A lock removed without zero-energy verification remains an incomplete record. It blocks release and closeout and cannot be backfilled (US2-10, FR-022). `[003 F-01]`
- A source with any recorded lock cannot be marked Not applicable (FR-021). `[003 F-01]`
- A press may stay locked out across a shift change. Handover is allowed only if every applicable source has a record and every recorded lock has verification evidence. Removal and release are not required for handover (US2-8, US2-9, US2-11, FR-022). `[002→003 F-01]`
- An entry with neither text nor photo is not saved (US3-2). `[001]`
- Adding a note never clears a handover obligation (US3-7, FR-025). `[003 F-04]`
- A press that is both locked out and overdue shows "Locked out" and "Handover overdue" together on one row. Neither label hides, replaces or truncates the other, and wrapping onto further lines is allowed (US5-2, FR-028). `[A4-CR-4]`
- A machine whose only unclosed record is awaiting closeout still appears in Open repairs with status "Awaiting closeout", and with "Handover overdue" when that record's acknowledgment is overdue (FR-011, FR-017). `[A4-CR-4]`
- A machine without sensors shows no sensor-fault or missing-data indication (US1-2, FR-002). `[001]` *(001 also said "no sensor data area"; see A-3 in §13.)*
- A first good part exactly at a shift boundary (e.g. 06:00) belongs to the shift that starts then. Verification can complete when that full Day shift ends at 14:00 (FR-018, FR-026). `[002]`
- A new stop with a different reason code does not reopen a repair (US4-4), but it interrupts operating evidence (FR-026). `[002→003 F-05]`
- A stop exactly at the end of a completed qualifying shift does not invalidate that shift (FR-027). `[002→003 F-05]`
- An uncoded stop before the candidate deadline keeps the repair Awaiting evidence, even if it is coded after the deadline (FR-027). `[002→003 F-05]`

---

## 4. Requirements *(mandatory)*

### Requirement map

| REQ | Summary | Goals | FRs |
|-----|---------|-------|-----|
| REQ-01 | Open an event (sensor or manual) with no other fields; one active stop per machine | G1.1, G1.1.1, G1.1.2, G4.3 | FR-001 – FR-003, FR-024 |
| REQ-02 | Downtime from stop to first good part, in valid chronology | G1.1, G1.1.3 | FR-004 – FR-005, FR-023, FR-024 |
| REQ-03 | Close only with reason code and times | G1.2, G1.2.1 | FR-006 – FR-007 |
| REQ-04 | Open-repair entries with note or photo | G1.3.1, G4.1 | FR-008 – FR-009 |
| REQ-05 | Open-repair view at the press and open-repairs list | G1.3.2 | FR-010 – FR-011 |
| REQ-06 | Lock per applicable energy source and release gate | G2.1, G2.1.1, G4.3 | FR-012 – FR-015, FR-021 – FR-023 |
| REQ-07 | Explicit per-shift handover acknowledgment | G1.3.5 | FR-016 – FR-017, FR-025 |
| REQ-08 | Fix verified on recorded operating evidence, or reopened | G1.9 | FR-018 – FR-019, FR-024, FR-026 – FR-027 |
| REQ-09 | Incomplete lockout blocks close, release and handover | G3.4 | FR-020 – FR-022 |
| REQ-10 | Repair and overdue-handover status legible at a glance in Open repairs (§6A) | G1.3.2, G1.3.5, G2.1 (quality: G4) | FR-010, FR-011, FR-017, FR-028 |

REQ-01 to REQ-06 keep the IDs used in spec 001. REQ-07 to REQ-09 were added in 002. FR-021 to
FR-027 were added in 003. REQ-10 and FR-028 were added by A4-CR-4. No REQ or FR number has been
reused or removed.

### Functional Requirements

#### REQ-01: Open an event

- **FR-001 (REQ-01)** `[001]`: When a simulated sensor stop occurs on a machine with sensors, the system MUST open a downtime event with the stop time and source "sensor".
- **FR-002 (REQ-01)** `[001]`: Any Technician or Operator MUST be able to open an event manually. The stop time defaults to now and the source is "manual". For machines without sensors this is the only path, and no sensor-fault or missing-data indication is shown.
- **FR-003 (REQ-01, G4.3)** `[001→003 F-03]`: Opening an event MUST require no input other than the machine. ~~A machine MUST NOT have more than one open event.~~ **REMOVED in 003 (R-08)**. Replaced by FR-024: at most one *active stop* per machine, while several unclosed records may exist.
- **FR-024 (REQ-01/02/08)** `[003 F-03]`: At most one ACTIVE STOP interval per machine, defined by absent first good part. Further signals during that interval deduplicate. After first good part a new stop creates a separate interval even if older records await reason or closure. Older durations/evidence remain intact and selectable in Pending closeout; the new event links to its predecessor. Closure of an older record must not hide the current active stop. A first-good-part record precedes opening the next stop interval; later correction of first-good-part timestamps is unsupported, preventing overlapping intervals.

#### REQ-02: Downtime

- **FR-004 (REQ-02)** `[001]`: The system MUST compute downtime in whole minutes from stop time to first-good-part time and show it as running until first good part is confirmed.
- **FR-005 (REQ-02)** `[001→003 F-02]`: Operators MUST be able to confirm first good part. A time earlier than the stop time MUST be rejected. **V2 revision**: the full chronology rules in FR-023 also apply.
- **FR-023 (REQ-02/06)** `[003 F-02]`: Good-part time must be finite, at/after stop, not future, and for LOTO at/after the latest valid release and all recorded removals. It must not fall inside an isolation interval. Stop ≤ apply ≤ verify ≤ remove ≤ release ≤ first good part; equal times are allowed. Out-of-order times are refused and explained. Timestamps are automatically captured at demo clock time except the operator's first-good-part input; reviewed corrections remain out of scope.

#### REQ-03: Closure

- **FR-006 (REQ-03)** `[002→003 F-01]`: Closing MUST be refused unless reason code, stop time and first-good-part time are recorded and FR-020 and FR-022 are met. The refusal MUST list each missing item. *(001 required only "no lock is still applied". 002 replaced that with "FR-020 is met". 003 added the FR-022 evidence completeness rule.)*
- **FR-007 (REQ-03, G1.2.1)** `[001]`: The reason code MUST be picked from a fixed list: Hydraulic, Electrical/Heater, Mechanical, Material, Setup/Changeover, Operator, Safety hold, Other. Free text MUST NOT replace it.

#### REQ-04: Open-repair entries

- **FR-008 (REQ-04, G4.1)** `[001]`: While an event is open, Technicians MUST be able to add entries with any of: found, done/tested, temporary repair, next action / what to watch, and an optional photo. An entry MUST contain at least text or a photo.
- **FR-009 (REQ-04)** `[002]`: Each entry MUST be stamped automatically with the user's name, time and shift. Users MUST NOT type their name or the time. *(001 stamped name and time only.)*

#### REQ-05: Open-repair view and list

- **FR-010 (REQ-05, REQ-10)** `[A4-CR-4]`: The machine view MUST show, above the full timeline: repair status (Open / Locked out / Awaiting closeout / Handled), latest next action, technicians involved, tests recorded, acknowledgment state and verification state. Repair status and acknowledgment state use the same vocabulary as the Open repairs list (FR-028, FR-017).
- **FR-011 (REQ-05, REQ-10)** `[A4-CR-4]`: The system MUST provide an Open repairs list with one row for every machine that has any unclosed record. A row represents the machine's active stop if it has one (FR-024), and otherwise its newest record awaiting closeout. Records awaiting closeout that owe acknowledgment therefore still appear. Older records behind an active stop are reached through that machine's Pending closeout section. Each row MUST show machine, repair status, shift of latest entry, latest technician, next action and acknowledgment state, presented per FR-028. Selecting a row MUST open that repair.

#### REQ-06: Lockout and release

- **FR-012 (REQ-06, G4.3)** `[002→003 F-01]`: Technicians MUST be able to record a lock applied per energy source of the machine with one action each, plus a zero-energy confirmation. Name and time are stamped. No other field is required to record a lock. **V2 revision**: the zero-energy verification carries its own verifier identity and time (FR-022), and applicability is governed by FR-021.
- **FR-013 (REQ-06)** `[001→003 F-01]`: Technicians MUST be able to record each lock removed. Remover and time are stamped and may differ from the applier. **V2 revision**: removal may be recorded without verification, but it does not erase that omission (FR-022).
- **FR-014 (REQ-06)** `[001→003 F-01]`: Only a Shift Supervisor MUST be able to authorize release, and only when every applied lock is recorded as removed. Authorizer and time are recorded. **V2 revision**: release additionally requires every applicable source record and every lock cycle's complete evidence (FR-021, FR-022).
- **FR-015 (REQ-06, C-2)** `[001→003 F-02]`: If any lock was applied on an event, first-good-part confirmation MUST be blocked until release is authorized. The event MUST be flagged "Included LOTO hold". **V2 revision**: the first-good-part time must also satisfy the chronology in FR-023.
- **FR-021 (REQ-06/09)** `[003 F-01]`: Once LOTO is used, every machine energy source defaults to Applicable. Only a Shift Supervisor may mark a source Not applicable, with a nonempty reason, identity and time. A source with any recorded lock cannot be excluded to hide incomplete evidence. Decisions are retained in the timeline. Applying a lock never requires a prior applicability form, note or reason code.

#### REQ-07: Handover acknowledgment

- **FR-016 (REQ-07)** `[002→003 F-04]`: ~~When an open event's latest entry or lock is from a previous shift,~~ **REMOVED in 003 (R-11)**. Eligibility is now governed by FR-025 (the event predates the current dated shift start). A Technician or Shift Supervisor of the current shift MUST be able to acknowledge the handover with one action. Name and time are stamped, and any locks still applied are listed with their appliers.
- **FR-017 (REQ-07, REQ-10)** `[A4-CR-4]`: An unclosed event that owes acknowledgment (FR-025) and is not acknowledged by exactly 30 minutes after the current shift start has an overdue handover. Wherever its acknowledgment state is shown (Open repairs list, machine-view handover section, Pending closeout records), that state MUST be shown as the text cue "Handover overdue". The cue MUST be distinguishable from the other acknowledgment states (Current shift, Awaiting acknowledgment, Reacknowledgment required, Acknowledged) by its text, not by hue alone. In the Open repairs list it MUST also meet FR-028.
- **FR-025 (REQ-07)** `[003 F-04]`: Each unclosed event that predates the current dated shift start owes explicit acknowledgment for that shift, overdue exactly 30 minutes in. Notes, removal, verification and reason edits never clear that obligation. Current shift technician/supervisor may acknowledge; operator may not. New/changed critical isolation information after acknowledgment requires reacknowledgment, while the earlier acknowledgment snapshot remains. Critical information means lock apply, verification/removal, or source applicability decision. Notes do not invalidate it.

#### REQ-08: Verification

- **FR-018 (REQ-08)** `[002→003 F-05]`: A closed event MUST show ~~"Awaiting verification"~~ an awaiting state (labels per FR-027) until the end of the first full shift that starts at or after first good part. ~~If no new event with the same reason code opens on that machine by then, it MUST become "Verified".~~ **REMOVED in 003 (R-13)**. The Verified condition is now FR-026 (an entire recorded operating shift with no new stop of any reason). The first-full-shift boundary convention is retained (§10).
- **FR-019 (REQ-08)** `[002→003 F-05]`: If a new event with the same reason code opens on that machine before verification, the earlier event MUST become "Reopened — repeat fault" and be linked to the new event. **V2 revision**: refined by FR-027 (applies regardless of delayed closure, unknown reasons hold the classification, and a stop exactly at shift end does not count).
- **FR-026 (REQ-08)** `[003 F-05]`: A closed repair is Verified only when the recorded machine operation covers an entire calendar shift starting at/after its first good part, without a new stop in that shift. A different-category stop interrupts operating evidence: wait for its first good part, then the next complete shift. Do not claim full operation while a recorded stop overlaps that shift. This is recorded demo evidence, not sensor proof or stakeholder validation.
- **FR-027 (REQ-08)** `[003 F-05]`: Before the first qualifying operating shift finishes, a later stop with the same fixed-list reason reopens the prior repair and links both records, regardless of delayed administrative closure. Unknown reasons keep the prior repair Awaiting evidence, even when coded after the candidate deadline. A different reason is not a matching repeat but can interrupt operation. Matching by reason remains an explicit, unresolved proxy for actual fault identity. A stop exactly at a completed qualifying shift's end does not invalidate that shift. Display Awaiting closeout, Awaiting evidence, No matching recurrence observed — awaiting a full operating shift, Reopened — repeat fault, or Verified — recorded full [shift] as warranted; do not equate no matching code with verified repair.

#### REQ-09: Incomplete lockout gate

- **FR-020 (REQ-09, G3.4)** `[002→003 F-01]`: If a lock was applied on an event: (a) the event MUST NOT be closed unless every lock is removed and release is authorized; (b) the handover MUST NOT be acknowledged while any applied lock lacks zero-energy confirmation. Missing items MUST be listed. **V2 revision**: (a) and (b) both extend to the evidence and applicability rules of FR-021 and FR-022.
- **FR-022 (REQ-06/09)** `[003 F-01]`: Release and closure must enumerate missing applicable source records and every recorded lock's missing zero-energy verification, verifier identity/time, applier/time, remover/time or invalid chronology, even after removal. Each recorded cycle requires its own evidence. Handover permits verified active locks, but requires applicable source records and verification evidence; it does not require removal or release. Removal may be recorded without verification to preserve what actually happened, but must not erase that omission. No retrospective verification or silent correction is supported: a removed unverified lock remains an incomplete record that blocks release/closeout.

#### REQ-10: At-a-glance status in Open repairs

- **FR-028 (REQ-10)** `[A4-CR-4]`: Each Open repairs row MUST communicate two states independently, as two separate text labels on the same row: (a) the repair status, which is "Open", "Locked out" (any lock still applied) or "Awaiting closeout" (first good part recorded, record not closed); and (b) the acknowledgment state, including the overdue cue "Handover overdue" (FR-017) when due. On the reference setup in §6A (Chromium, 100% zoom, 768 × 1024 CSS px portrait):
  1. Each label MUST identify its state by text alone. Hue MAY reinforce a state but MUST NOT be the only way to tell "Open" from "Locked out", or an overdue handover from one that is not overdue.
  2. Each label's text MUST be at least 14 CSS px (target 16 CSS px).
  3. Each label MUST reach a WCAG contrast ratio of at least 7:1 against its effective background, using the lowest ratio where the background varies (target 8:1).
  4. Both labels MUST be fully visible together, including on a row that is both locked out and overdue, with no clipping, truncation or horizontal page scrolling. Wrapping is allowed.
  5. The row MUST keep machine, shift of latest entry, latest technician and readable next-action text, and selecting the row MUST still open the repair.

  The change is presentation only. Status meanings, the 30-minute overdue deadline (FR-025), handover and release rules (FR-014 – FR-016, FR-020 – FR-022) and isolation safeguards are unchanged. Acceptance is measured by AC-1 – AC-3 in §6A.

### Key Entities `[002 + 003 data model]`

- **Machine**: name, floor nickname, asset number, line, has sensors, energy sources, status. Has at most one *active stop* (FR-024). ~~Has at most one open event.~~ **REMOVED (R-08)**.
- **Downtime Event**: machine, stop time, source (sensor/manual), opened by and opened shift, first-good-part time, downtime minutes, reason code, status (open/closed), LOTO-hold flag, link to predecessor event (`previousEventId`, FR-024), source applicability decisions, derived verification classification, and repeat links. First good part ends the active stop, not the closeout.
- **Repair Entry**: event, found, done/tested, temporary repair, next action, optional photo, author, time, shift.
- **Lock Record**: one cycle per lock on one energy source: applier and time, zero-energy confirmed with verifier and time, remover and time. Verification stamps are kept after removal.
- **Source Decision** `[003]`: source, applicable (boolean), reason, user, time. Append-only. The latest decision per source applies, and the default is Applicable. Exclusion is forbidden if any lock history exists for that source.
- **Release Authorization**: event, shift supervisor, time. Invalidated by each new lock cycle.
- **Handover Acknowledgment**: event, acknowledging user, time, dated shift start, locks still applied at that time (source and applier), and an isolation fingerprint (FR-025). Earlier snapshots are kept.
- **Verification Evidence** `[003]` (derived): candidate shift, completion boundary, blocking stops, unknown classification and matching recurrence. It is derived even before closeout, but the UI shows Awaiting closeout until the event is closed while still exposing repeat links.
- **User**: name, role (Technician, Operator, Shift Supervisor), shift.

---

## 5. Overlap, Dependency and Conflict Decisions

**Overlaps** `[002]`

| ID | Between | Decision |
|----|---------|----------|
| O-1 | REQ-04 / REQ-05 (Teo's handover note M:G-33/G-10 + Angela's open-repair state M:G-65/G-66) | **Combine data, keep separate REQs.** REQ-04 writes the one open-repair record and REQ-05 shows it. Writing and viewing are tested separately. |
| O-2 | REQ-01 / REQ-02 (both G1.1) | **Separate actions on one event.** |
| O-3 | REQ-06 release gate / REQ-09 incomplete-lockout gate | **Combine.** REQ-09 extends the REQ-06 gate to closing and handover. They stay separate because REQ-09 traces to Rob's records goal (G3.4) and REQ-06 to his energy-control goal (G2.1). FR-021/FR-022 serve both. |

**Dependencies** `[002]`

- REQ-02 – REQ-07 and REQ-09 depend on REQ-01 (an event must exist).
- REQ-05 depends on REQ-04. REQ-07 depends on REQ-05 (the incoming technician acknowledges what the view shows).
- REQ-03 depends on REQ-02. REQ-02 depends on REQ-06 when locks are applied (a locked-out press cannot produce a good part).
- REQ-08 depends on REQ-03 (it compares reason codes of closed events). `[003]` REQ-08 also depends on REQ-01/02 interval data (FR-024), because operating evidence is computed from stop and good-part intervals.
- `[A4-CR-4]` REQ-10 depends on REQ-05 (the list it presents), REQ-06 (the "Locked out" status) and REQ-07 (the overdue handover state). It changes how those states are shown, not how they are derived.

**Conflicts** (no conflicting goal is deleted; each stays in the goal model)

| ID | Conflict | Decision |
|----|----------|----------|
| C-1 | Required reason code (G1.2) vs. minimal entry effort (G4.3) (T2-L16, T1-L83) | `[001]` **Compromise**: required only at closure, from a short list. Never required to open an event or apply a lock (FR-003, FR-006, FR-012). `[003]` Retained: capture first, completeness gates come after capture (FR-021). |
| C-4 | Coded reason "not just free-text" (T2-L9) vs. quick notes/photos (G4.1, T1-L81) | `[001]` **Combine**: code required at closure. Notes and photos add detail but never replace it (FR-007, FR-008). Retained in 003. |
| C-2 | Reduce downtime (G1) vs. safety hold (G2.1.1) (T2-L86, T3-L61) | `[001]` **Prioritize safety**: the release gate cannot be bypassed (FR-014, FR-015). **UNRESOLVED – needs Angela and Rob together**: whether lockout-hold time counts in downtime minutes or is reported apart under "Safety hold". Interim (V1 and V2): one stop-to-good-part clock that includes the LOTO hold, with the event flagged "Included LOTO hold". |
| C-6 | Complete LOTO detail (G2.1) vs. no tablet distraction (G6, deferred) (T3-L50, T3-L27) | `[002]` **Compromise kept although G6 is deferred**: one action per energy source, with name and time auto-stamped (FR-012, FR-013), so this sprint does not work against G6. `[003]` Retained: source taps and automatic identities and times, with completeness gates after capture. |
| I-1 | Angela assumes sensors give the stop time; Teo has 1990s presses without sensors (T1-L92) | `[002]` **Condition**: a manual path with no missing-data warning (FR-002). |
| I-2 | "Done" = first good part (T2-L9) vs. "ran a full shift without me" (T1-L90) | `[002→003]` **Implement both, as two milestones**: first good part ends downtime (FR-004), and evidence of a durable repair comes from a full recorded operating shift (FR-026, FR-027). Closing does not mean verified. FR-026 strengthens the second milestone without claiming that reason categories uniquely identify faults. *(001's decision "V1 implements Angela's only; Teo's is out of scope" is superseded; see R-04.)* |
| I-3 | Face-to-face handover (T1-L47) vs. auditable record (T2-L38) | `[001]` **Keep both**: face-to-face stays a human step (G1.3.3). The system holds the record and the acknowledgment (FR-016, FR-025). `[003 F-04]` Acceptance is separated from authorship: a note never counts as acceptance. |
| R12 | Who authorizes release? (marked as an AI assumption in the M combined model) | `[001]` **Resolved by cross-team evidence**: Shift Supervisor (T11-L14, T5-L76). |
| F-03 | One-open-record ambiguity (002 FR-003 vs. stops after resumption with pending paperwork) | `[003]` **Resolved**: the active stop is separated from administrative closeout (FR-024). |
| P-1 | Reason category as a proxy for fault identity (FR-019, FR-027) | `[003]` **UNRESOLVED – explicit proxy**: matching by machine + reason code stands in for "same fault". It needs Teo's confirmation. |

Conflicts C-3 (alert suppression vs. safety alerts), C-5 (offline sync vs. no overwrite), C-7
(stale telemetry vs. missing sensor data), C-8 (who may stop production), C-9 (PM vs. orders) and
C-10 (ownership of personal notes) involve only deferred goals. They are preserved in the goal
model and are not decided in this sprint. `[002]`

---

## 6. Success Criteria *(mandatory)*

- **SC-001 (REQ-01)** `[001]`: A technician opens a manual event for a machine without sensors in 2 taps or fewer from the machine list.
- **SC-002 (REQ-02)** `[001]`: In 100% of demo scenarios, displayed downtime equals the whole minutes between stop and first good part.
- **SC-003 (REQ-03)** `[001]`: 100% of closed events have reason code, stop time and first-good-part time. Angela's one-year target is ≥ 95% (T2-L77); the prototype enforces it for every closure.
- **SC-004 (REQ-04)** `[001]`: A technician adds a repair entry with a next action in under 30 seconds, typing no more than one short line. *(Human check outstanding.)*
- **SC-005 (REQ-05, REQ-07)** `[A4-CR-4]`: After opening the machine, an incoming technician who did not do the work states the next action and who last worked on the repair within 30 seconds, without asking anyone, and acknowledges with one tap. The repair and overdue-handover labels shown in the Open repairs list, before opening anything, are covered by SC-008 (AC-1 – AC-3). *(Human check outstanding.)*
- **SC-006 (REQ-06, REQ-09)** `[002]`: 0 events can be confirmed producing or closed while a lock is applied or release is unauthorized, and 0 handovers are acknowledged with an unverified lock. *(001 said "0 machines" and did not cover handover; see R-07.)*
- **SC-007 (REQ-08)** `[002]`: In the demo data, every closed event ends in exactly one verification state. *(002 named the states Awaiting verification, Verified and Reopened. Under FR-027, "Awaiting verification" now covers the Awaiting closeout, Awaiting evidence and No-matching-recurrence labels; see A-2 in §13.)*
- **SC-008 (REQ-10)** `[A4-CR-4]`: Open repairs meets at least the **Minimum acceptable** level of each of AC-1 and AC-2 in §6A on both fixture states, and passes all four AC-3 row checks. The **Target** levels are the design goal. *(Status in §7.)*

## 6A. Quality requirement for change request A4-CR-4 `[A4-CR-4]`

**Change request — Teo Salinas, night-shift technician**

> On nights, with my tinted safety glasses on, the status badges and the overdue highlight on the open repairs list blur together. I have to lean right into the tablet to tell a locked-out press from one that's just open.

**Stated reason:** A technician who misreads a press's status at a glance can walk to the wrong machine first or misjudge whether a press is under lockout.

### Requirement (REQ-10)

When a technician scans **Open repairs** on the shared tablet under representative night-shift conditions, the list shall communicate each press's current repair status and overdue handover status independently, without requiring the technician to open a repair, move closer to the screen, or rely on hue. A locked-out press with an overdue handover shall communicate both states on the same row. The list shall preserve the existing repair information, navigation, handover rules, and isolation safeguards.

FR-028 is the functional statement of this requirement. FR-010, FR-011 and FR-017 carry the
shared status vocabulary.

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

### AC-3 — Overdue label updates after acknowledgment (revised 2026-12-01)

- **What is measured:** In **Open repairs**, the incoming technician sees the correct repair and handover labels before and after acknowledging Molder 8. Use the two seeded repairs in Chromium at 768 × 1024 CSS px, portrait, 100% zoom, without network throttling.
- **How the criterion is measured:** Automate the following through the prototype UI. Start a fresh run for each version. From 06:10, advance the demo clock twice by 15 minutes. At 06:40, check both rows. Open Molder 8 with an eligible incoming-shift technician account and select **Acknowledge handover**. Check both rows again. Use the visible text in each named row, and save screenshots and pass/fail output before and after the action. The group's shared runner is `docs/a4/check-ac3.mjs` (group repository). Run it against clean `git archive` exports of V2 and the candidate.
- **Target and minimum acceptable:** All four row checks below pass. An explicit overdue cue may include other wording as long as it contains **Handover overdue**. An **Acknowledged** check must match the positive state, not a substring of **Not acknowledged**.
- **Boundary:** Preserve the existing deadline, acknowledgment and isolation rules, clickable repair rows, readable next-action text, and unclipped labels. Checking the status uses only the list. Opening Molder 8 performs the existing acknowledgment action.

| Check | Point in the scenario | Row | Expected text |
| --- | --- | --- | --- |
| A | Before acknowledgment | Molder 8 | **Open** and **Handover overdue** |
| B | Before acknowledgment | Press 12 | **Locked out** and **Handover overdue** |
| C | After acknowledging Molder 8 | Molder 8 | **Open** and **Acknowledged**, with no overdue cue |
| D | After acknowledging Molder 8 | Press 12 | **Locked out** and **Handover overdue** |

AC-3 verifies the state shown in the browser. Recognition speed and readability through specific
eyewear on a physical tablet are **not** verified by AC-1 – AC-3, and representative tablet
usability remains open.

## 7. Validation status `[003]`

The human checks for SC-004 and SC-005 and the previously blocked browser photo check are
**not** silently marked satisfied. `[A4-CR-4]` SC-008 status (2026-12-01), measured on both V2 and
this candidate:
- **AC-1:** target met (every label ≥ 12.588:1; V2 is 4.892:1 and 5.335:1).
- **AC-2:** target met (16 CSS px, grayscale and layout pass; V2 is 9 CSS px).
- **AC-3 (revised):** 4 of 4 row checks pass (V2: 1 of 4).

AC-1 and AC-2 were confirmed manually in Chromium DevTools. AC-3 ran on clean `git archive`
exports. The sheets are in `docs/a4-evidence/`. Recognition speed through tinted eyewear on a
physical tablet stays unverified. Source applicability, real verifier and remover authority,
fault identity, time corrections and actual operating evidence still need stakeholder
confirmation.

---

## 8. Assumptions

Values marked **[confirm]** are prototype defaults chosen by the team. They are not stakeholder
statements and must be checked with the named stakeholder.

- `[001]` Prototype only: mock data for about 6 machines, including at least one 1990s press without sensors ("Old Blue"). No login; a role switcher selects Technician, Operator or Shift Supervisor. Demo identities stay selectable in V2.
- `[001]` Sensor stops are simulated with a demo control. `[002]` A demo clock can be advanced to test shift and verification rules.
- `[002]` Shifts: Day 06–14, Swing 14–22, Night 22–06 **[confirm with Angela]**.
- `[001]` The reason-code list (FR-007) is a draft. "Safety hold" is included so C-2 can be recorded either way **[confirm with Angela]**.
- `[002]` Handover acknowledgment window: 30 minutes into the shift (FR-017, FR-025) **[confirm with Rob and Angela]**.
- `[002]` A repeat fault means the same machine and the same reason code (FR-019, FR-027) **[confirm with Teo]**. This is an explicit proxy for fault identity (P-1).
- `[001]` Energy sources per machine are drawn from electrical, hydraulic and pneumatic.
- `[001]` An entry's shift label is taken from the demo user's assigned shift.
- `[002]` Personal-lock transfer between shifts is a physical procedure outside the software. The system records only who applied and removed each lock.
- `[001]` Data may reset on page reload. There is no offline sync or change history. The prototype is client-only.

## 9. Approved V2 prototype defaults `[003]`

The user approved these mock defaults on 2026-11-18: all energy sources apply unless a supervisor
excludes a source with a reason; verification identity and time remain required after removal;
production time must follow release; acknowledgment is explicit per incoming shift; verification
needs a full recorded operating shift. These are **team-approved prototype assumptions, NOT
stakeholder-confirmed operating or safety policy**. Real policies still need review by Rob, Angela
and Teo. No real physical control, authentication or backend is added.

## 10. Implementation clarifications still in force `[002, 2026-11-15]`

- A new stop initially has no reason, as required by FR-003. An uncoded stop inside an earlier repair's verification window holds that repair in an awaiting state (now "Awaiting evidence", FR-027). Once coded, its stop timestamp determines whether it was a repeat. Entering a reason after the deadline does not erase a repeat that occurred before it.
- The demo clock uses browser-local calendar shifts and only advances forward. User shift labels are demo identities. Acknowledgment requires the selected user's shift to match the current clock shift. ~~...and work from an earlier shift occurrence~~ **REVISED (R-11)**: under FR-025, the event's stop must predate the current dated shift start.
- Applying a fresh lock invalidates release. Closed records are read-only. ~~After first good part, a new isolation belongs to a new stop: close the completed event first.~~ **REMOVED (R-12)**: under FR-024, a new stop can open after first good part without closing the earlier record. The first clause ("a new isolation belongs to a new stop") still holds; see A-1 in §13.
- The photo demo accepts PNG, JPEG, WebP and GIF up to 5 MiB. Data resets on reload.
- Verification boundary convention: a first good part at 06:00 qualifies for the full Day shift ending 14:00. At 06:01 it qualifies for Swing, ending 22:00. Stops exactly at the verification deadline are not pre-deadline repeats (also in FR-027).
- ~~Acknowledgment eligibility uses latest entry or lock-application time. Incoming verification/removal of an existing lock does not erase the pending handover.~~ **REMOVED/REVISED (R-11)**: eligibility now uses the event's stop time against the dated shift start (FR-025). The second sentence survives in stronger form in FR-025: removal and verification never clear the obligation.

## 11. Out of Scope (deferred goals, preserved in the goal model) `[002]`

| Deferred goal(s) | Reason |
|------------------|--------|
| G1.3.4 readings, tests and verification fields (Teo, T7-L26) | Strong V2 candidate, not taken up in V2. "Done/tested" remains a free entry. |
| G1.4.1 – G1.4.3 sensor trend, drift flag, press quirks | Need realistic sensor data. C-10 (ownership of personal notes) is unresolved. |
| G1.5, G1.5.1 condition alerts | Need live sensors; C-3 is preserved. |
| G1.6.1, G1.6.2 MTBF, repeat failures, root cause | Need a history of closed events that V1 starts to create. |
| G1.7.1, G1.7.2 PM checklists and scheduling | A separate workflow from breakdowns; C-9 is preserved. |
| G1.8 spare parts and awaiting parts | Not linked to a conflict, so lower learning value. |
| G1.10, G1.11 prioritization and escalation | Supervisor desk workflow; C-8 is preserved. |
| G2.2.1 – G2.2.3 stop work and unsafe-condition alerts | Large safety workflow of its own. Candidate with G2.3.1. |
| G2.3.1, G2.3.2, G2.4 near miss, spill, corrective actions | Separate EHS reporting workflow, not part of the repair event. |
| G3.1, G3.2, G3.3 audit trail, no silent overwrite, full record retrieval | Only partly met, through auto-stamping (FR-009, FR-012 – FR-016) and V2's append-only source decisions and no-backfill rule (FR-021, FR-022). Change history needs persistence. |
| G4 (parent), G4.2 voice note, G4.4 stale or missing sensor data, G4.5 nickname search | G4 is covered by G4.1 and G4.3. G4.2 has a feasibility risk on a noisy floor (I-4). G4.4 has no sensor display. G4.5: the mock list is short, so nicknames are shown as labels only. |
| G5 connectivity, G6 tablet distraction | G5 needs a backend (C-5 preserved). G6 is respected through C-6 but not tested. |
| Reviewed timestamp corrections, retrospective verification | `[003]` Explicitly unsupported (FR-022, FR-023, FR-024). |
| Real authentication, backend, sensor integration, physical controls | Prototype constraint. |

001 listed "incoming-shift acknowledgement" and "Teo's verified-fixed / reopen" as out of scope.
Both are now **in scope** (REQ-07, REQ-08); see R-03 and R-04.

---

## 12. Superseded-rule register

| ID | Origin | Superseded rule | Superseded by | Status |
|----|--------|-----------------|---------------|--------|
| R-01 | 001 §Goals | Five goals in scope (G1.1, G1.2, G1.3, G2.1, quality G4) | 002: 15 goals (§2) | REMOVED (scope widened) |
| R-02 | 001 US2 | Lockout story priority P2 | 002: P1 | REMOVED |
| R-03 | 001 Out of Scope | Incoming-shift acknowledgment is a V2 candidate, out of scope | 002 REQ-07, FR-016/017; 003 FR-025 | REMOVED (now in scope) |
| R-04 | 001 I-2, Out of Scope | Implement only "done = first good part"; verified-fix/reopen is unresolved and out of scope | 002 REQ-08 FR-018/019 → 003 FR-026/027 | REMOVED (now in scope) |
| R-05 | 001 US1-2 | Manual-stop example on "Press 3" | 002: "Old Blue" (same rule, renamed fixture) | REMOVED (fixture only) |
| R-06 | 001 US3-4 | Open-repairs list example "Press 12 (day)", without acknowledgment state | 002: "Press 12 (Swing)" + acknowledgment state | REMOVED |
| R-07 | 001 SC-006 | "0 machines can be confirmed producing or closed while a lock is applied…" | 002 SC-006 (events, plus handover clause) | REMOVED |
| R-08 | 001/002 FR-003, Key Entities | "A machine MUST NOT have more than one open event" | 003 FR-024 (one *active stop*; multiple unclosed records) | REMOVED |
| R-09 | 001 FR-006 | Close refused unless "no lock is still applied" | 002 FR-006 → FR-020 → 003 FR-022 | REMOVED (strengthened) |
| R-10 | 002 FR-020(b), Edge case | Handover gated only on zero-energy confirmation of applied locks | 003 FR-022 (also applicable-source records and verifier evidence) | REVISED (strengthened) |
| R-11 | 002 FR-016, §Clarifications | Acknowledgment eligibility = latest entry or lock application from a previous shift | 003 FR-025 (unclosed event predating the current dated shift start) | REMOVED |
| R-12 | 002 §Clarifications | "After first good part … close the completed event first" | 003 FR-024 (new interval allowed; old record in Pending closeout) | REMOVED |
| R-13 | 002 FR-018, US4-2 | Verified if no new event *with the same reason code* by the end of the first full shift | 003 FR-026 (no new stop of *any* reason during a recorded operating shift) | REMOVED |
| R-14 | 002 FR-018, US4-1, Key Entities | Single "Awaiting verification" label; states Awaiting/Verified/Reopened | 003 FR-027 label set | REVISED |
| R-15 | 001 FR-009 | Entry stamped with name and time only | 002 FR-009 (adds shift) | REMOVED (extended) |
| R-16 | 001 FR-010/011 | View and list without acknowledgment/verification state | 002 FR-010/011 | REMOVED (extended) |
| R-17 | 001 Context, Status "Draft (V1)" | 001 as the V1 spec | 002 §"V1 implementation clarifications": "002 supersedes 001 for V1" | REMOVED |
| R-18 | 002 FR-017, US3-6 | An overdue handover is shown as "Not acknowledged" and "highlighted" in the open-repairs list, with no definition of the highlight | A4-CR-4: FR-017 (text cue "Handover overdue" wherever acknowledgment state is shown) + FR-028 (legibility rules) | REVISED |
| R-19 | 002 FR-011, US3-4 | Open-repairs list shows machine, shift, technician, next action and acknowledgment state, with no repair status and no row-membership rule | A4-CR-4: FR-011 (adds repair status, one row per machine with any unclosed record, row opens the repair) | REVISED |
| R-20 | 002 FR-010 | Machine-view status set Open / Locked out / Handled | A4-CR-4: FR-010 (adds Awaiting closeout and shares the list vocabulary) | REVISED (documents existing V2 status) |
| R-21 | 002 SC-005 | 30-second comprehension criterion did not separate list-level recognition from machine-view comprehension | A4-CR-4: SC-005 (machine view only) + SC-008 (list, AC-1 – AC-3) | REVISED |
| R-22 | A4-CR-4 §6A AC-3 (2026-11-29) | Timed tablet walkthrough: 6 views per version × 2 participants with tinted glasses. Target 12/12 correct within 3 s with no aids. Minimum ≥ 10/12 within 5 s, with no locked-out row called open and no overdue state missed on a locked-out row. | §6A AC-3 (2026-12-01): four automated row checks (A–D) before and after acknowledging Molder 8 | REVISED by the group |

## 13. Ambiguities noted during consolidation

### Open

These are recorded so that a reviewer can decide. No behavior has been changed to settle them.

- **A-1 (new isolation after first good part)**: 002 said a new isolation after first good part "belongs to a new stop: close the completed event first". 003 FR-024 lets a new stop open without closing the earlier record. I treat only the "close first" clause as superseded. Whether a lock may be applied to a record in Pending closeout (good part recorded, not closed) is not stated in 003.
- **A-2 (SC-007 state set)**: SC-007 names three states, while FR-027 lists five display labels. I mapped the three awaiting labels onto "Awaiting verification" but did not rewrite SC-007.
- **A-3 (sensor data area)**: 001's edge case "a machine without sensors shows no sensor data area" was dropped from 002 without a contradicting rule. I kept the part that FR-002 still covers (no sensor-fault or missing-data indication) and did not restate the "no data area" wording as a requirement.
### Resolved by A4-CR-4 (2026-11-29)

- **A-4 (status vocabulary)**: resolved. The repair statuses (Open, Locked out, Awaiting closeout, plus Handled in the machine view) are named in FR-010, FR-011 and FR-028. The acknowledgment states, including the overdue cue, are named in FR-017.
- **A-5 (overdue highlight and status legibility)**: resolved by REQ-10 / FR-028, FR-017 and AC-1 – AC-3 (§6A).
- **A-6 (Pending closeout in Open repairs)**: resolved, keeping V2 behavior. A machine's record awaiting closeout that owes acknowledgment appears in Open repairs (FR-011).
