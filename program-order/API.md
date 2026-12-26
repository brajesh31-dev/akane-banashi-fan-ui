# Program Order — actual native DOM contract

Read the [standalone markup](index.html), [script](program-order.js) and [style](program-order.css). The immediately invoked closure requires its own named DOM; it is not a custom element, importable component class or exported event bus.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#rotate` | `HTMLButtonElement` | click | Move first to end |
| `#reverse` | `HTMLButtonElement` | click | Reverse entire current order |
| `#reset` | `HTMLButtonElement` | click | Restore initial order |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#order` | `HTMLOListElement` | Ordered li elements |
| `#summary` | `HTMLSpanElement` | First title + FIRST |

## State and transitions

Fixed initial Welcome, Paper fan tale, Interlude, Farewell. Rotate moves first to end. Reverse reverses the entire current list, not merely swapping first and last acts; each item remains unique. Reset restores original array. Render ordered list of literal titles and summary first title FIRST. No editing, scheduling, export or saved program.

Use native input/change/click or actual field read on explicit action, as described above. Setting a property without the corresponding event does not run the listener. Generated buttons are addressed by accessible name or actual selector. No custom events, form-associated API, persistence, playback or external request. [Declarations](types/component.d.ts) model compatible DOM references and observed values only, not exports from production JS. [Contract](contracts/component.json) and [fixture](tests/fixtures/scenario.json) are source-derived.

Fictional original sample program names, no real performance schedule, booking, narration or sound.
