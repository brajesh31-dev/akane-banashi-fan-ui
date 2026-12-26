# Calligraphy Proof

![Original fan-inspired decorative chapter illustration](assets/calligraphy-proof.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

A local lettering preview with native input text and visual spacing/direction. Default Paper theater (13 UTF-16 code units), 2px letter spacing, horizontal writing. Every input render copies current raw text into #proof.textContent, sets letterSpacing in CSS pixels and writingMode vertical-rl when checkbox checked otherwise horizontal-tb. Count uses JS string.length, not grapheme or handwritten stroke count; spaces counted, combining characters/surrogate pairs may count differently from perceived glyphs. Empty string produces blank proof/0 CHARACTERS; no trimming/fallback. Switching direction does not change underlying string. This is typeset CSS, not calligraphy stroke generation, handwriting recognition, transcription, printing/export or anime dialogue recreation.

## Worked practice

Type fictional neutral 'Quiet desk', set spacing6 and check Vertical; proof still shows exact text, summary10 CHARACTERS, writingMode vertical-rl. Uncheck to restore horizontal; remove all text ->0. Reload resets. Use only original short text, never protected scripts or private messages.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real performance booking, authentication or external service is implied. The educational model is fictional; no scripts, music, audio or recognizable protected performance material are generated or reproduced.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](calligraphy-proof.css), [runtime](calligraphy-proof.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/akane-banashi-calligraphy-proof@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check default text/count, neutral replacement text, changing spacing and toggling writing direction do not alter content. Empty proof gives0. No output asset generated.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
