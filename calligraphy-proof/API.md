# Calligraphy Proof: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#letter` | Native text maxlength25, input; raw value mirrored. |
| `#spacing` | Range0–8 default2, input. |
| `#vertical` | Checkbox, input handler on click. |
| `#proof` | textContent and inline letterSpacing/writingMode. |
| `#summary` | JS .length + CHARACTERS, #status unused. |

## State and model invariants

A local lettering preview with native input text and visual spacing/direction. Default Paper theater (13 UTF-16 code units), 2px letter spacing, horizontal writing. Every input render copies current raw text into #proof.textContent, sets letterSpacing in CSS pixels and writingMode vertical-rl when checkbox checked otherwise horizontal-tb. Count uses JS string.length, not grapheme or handwritten stroke count; spaces counted, combining characters/surrogate pairs may count differently from perceived glyphs. Empty string produces blank proof/0 CHARACTERS; no trimming/fallback. Switching direction does not change underlying string. This is typeset CSS, not calligraphy stroke generation, handwriting recognition, transcription, printing/export or anime dialogue recreation.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](calligraphy-proof.js).
