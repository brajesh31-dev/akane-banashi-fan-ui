# Curtain Palette: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#main,#stripe` | Native color, input. |
| `#width` | Range5–40 default20, input. |
| `#swatch` | Inline background repeating-linear-gradient; no generated child. |
| `#summary` | w PX STRIPES; #status unused. |

## State and model invariants

Two independently selected native hex colors; default main #a63e33 and stripe #25364c, width20 CSS px. Runtime sets #swatch inline repeating-linear-gradient(90deg, main 0 w px, stripe w px 2w px). Each band equal w, repetition length2w. Horizontal gradient direction produces vertical colored bands across swatch. Width range5–40; at width30 cycle60 pixels. If colors equal, uniform-looking swatch but same gradient and summary. This is digital CSS illustration, not actual cloth weave, color mixing, stage construction or print measurements. No save/export or physical curtain operation.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](curtain-palette.js).
