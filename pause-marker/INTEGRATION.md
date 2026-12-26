# Integrating Pause Marker

Serve the complete illustrated source under a local same-origin HTTP origin. Link to [standalone](index.html) or embed a separate document with title, e.g. from repository root:

```html
<iframe title="Pause Marker fictional local model" src="pause-marker/index.html"></iframe>
```

The script binds the companion document's actual IDs; avoid duplicate IDs and global script concatenation. Each separate document has its own closure state. There are no runtime exports, custom element registrations or custom event hooks. Read [native API](API.md), [declarations](types/component.d.ts) and [contract](contracts/component.json) to prepare compatible markup.

Fixed six original generic text-token buttons, local Set of marked indices initially empty. Button toggles position, sets aria-pressed and appends visual bar to marked token text. Native pause range 1–5 default2 seconds; summary = 3 baseline + mark count * slider value SEC ESTIMATE. Estimate is a toy arithmetic value, not real passage length or measured speech. Reset clears marks only, preserves slider; redraw updates existing buttons, no automatic playback or sound.

## Installation boundary

```sh
npm pack ./pause-marker --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-pause-marker@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload: original JS, CSS, TypeScript declarations and software metadata/notices, no source HTML or art. Provide compatible authorized markup and follow exact artifact interface. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/akane-banashi-pause-marker@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This does not establish current publication. No public npm submission.

Invented local visual text-marker toy; no recording, sound, audio synthesis, voice, timing medical/actual performance assessment or external actions.

Preserve existing original-software attribution and illustrations. Use the [fixture](tests/fixtures/scenario.json) for independently verified native integration results.
