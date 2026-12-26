# Pause Marker

![Original fan-inspired chapter illustration](assets/pause-marker.webp)

An existing independent fictional theater-paper model in Akane-banashi unofficial fan UI. Not an actual performance or booking service.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual interaction

Fixed six original generic text-token buttons, local Set of marked indices initially empty. Button toggles position, sets aria-pressed and appends visual bar to marked token text. Native pause range 1–5 default2 seconds; summary = 3 baseline + mark count * slider value SEC ESTIMATE. Estimate is a toy arithmetic value, not real passage length or measured speech. Reset clears marks only, preserves slider; redraw updates existing buttons, no automatic playback or sound.

## Worked example

Toggle the fourth token, read 5 SEC ESTIMATE; set pause3, read6; reset returns3 while slider stays3.

The [fixture](tests/fixtures/scenario.json) records exact native actions and expected outputs; it is not a fresh browser PASS. Reload the standalone page to restore initial closure. No imported component framework, exported runtime class, custom events or external service.

## Local source and distribution

```sh
npm pack ./pause-marker --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-pause-marker@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload: original JS, CSS, TypeScript declarations and software metadata/notices, no source HTML or art. Provide compatible authorized markup and follow exact artifact interface. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/akane-banashi-pause-marker@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This does not establish current publication. No public npm submission.

## Scope and accessibility

Invented local visual text-marker toy; no recording, sound, audio synthesis, voice, timing medical/actual performance assessment or external actions.

Native buttons and aria-pressed communicate state; visible bar supplements text. Button name changes with bar when marked; use position or current name. Stable buttons retain focus. Labelled slider keyboard; visible summary not live region.

Original illustrated scene and notices remain in source. MIT covers original software only, not anime IP or fan artwork. No official assets, copied performances or endorsement are implied.
