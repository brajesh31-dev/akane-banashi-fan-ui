# Caption Layout

![Original fan-inspired scene](assets/caption-layout.webp)

An existing independent local theater-paper model in the Akane-banashi unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and behavior

Native size16–32 default20, select left/center/right default left and dark checkbox unchecked. Native input writes style.fontSize value px, textAlign selected, background dark #182332 or light #fff9e8, foreground dark #fff or light #25364c. Summary size PX · uppercase alignment. Fixed original generic caption text unchanged. No text editing, timed caption stream, recording, audio, export or actual accessibility measurement.

## Worked sample

Select center, increase28, toggle dark; text unchanged, observe style and summary.

The [fixture](tests/fixtures/scenario.json) records source-derived expected native behavior, not a current hosted test pass. Reload restores initial local state; there are no runtime imports or custom event hooks.

## Source and software-only distribution

```sh
npm pack ./caption-layout --offline --ignore-scripts
```

Run from full source root for local illustrated source archive, including HTML and existing art. It is not an eligible code-only artifact. Clean offline install uses exact resulting archive and lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-caption-layout@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload original JS/CSS/type declaration and software metadata/notices, no HTML, artwork or media. Use compatible authorized markup. Only after verified availability and authentication:

```sh
npm install @brajesh31-dev/akane-banashi-caption-layout@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of publication. No public npm submission.

## Scope and rights

Fictional local typography only; no captured dialogue, transcription, audio, actual access promise or network.

Native labels and controls, size and alignment text. Test keyboard and actual computed contrast/legibility with zoom; dark toggle not certified improvement. No spoken/timed captions implied.

MIT covers original software only, not anime IP or fan artwork. Existing illustration and source notices remain unchanged; no real affiliation, copied performance, or external action.
