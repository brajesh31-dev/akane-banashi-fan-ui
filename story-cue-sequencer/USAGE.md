# Using Story Cue Sequencer

Open [the standalone chapter](index.html) using a local HTTP server. The fan-inspired illustration is context; the native controls and text communicate actual local model state.

## Fresh model and worked example

Select Comic turn, move earlier, set 30 seconds, Start then Next displays cumulative 12s and Comic turn 30s; Undo restores duration.

Initial observations:
- `#summary`: text = `55 SEC · 4 CUES`.
- `#clock`: text = `Preview stopped`.
- `#seconds`: value = `12`.
- `#earlier`: disabled = `True`.
- `#undo`: disabled = `True`.
- `#next`: disabled = `True`.
- `#cues button`: count = `4`.

The [fixture](tests/fixtures/scenario.json) records the chosen sample actions and output checks. Observe each result from actual native control operation, not an image or invented API. Reload resets the local closure and native markup.

## Correcting and repeating state

Four fixed local cue IDs ordered initially Greeting, Set the scene, Comic turn, Closing bow; durations 12,20,15,8 seconds, chosen first and preview stopped. Selecting a named cue updates chosen index and re-renders, restoring focus to its current card position. Earlier/later swap selected cue with adjacent item, disabled at ends. Apply commits integer duration 1–120 only; invalid shows Enter 1–120 seconds and leaves model. Successful reorder/duration edits snapshot order, durations, chosen and stop preview. Undo restores last edit, stops preview, and disables when empty. Start chooses index zero; Next advances one manually and disables when stopped or last. Clock is sum of durations of previous ordered cues plus current label and duration; Stop resets preview index to -1. No elapsed timer, sound, speech or automatic progression. Selecting while preview runs changes chosen for editing, current manual preview remains at its prior step until stopped or edit.

Fictional local visual rehearsal model; no copied performance, script or protected dialogue, no recording, voice, music, sound, actual bookings or timing service. CSS hardcodes assets/story-cue-sequencer.webp for stage/card crops; hold source-only, no stripping or rebuilding artwork.

See [API](API.md), [accessibility](ACCESSIBILITY.md) and [testing](TESTING.md).
