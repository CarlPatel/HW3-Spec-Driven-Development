> **HISTORICAL — SUPERSEDED (2026-12-01).** The group replaced this timed tablet protocol with the revised AC-3 browser check in [spec §6A](../../specs/003-v2-record-integrity/spec.md). It was never run on this branch. Revised AC-3 result: candidate 4/4, V2 1/4 (see the group evidence file `docs/a4/evidence-living.md`).

# AC-3 — At-a-glance recognition on a tablet (original protocol and recording sheet)

Spec: [§6A AC-3](../../specs/003-v2-record-integrity/spec.md). Status: **NOT PERFORMED.** This
needs two human participants on a physical tablet and cannot be run by the agent. No result is
claimed.

## Conditions to record (keep identical for both versions)

| Item | Value |
|---|---|
| Tablet model / OS | |
| Browser and version | |
| Page zoom | 100% |
| Screen brightness | |
| Ambient lighting (lux or description) | |
| Eyewear (tinted safety glasses model / tint) | |
| Habitual glasses worn underneath? | |
| Starting viewing distance (cm) | |
| Date / facilitator | |

**Versions:** V2 baseline = the group's shared, separately deployed `v2` branch. Candidate = this
branch's `frontend/`, served locally or deployed.

## View set (six full-size list views per version)

Each view is the **Open repairs** list from a fresh session with seeded records. Both seeded rows
must be in the starting viewport. "06:40" means **+15 min** pressed twice from 06:10.

| View | Fixture time | Named press | Expected repair status | Expected handover |
|---|---|---|---|---|
| A | 06:10 | Molder 8 | Open | not overdue |
| B | 06:10 | Press 12 | Locked out | not overdue |
| C | 06:40 | Press 12 | Locked out | **Handover overdue** |
| D | 06:40 | Molder 8 | Open | **Handover overdue** |
| E | 06:40 | Press 12 | Locked out | **Handover overdue** |
| F | 06:10 | Molder 8 | Open | not overdue |

The set is balanced: three trials name each press, three are overdue and three are not, and
Press 12 appears locked out and overdue (C, E).

## Order

- **Version order alternates:** Participant 1 does baseline, then candidate. Participant 2 does
  candidate, then baseline.
- **Trial order is randomized per participant and version** at session time, for example by
  shuffling cards A–F. Write the drawn order in the log.

## Procedure for each trial

1. Hide the screen and name the press aloud.
2. Reveal the list and start the timer.
3. Stop the timer when the participant has stated **both** the repair status and the handover
   status.
4. Record the answer, the elapsed time, and whether the participant moved closer, zoomed or
   opened the repair.

## Trial log (12 trials per version: 6 views × 2 participants)

| Participant | Version | Order # | View | Stated repair status | Stated handover status | Correct? | Time (s) | Moved closer / zoomed / opened? |
|---|---|---|---|---|---|---|---|---|
| P1 | | 1 | | | | | | |
| P1 | | 2 | | | | | | |
| P1 | | 3 | | | | | | |
| P1 | | 4 | | | | | | |
| P1 | | 5 | | | | | | |
| P1 | | 6 | | | | | | |
| P2 | | 1 | | | | | | |
| P2 | | 2 | | | | | | |
| P2 | | 3 | | | | | | |
| P2 | | 4 | | | | | | |
| P2 | | 5 | | | | | | |
| P2 | | 6 | | | | | | |

Copy the table once per version.

## Scoring

| Level | Criterion |
|---|---|
| Target | All 12 trials are correct within 3 s with no aids. |
| Minimum | At least 10 of 12 trials are correct within 5 s with no aids, **and** no locked-out row is called open, **and** no overdue state is missed on a locked-out row. |

**Boundary:** after the trials, confirm that a participant can open the full repair and find the
next action through the existing interface.
