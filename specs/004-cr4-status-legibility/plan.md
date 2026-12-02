# Implementation Plan: CR-4 — Status legibility on the Open repairs list

**Branch**: `a4-accumulated-timothy` (current; no branch created) | **Date**: 2026-11-30 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/004-cr4-status-legibility/spec.md` (delta on frozen 002/003)

## Summary

Make the Open repairs list show repair status and overdue handover as two independent, high-contrast, ≥16 px text labels that can be identified without hue (FR-028–FR-030). The approach is presentation-only:

- A small pure selector in the domain module returns the list labels.
- Each label kind gets its own visual treatment, with a non-hue cue for each.
- The row layout lets labels wrap instead of competing with the machine name.

Status values, the overdue rule (FR-025) and all gates are untouched. To support the V2-vs-candidate comparison required by AC-1 to AC-3, the current V2 frontend is frozen as a checksummed baseline, the same way V1 was frozen in 003.

## Technical Context

**Language/Version**: Browser JavaScript (ES modules), HTML, CSS; Node ≥ 20 for checks (local: v23.7.0)

**Primary Dependencies**: None. Remains dependency-free; no new packages.

**Storage**: In-memory mock state; resets on reload (Constitution III). No change.

**Testing**: `node --test tests/*.test.js` (existing domain tests), plus a new `tests/cr4-legibility.test.js`. Manual DevTools and grayscale checks follow [quickstart.md](quickstart.md). Revised SC-403 uses the shared browser check against clean V2 and candidate exports.

**Target Platform**: Chromium on a shared tablet; reference viewport 768 × 1024 CSS px portrait, 100% zoom.

**Project Type**: Single-page static web prototype (`frontend/`), with a build that assembles a version-comparison site (`scripts/build.mjs`).

**Performance Goals**: N/A. Revised SC-403 checks the visible label state before and after acknowledgment.

**Constraints**:
- Contrast: ≥ 7:1 minimum, ≥ 8:1 target.
- Label size: ≥ 14 px minimum, ≥ 16 px target.
- No clipping and no horizontal scroll at 768 px.
- Must not rely on hue.
- Both seeded rows stay in the starting viewport.
- No change to the domain rules.

**Scale/Scope**: Two seeded open rows, one list component, three label treatments.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Result |
|---|---|---|
| I. Sprint Scope Only | The change is limited to the Open repairs list presentation per the 004 spec. No night mode, theming or other screens are changed (spec Assumptions). | PASS |
| II. Traceability | FR-028–030 map to REQ-05/REQ-07 (G1.3.2, G1.3.5), with evidence from A4-CR-4 and T1-L85. Every task and code comment will name its FR/REQ. | PASS |
| III. Mock data | No backend; uses the seeded fixture and the demo clock. | PASS |
| IV. Floor-First Simplicity | The change improves at-a-glance reading at the press. Nothing new blocks isolation or repair. | PASS |
| V. Safety Before Uptime | Lockout is made more conspicuous. FR-012–015 and FR-020–024 gates are not touched. | PASS |
| VI. Preserve Conflicts | C-2 and the other 003 conflicts are untouched. The spec records the wording change from "Not acknowledged" to "Handover overdue" in the list as a user decision. | PASS |
| Workflow: spec before behavior | The spec was reviewed and amended (FR-029 wording) before this plan. | PASS |

**Post-design re-check**: PASS. Design only adds a pure read-only selector, CSS and a frozen baseline copy. No principle is affected.

## Project Structure

### Documentation (this feature)

```text
specs/004-cr4-status-legibility/
├── spec.md
├── plan.md              # this file
├── research.md          # Phase 0
├── data-model.md        # Phase 1 (presentation model only; no new data)
├── quickstart.md        # Phase 1 validation guide (fixture, DevTools, grayscale, acknowledgment browser check)
├── contracts/ui.md      # Phase 1 list-row contract
├── checklists/requirements.md
└── tasks.md             # /speckit-tasks (not created here)
```

### Source Code (repository root)

```text
frontend/
├── domain.js            # + listRow(s, e): pure label selector (FR-028/029); existing rules untouched
├── app.js               # list markup uses listRow; status/overdue labels on their own wrapping line
└── styles.css           # label tokens + three treatments, 16 px, wrap-safe row layout (FR-028–030)

versions/v2/             # NEW frozen V2 baseline (copy of frontend/ at 816cdef) + checksums.json
scripts/build.mjs        # verify v1 + v2 checksums; dist/v1, dist/v2 (frozen), dist/candidate (frontend/)
scripts/prepare-pages.mjs# message update only
tests/
├── domain.test.js       # unchanged; must still pass (SC-404)
└── cr4-legibility.test.js # NEW: fixture labels, CSS token contrast ≥ 8:1, font-size ≥ 16 px

docs/cr4-change-map.md   # NEW: FR ↔ REQ ↔ code ↔ check map; manual measurement record template
```

**Structure Decision**: Keep the existing single static frontend. Earlier specs and `versions/v1` remain frozen. Files under `specs/001–003` are not touched.

## Complexity Tracking

No constitution violations. The only addition beyond the list itself is the frozen V2 baseline. AC-1 to AC-3 require "the same browser, viewport, zoom, and fixture on both versions", and a frozen baseline is the simplest repeatable way to serve V2 next to the candidate.
