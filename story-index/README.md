# Story Index

![Original fan-inspired decorative chapter illustration](assets/story-index.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Four original fictional short tale titles only (not actual story text): Paper Fan / Everyday, Moonlit Sparrow / Nature, Little Bell / Everyday, Garden Clouds / Nature. Default All with empty query. Filter uses exact theme string All/Everyday/Nature AND lowercase substring matching against title only. Query not trimmed; extra spaces may prevent match, no fuzzy matching, search by theme text or actual text. Results preserve fixed original order. Empty query shows all within selected theme; none matching summary0 STORIES. No editing/deleting opening tales, fetching protected content, audio, scripts or actual archive search. Titles are generic local data.

## Worked practice

Set theme Nature ->two cards. Search 'moon' ->one Moonlit Sparrow · Nature. Switch theme Everyday without changing query ->0; clear search ->two Everyday cards. Reload All/empty. No actual narrative or anime dialogue involved.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real performance booking, authentication or external service is implied. The educational model is fictional; no scripts, music, audio or recognizable protected performance material are generated or reproduced.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](story-index.css), [runtime](story-index.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/akane-banashi-story-index@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Assert matching query/theme intersection, no-match and restoring query. Source fixed fictional title labels only, no story content or external results.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
