# Story Card Match

![Original fan-inspired decorative chapter illustration](assets/story-card-match.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

Six fixed fictional symbol cards Fan, Bell, Moon, Bell, Fan, Moon. Private open index array, matched index Set, moves counter. Initial all hidden '?' with moves0. First unmatched card reveals; choosing second different index increments moves. Matching pair adds both indices to matched and clears open; unmatched pair stays visible until next active card click, which first clears old pair then attempts new reveal. Clicking the same currently open first card or an already matched card does not add a move. Subtle implementation: with open mismatch pair length2, clicking already matched card clears internal open then returns before draw, so prior mismatch may remain visually visible until next successful redraw; don't claim all visual state changes immediately for that ignored action. Matched cards not disabled, clicks ignored. Every successful reveal rebuilds all six and explicitly restores focus to clicked index. Restart resets open/matched/moves, not shuffled random order. Symbols are generic fictional icon names, not reproduced dialogue, anime art or musical material.

## Worked practice

Reveal positions1 and5 (Fan) ->1/3 MATCHED · 1 MOVES. Then positions2 and3 mismatch ->1/3 and2 moves; click position4 next starts new selection and old mismatch hides. Reveal position2 ->Bell pair, then remaining moon pair. Restart ->0/3 and0 moves. Use card positions, not visual guessing when testing.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real performance booking, authentication or external service is implied. The educational model is fictional; no scripts, music, audio or recognizable protected performance material are generated or reproduced.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](story-card-match.css), [runtime](story-card-match.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/akane-banashi-story-card-match@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Review initial hidden labels, match1/5, mismatch2/3, next active card clears previous mismatch, correct moves increments only distinct pair. Reset and focus handling. No sound or performance playback.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
