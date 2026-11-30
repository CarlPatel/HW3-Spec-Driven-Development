# Research: CR-4 status legibility

No NEEDS CLARIFICATION items remained after spec review. This file records the design decisions and the baseline measurements.

## R-1 Baseline problem (V2 at 816cdef)

The Open repairs list (`frontend/app.js` machine list, `frontend/styles.css` `.badge`) has these problems:

- "Open" and "Locked out" share the same `warn` badge: `#89601d` on `#fbefd1`, **4.89:1**, **9 px**. Only the word differs.
- The overdue cue is the "Not acknowledged" badge: `danger` `#994321` on `#f8e3d7`, **5.34:1**, 9 px. It is backed by a 4 px orange left border, so the highlight is hue-only.
- Both badges are warm tints of similar lightness. Under grayscale they become near-identical grey boxes, which explains "blur together".
- At 768 px the `max-width:1100px` rule keeps a 260 px sidebar, so the list column is ≈ 192 px inside a row. The status badge shares a flex line with the machine name.

Fixture verified in Node against `D.createState()`:

| Time | Molder 8 | Press 12 |
|---|---|---|
| 06:10 | Open, Awaiting acknowledgment, not overdue | Locked out, Awaiting acknowledgment, not overdue |
| 06:40 | Open, overdue | Locked out, overdue |

## R-2 Non-hue differentiation

- **Decision**: Use three treatments that differ in lightness polarity, border style and icon, as well as wording.
  - **Open** (and other non-locked statuses such as Awaiting closeout): dark text on white, with a 2 px **solid** dark outline.
  - **Locked out**: **inverted**, meaning white text on a solid very dark fill, with a padlock icon.
  - **Handover overdue**: dark text on a pale fill, with a 2 px **dashed** dark outline and a warning-triangle icon.
- **Rationale**: In grayscale, a filled dark block next to an outlined light block is the strongest at-a-glance contrast available. The dashed border and triangle keep the overdue cue distinct from Open even though both are light. The text alone still carries the meaning (AC-2).
- **Icons**: inline SVG with `aria-hidden="true"`, not emoji. Emoji render in colour and differently on each platform.
- **Alternatives considered**: hue-only colour changes (rejected because the CR requires no reliance on hue); a separate column per state (rejected because 192 px is too narrow); a whole-row background tint for overdue (rejected because it changes the effective background under every label and fails AC-1 risk analysis).

## R-3 Colours (WCAG relative-luminance contrast, unrounded)

| Label | Text | Background | Ratio |
|---|---|---|---|
| Open | `#14302a` | `#ffffff` | 14.13:1 |
| Locked out | `#ffffff` | `#5c1a0b` | 13.06:1 |
| Handover overdue | `#3d2400` | `#fff3d6` | 13.13:1 |

All three exceed the 8:1 target. Each label has its own opaque background, so the "effective background" is the label fill regardless of row state (selected or unselected). The colours become CSS custom properties so that the automated test can read and verify them.

## R-4 Size and layout

- **Decision**: Labels are 16 px, weight 700, and line-height ≥ 1.25. They are placed on their own line under the machine name in a `flex-wrap: wrap` container with `gap`. `min-width: 0` and `overflow-wrap: anywhere` act as a last resort, and `white-space: normal` is set.
- **Rationale**: This meets the AC-2 target. At ≈ 192 px, "Handover overdue" with its icon (≈ 170 px) fits on one line, and "Locked out" plus the overdue cue wrap to two lines without clipping. Wrapping is explicitly allowed. The two seeded rows remain well within 1024 px of height.
- The FR-011 shift/technician line and next action keep their current text and order. Their size is not reduced.

## R-5 Overdue wording

- **Decision**: The list shows **"Handover overdue"**. The spec allows an optional "· not acknowledged" suffix, but it is not used.
- **Rationale**: This is the shortest wording that satisfies amended FR-029, and it lowers wrap pressure in the narrow column. When not overdue, the row keeps the existing FR-011 acknowledgment text (Awaiting acknowledgment / Acknowledged / Reacknowledgment required) as plain secondary text.
- `D.handover().label` is not changed, so the machine view and pending closeout keep "Not acknowledged" (out of scope per the spec Assumptions).

## R-6 Where the label mapping lives

- **Decision**: Add a pure `listRow(s, e)` selector to `frontend/domain.js`. It derives `{status, statusKind, handoverText, overdue}` from the existing `activeLocks`, `handover` and `firstGoodAt` values. `app.js` uses it.
- **Rationale**: This makes FR-028/029 testable in Node without a DOM, and it computes nothing new. The `status` helper in `app.js` stays in place for the other views.

## R-7 Comparison baseline

- **Decision**: Copy `frontend/` at commit 816cdef into `versions/v2/frontend/`, with `checksums.json` (sha256, the same format as v1). `build.mjs` verifies both frozen versions and emits:
  - `dist/v1` (frozen V1)
  - `dist/v2` (frozen V2 baseline)
  - `dist/candidate` (the working `frontend/`, CR-4)
- **Rationale**: The ACs compare "V2 or candidate" under identical conditions. This mirrors the existing V1 freeze pattern.
- **Alternative**: check out the old commit for each test. Rejected because branch switching is prohibited and it is error-prone for participants.

## R-8 Tooling note

PowerShell (`pwsh`) is not installed, so `setup-plan.ps1` and `resolve-template.ps1` were not run. The core templates were applied directly, because no presets, overrides or extensions exist. `.specify/extensions.yml` does not exist, so there are no hooks.
