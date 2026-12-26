# Program Bookmarks: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#page` | Native number1–30 default5, read on Add. |
| `#add` | Click integer range validation and Set insertion. |
| `#bookmarks > .row` | Sorted rows strong Page N and Remove page N native button. |
| `#export` | Click local JSON sorted numeric list; empty permitted. |
| `#summary,#status` | Count and invalid-message-only status. |

## State and model invariants

Private Set of integer pages1–30 starts empty. Page field default5. Add numeric unary plus and integer/bounds guard, Set rejects duplicate implicitly (no new count, successful redraw), invalid sets status Choose page 1–30 without redraw. Current valid input not cleared. Render sorts copy numerically and shows Page N row, Remove page N by stored number, summary n BOOKMARKS. Remove deletes Set entry and regenerates. There is no associated story text, actual page/record link, edit/rename, undo or saved persistence. Prior invalid status may remain after later valid Add or Remove because draw doesn't clear status. Export available at empty; sorted numeric array serialized JSON with trailing newline in existing helper, filename bookmarks.json; local download only, no status update. No real program, protected pages or actual reading records reproduced.

## Export boundary

Existing export requests bookmarks.json containing sorted array of numbers, two-space JSON and newline, no real book contents. No export executed or registry work in this pass.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](program-bookmarks.js).
