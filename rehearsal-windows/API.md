# Rehearsal Windows — actual native DOM contract

Read the [standalone markup](index.html), [script](rehearsal-windows.js) and [style](rehearsal-windows.css). The immediately invoked closure requires its own named DOM; it is not a custom element, importable component class or exported event bus.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#slots` | `HTMLDivElement` | generated button click | Performer 1 or 2 plus slot toggles one set |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#windows` | `HTMLDivElement` | Common time cards in fixed order |
| `#summary` | `HTMLSpanElement` | n COMMON |

## State and transitions

Fixed ordered slots 09:00,11:00,14:00,16:00. Two local Sets initially performer1 [09:00,14:00], performer2 [11:00,14:00]. Each named button toggles membership of its own performer/slot, updates its aria-pressed without rebuilding input controls; draw computes intersection in original times order, replaces only common cards. Summary n COMMON. No real day, timezone, booking, participant contact, send or persistent data.

Use native input/change/click or actual field read on explicit action, as described above. Setting a property without the corresponding event does not run the listener. Generated buttons are addressed by accessible name or actual selector. No custom events, form-associated API, persistence, playback or external request. [Declarations](types/component.d.ts) model compatible DOM references and observed values only, not exports from production JS. [Contract](contracts/component.json) and [fixture](tests/fixtures/scenario.json) are source-derived.

Fictional availability puzzle, not actual availability, appointment scheduling or real people.
