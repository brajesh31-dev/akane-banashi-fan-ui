# Integrating Story Cue Sequencer

Serve the complete illustrated source under a local same-origin HTTP origin. Link to [standalone](index.html) or embed a separate document with title, e.g. from repository root:

```html
<iframe title="Story Cue Sequencer fictional local model" src="story-cue-sequencer/index.html"></iframe>
```

The script binds the companion document's actual IDs; avoid duplicate IDs and global script concatenation. Each separate document has its own closure state. There are no runtime exports, custom element registrations or custom event hooks. Read [native API](API.md), [declarations](types/component.d.ts) and [contract](contracts/component.json) to prepare compatible markup.

Four fixed local cue IDs ordered initially Greeting, Set the scene, Comic turn, Closing bow; durations 12,20,15,8 seconds, chosen first and preview stopped. Selecting a named cue updates chosen index and re-renders, restoring focus to its current card position. Earlier/later swap selected cue with adjacent item, disabled at ends. Apply commits integer duration 1–120 only; invalid shows Enter 1–120 seconds and leaves model. Successful reorder/duration edits snapshot order, durations, chosen and stop preview. Undo restores last edit, stops preview, and disables when empty. Start chooses index zero; Next advances one manually and disables when stopped or last. Clock is sum of durations of previous ordered cues plus current label and duration; Stop resets preview index to -1. No elapsed timer, sound, speech or automatic progression. Selecting while preview runs changes chosen for editing, current manual preview remains at its prior step until stopped or edit.

## Installation boundary

```sh
npm pack ./story-cue-sequencer --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

This chapter has a hardcoded CSS illustration dependency and remains source-only. No code-only registry coordinate is advertised for installation; preserve original source/art and hold the candidate.

Fictional local visual rehearsal model; no copied performance, script or protected dialogue, no recording, voice, music, sound, actual bookings or timing service. CSS hardcodes assets/story-cue-sequencer.webp for stage/card crops; hold source-only, no stripping or rebuilding artwork.

Preserve existing original-software attribution and illustrations. Use the [fixture](tests/fixtures/scenario.json) for independently verified native integration results.
