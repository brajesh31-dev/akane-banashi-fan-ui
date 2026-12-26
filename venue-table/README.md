# Venue Table

![Original fan-inspired decorative chapter illustration](assets/venue-table.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Simple integer model: tables1–30, seats/table1–12, guests0–360. Defaults6×4−20=4 spare places. Runtime coerces each field with unary plus, verifies Number.isInteger and bounds, then result tables×seats−guests. Negative still prints e.g. -2 spare places and actual status Negative values indicate more places are needed. Zero spare exactly filled. Blank guest value coerces to0 and therefore valid in actual source (not explicit empty reject), blank tables/seats coerces0 out of bounds. Invalid decimal/out-of-range produces summary INVALID, result em dash and status Enter whole numbers within the labeled limits, no stale numeric display. This is fictional arithmetic not authorized venue capacity, crowd safety, fire codes, real bookings, room dimensions, accessibility or seating legality. No external actions, actual guest names or payments.

## Worked practice

Change guests26 with defaults ->-2 spare places. Set31 tables ->INVALID and dash. Restore tables6 and guests24 ->0. Try blank guests (valid coerced0, 24 spare); no actual venue planning. Reload defaults4 spare.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real performance booking, authentication or external service is implied. The educational model is fictional; no scripts, music, audio or recognizable protected performance material are generated or reproduced.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](venue-table.css), [runtime](venue-table.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/akane-banashi-venue-table@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Assert source arithmetic at negative/zero, invalid decimal or above-range, blank guests semantics as applicable. Do not interpret numerical sample as actual occupancy/safety.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
