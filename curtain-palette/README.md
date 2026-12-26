# Curtain Palette

![Original fan-inspired decorative chapter illustration](assets/curtain-palette.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Two independently selected native hex colors; default main #a63e33 and stripe #25364c, width20 CSS px. Runtime sets #swatch inline repeating-linear-gradient(90deg, main 0 w px, stripe w px 2w px). Each band equal w, repetition length2w. Horizontal gradient direction produces vertical colored bands across swatch. Width range5–40; at width30 cycle60 pixels. If colors equal, uniform-looking swatch but same gradient and summary. This is digital CSS illustration, not actual cloth weave, color mixing, stage construction or print measurements. No save/export or physical curtain operation.

## Worked practice

Choose neutral main #556677, stripe #ccbbaa and width30 ->30 PX STRIPES. Change stripe to same main; text remains30. Set5/40 to inspect bands. Reload defaults.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real performance booking, authentication or external service is implied. The educational model is fictional; no scripts, music, audio or recognizable protected performance material are generated or reproduced.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](curtain-palette.css), [runtime](curtain-palette.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/akane-banashi-curtain-palette@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Inspect legal color selections and width inputs, verify summary and gradient family; browser normalization may modify CSS text serialization, use visual/computed CSS review separately. No actual textiles.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
