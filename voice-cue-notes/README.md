# Voice Cue Notes

![Original fan-inspired chapter illustration](assets/voice-cue-notes.webp)

An existing independent fictional theater-paper model in Akane-banashi unofficial fan UI. Not an actual performance or booking service.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual interaction

Local array initially empty. Add reads title and note, trims both; blank either causes Enter cue and note status, no append. Nonempty appends {t,n}, duplicates allowed, fields are not cleared. Render cards with literal title/note and Remove title button, removal splices captured row. No actual edit existing row; use remove/recreate. Download current rows as cue-notes.txt, one title: note joined by newline, text/plain Blob. String branch adds no extra newline, empty list exports empty string. Object URL revoked after 1 second. No voice recording, playback, speech synthesis or send.

## Worked example

Add invented Paper cue with a generic note; remove it, then blank note rejects.

The [fixture](tests/fixtures/scenario.json) records exact native actions and expected outputs; it is not a fresh browser PASS. Reload the standalone page to restore initial closure. No imported component framework, exported runtime class, custom events or external service.

## Local source and distribution

```sh
npm pack ./voice-cue-notes --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-voice-cue-notes@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload: original JS, CSS, TypeScript declarations and software metadata/notices, no source HTML or art. Provide compatible authorized markup and follow exact artifact interface. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/akane-banashi-voice-cue-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This does not establish current publication. No public npm submission.

## Scope and accessibility

Original fictional written rehearsal notes only; no protected text, private notes, recording, audio, MIDI, voice or external transmission. Review local downloaded text before sharing.

Native labelled inputs, named Add/Download/Remove. Duplicate titles produce ambiguous names; document focus after redraw/removal, status error, no automatic edit. Text output and note count independently readable.

Original illustrated scene and notices remain in source. MIT covers original software only, not anime IP or fan artwork. No official assets, copied performances or endorsement are implied.
