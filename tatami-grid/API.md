# Tatami Grid: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#tiles > button` | Fixed12 generated buttons, click toggles index, aria-pressed true vertical. |
| `#reset` | Reset tile array all false. |
| `#summary` | Count true + VERTICAL, #status unused. |

## State and model invariants

Twelve decorative mats in private boolean array starting false/horizontal. Every click toggles one index; draw recreates 12 buttons text ↔ false or ↕ true and aria-pressed true for vertical. Count is number true, not area or dimensions. Reset sets all false; no patterns, layout rearrangement, undo, actual room constraints, safety or installation. Each mat toggle explicitly restores keyboard focus to corresponding new DOM button. Reload initial.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](tatami-grid.js).
