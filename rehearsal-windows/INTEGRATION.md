# Integrating Rehearsal Windows

Serve the complete illustrated source under a local same-origin HTTP origin. Link to [standalone](index.html) or embed a separate document with title, e.g. from repository root:

```html
<iframe title="Rehearsal Windows fictional local model" src="rehearsal-windows/index.html"></iframe>
```

The script binds the companion document's actual IDs; avoid duplicate IDs and global script concatenation. Each separate document has its own closure state. There are no runtime exports, custom element registrations or custom event hooks. Read [native API](API.md), [declarations](types/component.d.ts) and [contract](contracts/component.json) to prepare compatible markup.

Fixed ordered slots 09:00,11:00,14:00,16:00. Two local Sets initially performer1 [09:00,14:00], performer2 [11:00,14:00]. Each named button toggles membership of its own performer/slot, updates its aria-pressed without rebuilding input controls; draw computes intersection in original times order, replaces only common cards. Summary n COMMON. No real day, timezone, booking, participant contact, send or persistent data.

## Installation boundary

```sh
npm pack ./rehearsal-windows --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-rehearsal-windows@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload: original JS, CSS, TypeScript declarations and software metadata/notices, no source HTML or art. Provide compatible authorized markup and follow exact artifact interface. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/akane-banashi-rehearsal-windows@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This does not establish current publication. No public npm submission.

Fictional availability puzzle, not actual availability, appointment scheduling or real people.

Preserve existing original-software attribution and illustrations. Use the [fixture](tests/fixtures/scenario.json) for independently verified native integration results.
