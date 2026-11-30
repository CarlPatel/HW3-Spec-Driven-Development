# UI contract: Open repairs list row (CR-4)

This contract applies only to rows in the machine list when the **Open repairs** tab is selected. The **All machines** tab renders open machines with the same row markup and is checked for no regression. Other views keep their 003 contract (`specs/003-v2-record-integrity/contracts/ui.md`).

## Domain

`listRow(s, e) → {status, statusKind, overdue, handoverText}`. This function is pure and has no side effects. See [data-model.md](../data-model.md).

## Row content and order

1. Row button (whole header area), with the same `data-action="select"` and `data-machine` as before. Tapping it opens the machine view (NC-2).
   - Machine name and nickname/line (unchanged).
2. **Label line** (wraps):
   - Status label: text `status`, class `status-label status-open` or `status-label status-locked`. Locked uses a padlock SVG (`aria-hidden`).
   - When `overdue`: overdue label with text `Handover overdue`, class `overdue-label`, and a warning-triangle SVG (`aria-hidden`).
3. Next action text (FR-011, unchanged content).
4. Shift of latest entry · latest technician (FR-011, unchanged content).
5. When not `overdue`: acknowledgment state as secondary text, using `handoverText` (FR-011).

The row's left-border highlight MAY remain as an extra cue. It is never the only overdue signal.

## Visual tokens (CSS custom properties on `:root`)

| Token | Value |
|---|---|
| `--status-open-fg` / `--status-open-bg` / `--status-open-border` | `#14302a` / `#ffffff` / `#14302a` |
| `--status-locked-fg` / `--status-locked-bg` | `#ffffff` / `#5c1a0b` |
| `--overdue-fg` / `--overdue-bg` / `--overdue-border` | `#3d2400` / `#fff3d6` / `#3d2400` |

## Label rules

- 16 px, weight 700.
- Each label has an opaque background.
- `white-space: normal`, and labels wrap.
- No fixed width and no `overflow: hidden`.

## Invariants

- The text alone identifies Open or Locked out, and identifies an overdue handover (grayscale-safe).
- A locked-out, overdue row shows both labels at the same time.
- No horizontal scroll at a 768 px viewport width.
- Machine view, pending closeout, history badges and every domain mutation are unchanged.
