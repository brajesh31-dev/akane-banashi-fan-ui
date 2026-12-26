# Tatami Grid

![Original fan-inspired decorative chapter illustration](assets/tatami-grid.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Twelve decorative mats in private boolean array starting false/horizontal. Every click toggles one index; draw recreates 12 buttons text ↔ false or ↕ true and aria-pressed true for vertical. Count is number true, not area or dimensions. Reset sets all false; no patterns, layout rearrangement, undo, actual room constraints, safety or installation. Each mat toggle explicitly restores keyboard focus to corresponding new DOM button. Reload initial.

## Worked practice

Click Mat1 and Mat8 ->2 VERTICAL. Click Mat1 again ->1. Reset ->0. Use only digital orientation, not actual room planning.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real performance booking, authentication or external service is implied. The educational model is fictional; no scripts, music, audio or recognizable protected performance material are generated or reproduced.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](tatami-grid.css), [runtime](tatami-grid.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/akane-banashi-tatami-grid@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check initial12 and 0 vertical, toggle two, inspect pressed true/arrow text and focus, repeat toggle, reset. No real construction/layout decisions.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
