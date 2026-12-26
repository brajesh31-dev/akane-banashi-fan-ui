# Using Pause Marker

Open [the standalone chapter](index.html) using a local HTTP server. The fan-inspired illustration is context; the native controls and text communicate actual local model state.

## Fresh model and worked example

Toggle the fourth token, read 5 SEC ESTIMATE; set pause3, read6; reset returns3 while slider stays3.

Initial observations:
- `#summary`: text = `3 SEC ESTIMATE`.
- `#line button`: count = `6`.
- `#pause`: value = `2`.

The [fixture](tests/fixtures/scenario.json) records the chosen sample actions and output checks. Observe each result from actual native control operation, not an image or invented API. Reload resets the local closure and native markup.

## Correcting and repeating state

Fixed six original generic text-token buttons, local Set of marked indices initially empty. Button toggles position, sets aria-pressed and appends visual bar to marked token text. Native pause range 1–5 default2 seconds; summary = 3 baseline + mark count * slider value SEC ESTIMATE. Estimate is a toy arithmetic value, not real passage length or measured speech. Reset clears marks only, preserves slider; redraw updates existing buttons, no automatic playback or sound.

Invented local visual text-marker toy; no recording, sound, audio synthesis, voice, timing medical/actual performance assessment or external actions.

See [API](API.md), [accessibility](ACCESSIBILITY.md) and [testing](TESTING.md).
