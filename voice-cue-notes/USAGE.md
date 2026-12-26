# Using Voice Cue Notes

Open [the standalone chapter](index.html) using a local HTTP server. The fan-inspired illustration is context; the native controls and text communicate actual local model state.

## Fresh model and worked example

Add invented Paper cue with a generic note; remove it, then blank note rejects.

Initial observations:
- `#summary`: text = `0 NOTES`.
- `#notes .card`: count = `0`.

The [fixture](tests/fixtures/scenario.json) records the chosen sample actions and output checks. Observe each result from actual native control operation, not an image or invented API. Reload resets the local closure and native markup.

## Correcting and repeating state

Local array initially empty. Add reads title and note, trims both; blank either causes Enter cue and note status, no append. Nonempty appends {t,n}, duplicates allowed, fields are not cleared. Render cards with literal title/note and Remove title button, removal splices captured row. No actual edit existing row; use remove/recreate. Download current rows as cue-notes.txt, one title: note joined by newline, text/plain Blob. String branch adds no extra newline, empty list exports empty string. Object URL revoked after 1 second. No voice recording, playback, speech synthesis or send.

Original fictional written rehearsal notes only; no protected text, private notes, recording, audio, MIDI, voice or external transmission. Review local downloaded text before sharing.

See [API](API.md), [accessibility](ACCESSIBILITY.md) and [testing](TESTING.md).
