# Integrating Cue Duration

Serve the complete illustrated source under a local same-origin HTTP origin. Link to [standalone](index.html) or embed a separate document with title, e.g. from repository root:

```html
<iframe title="Cue Duration fictional local model" src="cue-duration/index.html"></iframe>
```

The script binds the companion document's actual IDs; avoid duplicate IDs and global script concatenation. Each separate document has its own closure state. There are no runtime exports, custom element registrations or custom event hooks. Read [native API](API.md), [declarations](types/component.d.ts) and [contract](contracts/component.json) to prepare compatible markup.

On native input, read numeric length 1–600, count1–20, interlude0–120; each must be integer in range. Valid result length*count + pause*(count-1) seconds, so pauses occur only between repetitions. Initial45*4+10*3 =210. Invalid result —, summary INVALID and status guidance; valid LIVE RESULT and fixed status. Numeric coercion means an empty pause becomes zero, while empty positive length/count invalid. No timer, playback, external or persistent state.

## Installation boundary

```sh
npm pack ./cue-duration --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-cue-duration@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload: original JS, CSS, TypeScript declarations and software metadata/notices, no source HTML or art. Provide compatible authorized markup and follow exact artifact interface. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/akane-banashi-cue-duration@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This does not establish current publication. No public npm submission.

Fictional arithmetic, not actual performance timing, sound, real schedule or playback.

Preserve existing original-software attribution and illustrations. Use the [fixture](tests/fixtures/scenario.json) for independently verified native integration results.
