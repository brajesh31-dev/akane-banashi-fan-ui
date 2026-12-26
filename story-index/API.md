# Story Index: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#search` | Text input, lowercase literal title substring, input. |
| `#theme` | Select All/Everyday/Nature, input. |
| `#index > .card` | Rebuilt static text title · theme in catalog order. |
| `#summary` | Count + STORIES; #status unused. |

## State and model invariants

Four original fictional short tale titles only (not actual story text): Paper Fan / Everyday, Moonlit Sparrow / Nature, Little Bell / Everyday, Garden Clouds / Nature. Default All with empty query. Filter uses exact theme string All/Everyday/Nature AND lowercase substring matching against title only. Query not trimmed; extra spaces may prevent match, no fuzzy matching, search by theme text or actual text. Results preserve fixed original order. Empty query shows all within selected theme; none matching summary0 STORIES. No editing/deleting opening tales, fetching protected content, audio, scripts or actual archive search. Titles are generic local data.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](story-index.js).
