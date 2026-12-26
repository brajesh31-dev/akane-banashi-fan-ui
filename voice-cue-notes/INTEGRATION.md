# Integrating Voice Cue Notes

Serve the complete illustrated source under a local same-origin HTTP origin. Link to [standalone](index.html) or embed a separate document with title, e.g. from repository root:

```html
<iframe title="Voice Cue Notes fictional local model" src="voice-cue-notes/index.html"></iframe>
```

The script binds the companion document's actual IDs; avoid duplicate IDs and global script concatenation. Each separate document has its own closure state. There are no runtime exports, custom element registrations or custom event hooks. Read [native API](API.md), [declarations](types/component.d.ts) and [contract](contracts/component.json) to prepare compatible markup.

Local array initially empty. Add reads title and note, trims both; blank either causes Enter cue and note status, no append. Nonempty appends {t,n}, duplicates allowed, fields are not cleared. Render cards with literal title/note and Remove title button, removal splices captured row. No actual edit existing row; use remove/recreate. Download current rows as cue-notes.txt, one title: note joined by newline, text/plain Blob. String branch adds no extra newline, empty list exports empty string. Object URL revoked after 1 second. No voice recording, playback, speech synthesis or send.

## Installation boundary

```sh
npm pack ./voice-cue-notes --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-voice-cue-notes@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload: original JS, CSS, TypeScript declarations and software metadata/notices, no source HTML or art. Provide compatible authorized markup and follow exact artifact interface. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/akane-banashi-voice-cue-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This does not establish current publication. No public npm submission.

Original fictional written rehearsal notes only; no protected text, private notes, recording, audio, MIDI, voice or external transmission. Review local downloaded text before sharing.

Preserve existing original-software attribution and illustrations. Use the [fixture](tests/fixtures/scenario.json) for independently verified native integration results.
