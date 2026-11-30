# Data Model: CR-4

**No stored data changes.** Events, locks, acknowledgments and shift rules are those defined in 002 (FR-010–FR-017) and 003 (FR-021–FR-027), and they are unchanged.

## Derived presentation value: `ListRow` (new, read-only)

`listRow(s, e)` is derived for each open event shown in the Open repairs list. It is a pure value and is never stored.

| Field | Type | Derivation | Requirement |
|---|---|---|---|
| `status` | `'Open' \| 'Locked out' \| 'Awaiting closeout'` | Same precedence as the existing list: active lock → `Locked out`; else first good part recorded → `Awaiting closeout`; else `Open` | FR-028 (values from FR-010) |
| `statusKind` | `'locked' \| 'open'` | `locked` iff `status === 'Locked out'` | FR-028 (selects the non-hue treatment) |
| `overdue` | boolean | `handover(s, e).overdue` (FR-025 rule, unchanged) | FR-029 |
| `handoverText` | string | `'Handover overdue'` if `overdue`, else the existing `handover(s, e).label` | FR-029, FR-011 |

### State combinations (both fixture times)

| Fixture | Row | status / statusKind | overdue | handoverText |
|---|---|---|---|---|
| 06:10 | Molder 8 | Open / open | false | Awaiting acknowledgment |
| 06:10 | Press 12 | Locked out / locked | false | Awaiting acknowledgment |
| 06:40 | Molder 8 | Open / open | true | Handover overdue |
| 06:40 | Press 12 | Locked out / locked | true | Handover overdue |
| 06:40 after acknowledgment | Press 12 | Locked out / locked | false | Acknowledged |

`status` and `overdue` are independent. Acknowledging the handover never changes `status`, and lock actions never change `overdue` except through the existing FR-025 reacknowledgment rule.
