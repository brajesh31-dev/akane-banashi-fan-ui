# Pause Marker — actual native DOM contract

Read the [standalone markup](index.html), [script](pause-marker.js) and [style](pause-marker.css). The immediately invoked closure requires its own named DOM; it is not a custom element, importable component class or exported event bus.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#line` | `HTMLDivElement` | generated button click | Six token markers |
| `#pause` | `HTMLInputElement` | input | 1–5 seconds default2 |
| `#reset` | `HTMLButtonElement` | click | Clear all marks only |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#line` | `HTMLDivElement` | Six native buttons with aria-pressed and marked bar |
| `#summary` | `HTMLSpanElement` | 3 + selected count × pause SEC ESTIMATE |

## State and transitions

Fixed six original generic text-token buttons, local Set of marked indices initially empty. Button toggles position, sets aria-pressed and appends visual bar to marked token text. Native pause range 1–5 default2 seconds; summary = 3 baseline + mark count * slider value SEC ESTIMATE. Estimate is a toy arithmetic value, not real passage length or measured speech. Reset clears marks only, preserves slider; redraw updates existing buttons, no automatic playback or sound.

Use native input/change/click or actual field read on explicit action, as described above. Setting a property without the corresponding event does not run the listener. Generated buttons are addressed by accessible name or actual selector. No custom events, form-associated API, persistence, playback or external request. [Declarations](types/component.d.ts) model compatible DOM references and observed values only, not exports from production JS. [Contract](contracts/component.json) and [fixture](tests/fixtures/scenario.json) are source-derived.

Invented local visual text-marker toy; no recording, sound, audio synthesis, voice, timing medical/actual performance assessment or external actions.
