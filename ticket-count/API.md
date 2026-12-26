# Ticket Count — actual native DOM API

[Markup](index.html), [runtime](ticket-count.js), [style](ticket-count.css). The immediately invoked script requires compatible named DOM and one document; neither a custom element nor exported class.

| Native selector | DOM type | Trigger | Actual behavior |
| --- | --- | --- | --- |
| `#capacity` | `HTMLInputElement` | input | 1–300 default100 |
| `#reserved` | `HTMLInputElement` | input | 0–300 default24 |
| `#walk` | `HTMLInputElement` | input | 0–300 default15 |

| Output | Native type | Observed state |
| --- | --- | --- |
| `#result` | `HTMLDivElement` | Number string, Over capacity or — |
| `#summary` | `HTMLSpanElement` | LIVE RESULT or INVALID |
| `#status` | `HTMLParagraphElement` | Sample planning no ticket purchase or limits |

## State transitions

Native whole numbers capacity1–300 default100, reserved0–300 default24, walk0–300 default15. Valid capacity>=reserved+walk yields difference including zero, else Over capacity. Summary LIVE RESULT even valid over capacity; invalid integer/bounds gives — and INVALID/status guidance. Empty reserved/walk coerces zero, empty capacity invalid. No checkout, storage or external service.

Programmatic property assignment alone does not dispatch native input/change; use actual normal controls. Generated button actions are addressed by actual selector or name. No custom events, runtime exports, form association, network service, playback, persistence. [DOM declarations](types/component.d.ts) describe observed state, not executable API; [contract data](contracts/component.json) and [fixture](tests/fixtures/scenario.json) specify actual state.

Fictional arithmetic only, not real ticket purchase, venue compliance, occupancy safety or reservation.
