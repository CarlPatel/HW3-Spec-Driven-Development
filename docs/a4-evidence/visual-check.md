# A4-CR-4 scripted visual check (candidate only)

Generated 2026-11-29T23:53:03.780Z by `node scripts/a4-visual-check.mjs`. Browser: Chrome/158.0.8127.38. Viewport 768 × 1024 CSS px, DPR 1, zoom 100%.

> Baseline values are not measured here; they come from the group's shared V2 baseline (separately deployed v2 branch).
> Script evidence only. AC-1 and AC-2 still require the manual DevTools inspection in spec §6A; AC-3 is the revised browser check (group runner docs/a4/check-ac3.mjs).

| State | Machine | Label | Text | Font px | Weight | Text colour | Effective background | Contrast | Clipped | In viewport |
|---|---|---|---|---|---|---|---|---|---|---|
| 06:10 | Press 12 | status | Locked out | 16 | 700 | rgb(255, 255, 255) | rgb(17, 27, 23) | 17.603:1 | no | yes |
| 06:10 | Press 12 | handover | Awaiting acknowledgment | 16 | 600 | rgb(43, 58, 51) | rgb(255, 255, 255) | 11.961:1 | no | yes |
| 06:10 | Molder 8 | status | Open | 16 | 700 | rgb(17, 27, 23) | rgb(255, 255, 255) | 17.603:1 | no | yes |
| 06:10 | Molder 8 | handover | Awaiting acknowledgment | 16 | 600 | rgb(43, 58, 51) | rgb(255, 255, 255) | 11.961:1 | no | yes |
| 06:40 | Press 12 | status | Locked out | 16 | 700 | rgb(255, 255, 255) | rgb(17, 27, 23) | 17.603:1 | no | yes |
| 06:40 | Press 12 | handover | Handover overdue | 16 | 800 | rgb(90, 21, 5) | rgb(255, 244, 239) | 12.588:1 | no | yes |
| 06:40 | Molder 8 | status | Open | 16 | 700 | rgb(17, 27, 23) | rgb(255, 255, 255) | 17.603:1 | no | yes |
| 06:40 | Molder 8 | handover | Handover overdue | 16 | 800 | rgb(90, 21, 5) | rgb(255, 244, 239) | 12.588:1 | no | yes |

Horizontal page scroll: 06:10 no, 06:40 no.
Press 12 opened at 06:40: heading "Press 12 Red Fox", next action "Inspect pressure drop; electrical isolation still needed", acknowledge button present, release section present.

Script checks: 45/45 pass.

Screenshots: [open-repairs-0610.png](open-repairs-0610.png), [open-repairs-0610-achromatopsia.png](open-repairs-0610-achromatopsia.png), [open-repairs-0640.png](open-repairs-0640.png), [open-repairs-0640-achromatopsia.png](open-repairs-0640-achromatopsia.png), [press12-opened-0640.png](press12-opened-0640.png)
