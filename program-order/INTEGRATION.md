# Integrating Program Order

Serve the complete illustrated source under a local same-origin HTTP origin. Link to [standalone](index.html) or embed a separate document with title, e.g. from repository root:

```html
<iframe title="Program Order fictional local model" src="program-order/index.html"></iframe>
```

The script binds the companion document's actual IDs; avoid duplicate IDs and global script concatenation. Each separate document has its own closure state. There are no runtime exports, custom element registrations or custom event hooks. Read [native API](API.md), [declarations](types/component.d.ts) and [contract](contracts/component.json) to prepare compatible markup.

Fixed initial Welcome, Paper fan tale, Interlude, Farewell. Rotate moves first to end. Reverse reverses the entire current list, not merely swapping first and last acts; each item remains unique. Reset restores original array. Render ordered list of literal titles and summary first title FIRST. No editing, scheduling, export or saved program.

## Installation boundary

```sh
npm pack ./program-order --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-program-order@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload: original JS, CSS, TypeScript declarations and software metadata/notices, no source HTML or art. Provide compatible authorized markup and follow exact artifact interface. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/akane-banashi-program-order@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This does not establish current publication. No public npm submission.

Fictional original sample program names, no real performance schedule, booking, narration or sound.

Preserve existing original-software attribution and illustrations. Use the [fixture](tests/fixtures/scenario.json) for independently verified native integration results.
