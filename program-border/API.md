# Program Border: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#style` | Select solid/double/dashed, input. |
| `#width` | Range2–12 default4 input. |
| `#ink` | Color #a63e33, input. |
| `#sample` | Inline border shorthand; #summary style/width, #status empty. |

## State and model invariants

Native style choices solid/double/dashed, width2–12 px default4, ink# a63e33 (actual #a63e33). Runtime sets #sample.style.border to concatenated width + CSS style + color. Default solid. Summary uppercase style · width PX. It changes actual CSS border shorthand, not an added image or geometry model. Style widths subject to browser's double/dashed rendering; no physical paper measurement, print margin or ink-volume calculation. Inputs independent and retained when another changes. No print command, SVG/export, custom CSS injection from free text or saved design.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](program-border.js).
