# Cue Duration — actual native DOM contract

Read the [standalone markup](index.html), [script](cue-duration.js) and [style](cue-duration.css). The immediately invoked closure requires its own named DOM; it is not a custom element, importable component class or exported event bus.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#length` | `HTMLInputElement` | input | Seconds per cue 1–600 default45 |
| `#count` | `HTMLInputElement` | input | Repetitions1–20 default4 |
| `#pause` | `HTMLInputElement` | input | Interlude0–120 default10 |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#summary` | `HTMLSpanElement` | LIVE RESULT or INVALID |
| `#result` | `HTMLDivElement` | Calculated seconds or — |
| `#status` | `HTMLParagraphElement` | Limits or interludes explanation |

## State and transitions

On native input, read numeric length 1–600, count1–20, interlude0–120; each must be integer in range. Valid result length*count + pause*(count-1) seconds, so pauses occur only between repetitions. Initial45*4+10*3 =210. Invalid result —, summary INVALID and status guidance; valid LIVE RESULT and fixed status. Numeric coercion means an empty pause becomes zero, while empty positive length/count invalid. No timer, playback, external or persistent state.

Use native input/change/click or actual field read on explicit action, as described above. Setting a property without the corresponding event does not run the listener. Generated buttons are addressed by accessible name or actual selector. No custom events, form-associated API, persistence, playback or external request. [Declarations](types/component.d.ts) model compatible DOM references and observed values only, not exports from production JS. [Contract](contracts/component.json) and [fixture](tests/fixtures/scenario.json) are source-derived.

Fictional arithmetic, not actual performance timing, sound, real schedule or playback.
