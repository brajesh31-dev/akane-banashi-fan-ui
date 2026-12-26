# Integrating Caption Layout

Serve complete illustrated source via local HTTP, link to [standalone](index.html) or embed separately, e.g. path relative to repository root:

```html
<iframe title="Caption Layout fictional local demo" src="caption-layout/index.html"></iframe>
```

The existing script binds actual IDs in its own document; avoid concatenating duplicate IDs. Each frame owns separate local state. No runtime class, custom element, event bus or framework API. Consult [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Native size16–32 default20, select left/center/right default left and dark checkbox unchecked. Native input writes style.fontSize value px, textAlign selected, background dark #182332 or light #fff9e8, foreground dark #fff or light #25364c. Summary size PX · uppercase alignment. Fixed original generic caption text unchanged. No text editing, timed caption stream, recording, audio, export or actual accessibility measurement.

## Distribution boundary

```sh
npm pack ./caption-layout --offline --ignore-scripts
```

Run from full source root for local illustrated source archive, including HTML and existing art. It is not an eligible code-only artifact. Clean offline install uses exact resulting archive and lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-caption-layout@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload original JS/CSS/type declaration and software metadata/notices, no HTML, artwork or media. Use compatible authorized markup. Only after verified availability and authentication:

```sh
npm install @brajesh31-dev/akane-banashi-caption-layout@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of publication. No public npm submission.

Fictional local typography only; no captured dialogue, transcription, audio, actual access promise or network.

Original illustrated source remains intact; test actual integration with [fixture](tests/fixtures/scenario.json), not assumed package exports.
