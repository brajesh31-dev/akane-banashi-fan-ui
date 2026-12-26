# Story Beat Cards — actual native DOM contract

Read the [standalone markup](index.html), [script](story-beat-cards.js) and [style](story-beat-cards.css). The immediately invoked closure requires its own named DOM; it is not a custom element, importable component class or exported event bus.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#part` | `HTMLSelectElement` | read on Save/Clear | Beginning/Middle/Ending |
| `#line` | `HTMLTextAreaElement` | read on Save | maxlength100 |
| `#save` | `HTMLButtonElement` | click | Trim and overwrite selected |
| `#clear` | `HTMLButtonElement` | click | Clear selected stored text |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#beats` | `HTMLDivElement` | Three .card labels and literal text or Blank |
| `#summary` | `HTMLSpanElement` | n/3 WRITTEN |

## State and transitions

Three fixed slots Beginning/Middle/Ending; initially first has local fictional text, others empty. Select native category, textarea maxlength100. Save trims current textarea and stores it at selectedIndex, overwriting existing field including blank. Clear sets selected card to empty but does not clear textarea. Render three cards labeled by part, value or Blank, and count truthy stored parts /3 WRITTEN. Part selection alone does not populate textarea or commit. No drag/reorder, undo, download, dialogue source or persistent save. Use original generic synthetic text only.

Use native input/change/click or actual field read on explicit action, as described above. Setting a property without the corresponding event does not run the listener. Generated buttons are addressed by accessible name or actual selector. No custom events, form-associated API, persistence, playback or external request. [Declarations](types/component.d.ts) model compatible DOM references and observed values only, not exports from production JS. [Contract](contracts/component.json) and [fixture](tests/fixtures/scenario.json) are source-derived.

Fictional original written sample only; no protected script, copied dialogue, private notes or external communication.
