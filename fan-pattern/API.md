# Fan Pattern: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#segments` | Native range3–15 default7, input. |
| `#color` | Color #a63e33 default, input. |
| `#fan path` | n rebuilt paths, fill alternates; path data code-native geometry. |
| `#summary` | n SEGMENTS; #status unused. |

## State and model invariants

A decorative semicircle SVG viewBox0 0 300 180. Center(150,160), arc radius128. For n segments, each angular interval π/n from iπ/n to (i+1)π/n, endpoints calculated at x150+128cos(angle), y160−128sin(angle). Wedge path moves from center to start, arc to end and closes. Default7, supported3–15. Even zero-based segments filled selected color default #a63e33, odd #f8edda; all stroke #25364c. For odd count, selected color appears once more. Generated paths n; count controls equal angular sectors, not separate fan editing. No export, actual fan fabrication/folding, official artwork reproduction or angle measurement of real objects.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](fan-pattern.js).
