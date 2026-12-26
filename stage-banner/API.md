# Stage Banner: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#title` | Native text maxlength36, input mirrors exact string. |
| `#color` | Native select fixed two hex values, input. |
| `#position` | Select center/left/right, input. |
| `#banner` | textContent, inline background/textAlign; #summary .length, #status unused. |

## State and model invariants

Text field default Evening Stories (15 UTF-16 units), maxlength36, native color select Indigo #25364c / Vermilion #a63e33 and position center/left/right. On every input, #banner receives exact raw textContent, background chosen color and textAlign choice. Empty shows blank banner, no placeholder substitution or trimming. Count JS string.length plus LETTERS includes spaces and multi-code-unit characters, not linguistic letters or glyph count. No actual signage, animation, image export, text positioning in coordinates or performance material. Use neutral fictional words not actual protected scripts or official show branding.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](stage-banner.js).
