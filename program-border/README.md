# Program Border

![Original fan-inspired decorative chapter illustration](assets/program-border.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Native style choices solid/double/dashed, width2–12 px default4, ink #a63e33. Runtime sets #sample.style.border to concatenated width + CSS style + color. Default solid. Summary uppercase style · width PX. It changes actual CSS border shorthand, not an added image or geometry model. Style widths subject to browser's double/dashed rendering; no physical paper measurement, print margin or ink-volume calculation. Inputs independent and retained when another changes. No print command, SVG/export, custom CSS injection from free text or saved design.

## Worked practice

Select dashed, width8, ink neutral #445566; summary DASHED · 8 PX. Choose double without altering width ->DOUBLE · 8 PX. Reload restores default. Inspect browser-computed style separately if measuring rendering.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real performance booking, authentication or external service is implied. The educational model is fictional; no scripts, music, audio or recognizable protected performance material are generated or reproduced.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](program-border.css), [runtime](program-border.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/akane-banashi-program-border@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check dashed+width8 and switching style preserves width/ink. Browser may normalize exact style color strings, so source-derived fixture checks summary/inputs; inspect actual computed border in browser test.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
