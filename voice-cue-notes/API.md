# Voice Cue Notes — actual native DOM contract

Read the [standalone markup](index.html), [script](voice-cue-notes.js) and [style](voice-cue-notes.css). The immediately invoked closure requires its own named DOM; it is not a custom element, importable component class or exported event bus.

| Native selector | DOM type | Actual trigger | Meaning |
| --- | --- | --- | --- |
| `#title` | `HTMLInputElement` | read on Add | Title default Greeting |
| `#note` | `HTMLTextAreaElement` | read on Add | Note default Warm welcome |
| `#add` | `HTMLButtonElement` | click | Trim validate and append |
| `#export` | `HTMLButtonElement` | click | Local cue-notes.txt |
| `#notes` | `HTMLDivElement` | generated click | Remove captured note row |

| Output | Type | Actual observation |
| --- | --- | --- |
| `#notes` | `HTMLDivElement` | Cards with literal title and note |
| `#summary` | `HTMLSpanElement` | n NOTES |
| `#status` | `HTMLParagraphElement` | Blank error Enter cue and note |

## State and transitions

Local array initially empty. Add reads title and note, trims both; blank either causes Enter cue and note status, no append. Nonempty appends {t,n}, duplicates allowed, fields are not cleared. Render cards with literal title/note and Remove title button, removal splices captured row. No actual edit existing row; use remove/recreate. Download current rows as cue-notes.txt, one title: note joined by newline, text/plain Blob. String branch adds no extra newline, empty list exports empty string. Object URL revoked after 1 second. No voice recording, playback, speech synthesis or send.

Use native input/change/click or actual field read on explicit action, as described above. Setting a property without the corresponding event does not run the listener. Generated buttons are addressed by accessible name or actual selector. No custom events, form-associated API, persistence, playback or external request. [Declarations](types/component.d.ts) model compatible DOM references and observed values only, not exports from production JS. [Contract](contracts/component.json) and [fixture](tests/fixtures/scenario.json) are source-derived.

Original fictional written rehearsal notes only; no protected text, private notes, recording, audio, MIDI, voice or external transmission. Review local downloaded text before sharing.
