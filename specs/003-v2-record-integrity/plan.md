# Implementation plan — living spec 003 (V2 + A4-CR-4)

Input: [spec.md](spec.md), the consolidated current spec. V1 baseline `bef8e6c`. V2 refinements
F-01–F-05 were implemented on 2026-11-18. Change request A4-CR-4 was revised into the spec on
2026-11-29 (REQ-10, FR-010/011/017/028, SC-005/008, §6A AC-1–AC-3).

## Technical context
Dependency-free browser JavaScript/HTML/CSS with Node 20+ checks (local Node 24 provides a
built-in `WebSocket`, used by the A4 visual-check script). State is memory-only mock data, and no
runtime packages are added. One domain module (`frontend/domain.js`) guards transitions and
derives labels. `frontend/app.js` renders a single static page, and `frontend/styles.css` holds
all presentation.

## Constitution gate
- **V2 (F-01–F-05)**: PASS. The revised spec preceded behavior, REQ/goal/evidence links are kept,
  the prototype stays mock-only, no blocking form comes before capture, safety evidence is
  checked at handover, release and close, and C-2 and unconfirmed stakeholder policy remain
  explicit. Post-implementation recheck: PASS.
- **A4-CR-4**:
  - I Sprint scope: PASS. REQ-10 is in the authoritative 003 spec before any code changes.
    *Note:* the constitution's wording "REQ-01 to REQ-09" and `docs/goal-model.md` do not yet
    name REQ-10. T029 records REQ-10 in the goal model. A constitution PATCH amendment is left
    for the user to decide (see Open decisions).
  - II Traceability: PARTIAL. REQ-10 links to goals G1.3.2, G1.3.5 and G2.1, and to change
    request A4-CR-4. No transcript line (T#-L#) exists for it, and this stays visible.
  - III Mock data: PASS (presentation only).
  - IV Floor-first: PASS. No new input is added, and larger labels serve gloved, glanced use.
  - V Safety before uptime: PASS. Lockout and release gates are untouched, and the change makes
    "Locked out" harder to misread.
  - VI Conflicts: PASS. C-2 and P-1 are unchanged, and A-1–A-3 stay open in spec §13.

## Design

### V2 (implemented; retained)
- F-01: `sourceDecisions[]`, a complete historical lock validator with phase-specific gates.
- F-02: production chronology is checked against release and removal. New stops open only
  after production resumes.
- F-03: `activeFor` vs. `openRecords` selectors, predecessor links, and a Pending closeout UI.
- F-04: the obligation comes from `stoppedAt` < dated shift start. Each acknowledgment stores
  a critical isolation fingerprint and earlier snapshots stay intact. Notes don't affect the
  obligation.
- F-05: a chronological operating-window scan finds the first fully uninterrupted eligible shift.
  All earlier unknown or matching stops affect the classification, independent of closure.

### A4-CR-4 (to implement)
Presentation only. No change to how status, obligation, deadline, handover, release or
isolation are derived (FR-028 closing paragraph).

1. **Vocabulary in the domain (FR-010, FR-011, FR-017).**
   - `handover().label` changes from `'Not acknowledged'` to `'Handover overdue'`. The
     `overdue` flag and the 30-minute rule are unchanged.
   - The repair-status function moves from `app.js` into `domain.js` as an exported
     `repairStatus(e)`, with no semantic change. It returns "Running", "Open", "Locked out",
     "Awaiting closeout" or "Handled", so the US5 fixture can be unit-tested.
   - The Pending closeout row text becomes "Closeout · Handover overdue".
2. **Open repairs row (FR-011, FR-028).** Each machine row keeps one `<button>` that opens the
   repair. Inside it go two separate, always-visible text labels:
   - `.row-status` with a state modifier (`is-open`, `is-locked`, `is-closeout`);
   - `.row-handover` with a modifier for each acknowledgment state, including `is-overdue`.

   The row keeps machine name, nickname and line, shift of latest entry, latest technician and
   next action. Screen readers get "Repair status:" and "Handover:" prefixes in visually hidden
   text. The "All machines" tab reuses the same row markup.
3. **Styling (FR-028 items 1–4).**
   - Label colors are defined as `:root` tokens. Labels are 16 CSS px (the target) and bold.
   - Every label pair is chosen for at least 8:1 contrast (the target; the floor is 7:1) on
     every row background it can sit on: default `#f8faf6`, selected `#fff`, and overdue row.
   - States differ by luminance and shape, never hue alone:
     - "Locked out" is a dark solid fill with light text;
     - "Open" and "Awaiting closeout" are light fills with a dark outline (solid vs. dashed);
     - "Handover overdue" has dark text, a heavy border and heavier weight;
     - other acknowledgment states are plain dark text.
   - The existing overdue row left border stays as a secondary cue.
   - The row header uses `flex-wrap: wrap` so labels wrap instead of clipping. At 768 px the
     `max-width: 1100px` layout applies (aside 260 px). This is checked explicitly, including
     the Press 12 locked-out and overdue row.
4. **Baseline for comparison (§6A shared setup).** Before any A4 code change, the current V2
   `frontend/` is copied into `versions/v2-baseline/frontend/` with `checksums.json`.
   `scripts/build.mjs` verifies those bytes, as it does for V1, and emits `dist/v2-baseline/`
   next to `dist/v1/` and `dist/v2/` (the candidate). The comparison index links all three.
   Baseline and candidate are then served by the same server and opened in the same browser,
   viewport and zoom. (Git is used only to stage and commit, so the baseline is not
   reconstructed from history.)

## Verification design
- **Unit (automated, `npm test`)**:
  - Update the existing F-04 assertion `'Not acknowledged'` → `'Handover overdue'`. This one
    test expectation is changed deliberately and will be reported.
  - Add a §6A fixture test. `createState()` at 06:10: Molder 8 is `Open`, Press 12 is
    `Locked out`, and neither is overdue. Advance 15 minutes twice to 06:40: both read
    `Handover overdue` and both statuses are unchanged.
  - Add an "Awaiting closeout" status case, and a check that the label at 06:29 is still
    "Awaiting acknowledgment".
- **Contrast pre-check (automated, `tests/contrast.test.js`)**: parse the `:root` label tokens
  and row backgrounds in `styles.css` and compute WCAG ratios. Fail below 7:1 and report any
  pair below 8:1. This guards regressions and does not replace AC-1.
- **Visual check (scripted Chromium, `scripts/a4-visual-check.mjs`)**:
  - Launch local headless Chrome over the DevTools Protocol, with no packages: 768 × 1024 CSS
    px, device scale factor 1, 100% zoom.
  - Run for baseline and candidate in both fixture states. For each label, record the computed
    text color, effective background, font size, contrast, and whether it is clipped
    (`scrollWidth > clientWidth`). Also record page horizontal overflow.
  - Take screenshots normally and under `Emulation.setEmulatedVisionDeficiency('achromatopsia')`.
  - Output goes to `docs/a4-evidence/`.
- **Manual AC-1 / AC-2** in Chromium DevTools at 768 × 1024, following §6A exactly, recorded
  unrounded in `docs/a4-evidence/`. The scripted results are cross-checked, not substituted.
- **AC-3 (human)**: prepare the protocol, view set, randomized trial-order sheet and recording
  template. The timed tablet walkthrough with two participants wearing tinted glasses cannot be
  run by the agent. It stays **outstanding** and is not marked satisfied.
- **Regression**: all existing domain tests pass. `npm run build` verifies the V1 and
  V2-baseline checksums. US5-4 confirms the handover and release workflow is reachable and
  unchanged.

## Structure
`frontend/domain.js`, `frontend/app.js`, `frontend/styles.css`; `tests/domain.test.js`,
`tests/contrast.test.js`; `scripts/build.mjs`, `scripts/a4-visual-check.mjs`;
`versions/v2-baseline/`; `docs/a4-evidence/`. `versions/v1/` stays frozen. The root
`traceability.md` is user-supplied and stays immutable. A4 traceability goes in
`docs/traceability-v2.md` and `docs/v2-change-map.md`.

## Open decisions (user)
- Whether to amend the constitution's "REQ-01 to REQ-09" wording to include REQ-10 (PATCH).
- Whether the frozen baseline should be named `v2-baseline` (as planned) or something else.

## Workflow provenance
Spec Kit artifact format, in the order spec → plan → tasks → implement. These artifacts were
generated directly; no slash-command runner was used. No extension hooks are registered.
