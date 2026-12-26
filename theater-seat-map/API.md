# Theater Seat Map — actual native DOM API

[Markup](index.html), [runtime](theater-seat-map.js), [style](theater-seat-map.css). The immediately invoked script requires compatible named DOM and one document; neither a custom element nor exported class.

| Native selector | DOM type | Trigger | Actual behavior |
| --- | --- | --- | --- |
| `#seats` | `HTMLDivElement` | generated click | Available numbered seats, reserved 4 and8 disabled |
| `#clear` | `HTMLButtonElement` | click | Clear selected set |

| Output | Native type | Observed state |
| --- | --- | --- |
| `#seats` | `HTMLDivElement` | 12 toggle buttons with pressed and disabled states |
| `#summary` | `HTMLSpanElement` | n SELECTED |

## State transitions

Twelve numbered native buttons; reserved zero-based indices3 and7 correspond to displayed seats4 and8 disabled. Selected Set starts empty. Available seat click toggles membership, draw sets all aria-pressed values and n SELECTED summary. Clear empties chosen Set, preserves reserved buttons. Reserved guard is native disabled attribute (do not bypass direct handler). No seat allocation or real reservations.

Programmatic property assignment alone does not dispatch native input/change; use actual normal controls. Generated button actions are addressed by actual selector or name. No custom events, runtime exports, form association, network service, playback, persistence. [DOM declarations](types/component.d.ts) describe observed state, not executable API; [contract data](contracts/component.json) and [fixture](tests/fixtures/scenario.json) specify actual state.

Fictional local seat map only; no real venue access, booking, payment, safe capacity or reservation.
