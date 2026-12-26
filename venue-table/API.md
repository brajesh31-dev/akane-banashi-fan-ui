# Venue Table: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#tables` | Number1–30 step1 default6, input. |
| `#seats` | Number1–12 step1 default4, input. |
| `#guests` | Number0–360 step1 default20, input; blank coerce0. |
| `#result,#summary,#status` | Signed spare count or dash/INVALID and exact validation guidance. |

## State and model invariants

Simple integer model: tables1–30, seats/table1–12, guests0–360. Defaults6×4−20=4 spare places. Runtime coerces each field with unary plus, verifies Number.isInteger and bounds, then result tables×seats−guests. Negative still prints e.g. -2 spare places and actual status Negative values indicate more places are needed. Zero spare exactly filled. Blank guest value coerces to0 and therefore valid in actual source (not explicit empty reject), blank tables/seats coerces0 out of bounds. Invalid decimal/out-of-range produces summary INVALID, result em dash and status Enter whole numbers within the labeled limits, no stale numeric display. This is fictional arithmetic not authorized venue capacity, crowd safety, fire codes, real bookings, room dimensions, accessibility or seating legality. No external actions, actual guest names or payments.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](venue-table.js).
