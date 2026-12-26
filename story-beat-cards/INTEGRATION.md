# Integrating Story Beat Cards

Serve the complete illustrated source under a local same-origin HTTP origin. Link to [standalone](index.html) or embed a separate document with title, e.g. from repository root:

```html
<iframe title="Story Beat Cards fictional local model" src="story-beat-cards/index.html"></iframe>
```

The script binds the companion document's actual IDs; avoid duplicate IDs and global script concatenation. Each separate document has its own closure state. There are no runtime exports, custom element registrations or custom event hooks. Read [native API](API.md), [declarations](types/component.d.ts) and [contract](contracts/component.json) to prepare compatible markup.

Three fixed slots Beginning/Middle/Ending; initially first has local fictional text, others empty. Select native category, textarea maxlength100. Save trims current textarea and stores it at selectedIndex, overwriting existing field including blank. Clear sets selected card to empty but does not clear textarea. Render three cards labeled by part, value or Blank, and count truthy stored parts /3 WRITTEN. Part selection alone does not populate textarea or commit. No drag/reorder, undo, download, dialogue source or persistent save. Use original generic synthetic text only.

## Installation boundary

```sh
npm pack ./story-beat-cards --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-story-beat-cards@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload: original JS, CSS, TypeScript declarations and software metadata/notices, no source HTML or art. Provide compatible authorized markup and follow exact artifact interface. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/akane-banashi-story-beat-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This does not establish current publication. No public npm submission.

Fictional original written sample only; no protected script, copied dialogue, private notes or external communication.

Preserve existing original-software attribution and illustrations. Use the [fixture](tests/fixtures/scenario.json) for independently verified native integration results.
