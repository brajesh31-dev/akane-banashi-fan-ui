# Story Cue Sequencer — actual native DOM contract

Read the [standalone markup](index.html), [script](story-cue-sequencer.js) and [style](story-cue-sequencer.css). The immediately invoked closure requires its own named DOM; it is not a custom element, importable component class or exported event bus.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#seconds` | `HTMLInputElement` | read on Apply | number1–120 initial12 |
| `#apply` | `HTMLButtonElement` | click | Validate and commit chosen duration |
| `#earlier` | `HTMLButtonElement` | click | Move earlier disabled at start |
| `#later` | `HTMLButtonElement` | click | Move later disabled at end |
| `#undo` | `HTMLButtonElement` | click | Restore edit history |
| `#start` | `HTMLButtonElement` | click | Manual preview starts first |
| `#next` | `HTMLButtonElement` | click | Manual next disabled stopped or last |
| `#stop` | `HTMLButtonElement` | click | Stop manual preview |
| `#cues` | `HTMLDivElement` | generated button click | Select named cue |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#summary` | `HTMLSpanElement` | Total seconds · 4 CUES |
| `#cues` | `HTMLDivElement` | Ordered named buttons, durations and pressed state |
| `#stage` | `HTMLDivElement` | Selected or preview cue visual |
| `#clock` | `HTMLDivElement` | Preview stopped or cumulative previous seconds and cue duration |
| `#status` | `HTMLParagraphElement` | Invalid duration, move and undo feedback |

## State and transitions

Four fixed local cue IDs ordered initially Greeting, Set the scene, Comic turn, Closing bow; durations 12,20,15,8 seconds, chosen first and preview stopped. Selecting a named cue updates chosen index and re-renders, restoring focus to its current card position. Earlier/later swap selected cue with adjacent item, disabled at ends. Apply commits integer duration 1–120 only; invalid shows Enter 1–120 seconds and leaves model. Successful reorder/duration edits snapshot order, durations, chosen and stop preview. Undo restores last edit, stops preview, and disables when empty. Start chooses index zero; Next advances one manually and disables when stopped or last. Clock is sum of durations of previous ordered cues plus current label and duration; Stop resets preview index to -1. No elapsed timer, sound, speech or automatic progression. Selecting while preview runs changes chosen for editing, current manual preview remains at its prior step until stopped or edit.

Use native input/change/click or actual field read on explicit action, as described above. Setting a property without the corresponding event does not run the listener. Generated buttons are addressed by accessible name or actual selector. No custom events, form-associated API, persistence, playback or external request. [Declarations](types/component.d.ts) model compatible DOM references and observed values only, not exports from production JS. [Contract](contracts/component.json) and [fixture](tests/fixtures/scenario.json) are source-derived.

Fictional local visual rehearsal model; no copied performance, script or protected dialogue, no recording, voice, music, sound, actual bookings or timing service. CSS hardcodes assets/story-cue-sequencer.webp for stage/card crops; hold source-only, no stripping or rebuilding artwork.
