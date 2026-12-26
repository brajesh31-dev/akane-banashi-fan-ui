# Story Cue Sequencer

![Original fan-inspired chapter illustration](assets/story-cue-sequencer.webp)

An existing independent fictional theater-paper model in Akane-banashi unofficial fan UI. Not an actual performance or booking service.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual interaction

Four fixed local cue IDs ordered initially Greeting, Set the scene, Comic turn, Closing bow; durations 12,20,15,8 seconds, chosen first and preview stopped. Selecting a named cue updates chosen index and re-renders, restoring focus to its current card position. Earlier/later swap selected cue with adjacent item, disabled at ends. Apply commits integer duration 1–120 only; invalid shows Enter 1–120 seconds and leaves model. Successful reorder/duration edits snapshot order, durations, chosen and stop preview. Undo restores last edit, stops preview, and disables when empty. Start chooses index zero; Next advances one manually and disables when stopped or last. Clock is sum of durations of previous ordered cues plus current label and duration; Stop resets preview index to -1. No elapsed timer, sound, speech or automatic progression. Selecting while preview runs changes chosen for editing, current manual preview remains at its prior step until stopped or edit.

## Worked example

Select Comic turn, move earlier, set 30 seconds, Start then Next displays cumulative 12s and Comic turn 30s; Undo restores duration.

The [fixture](tests/fixtures/scenario.json) records exact native actions and expected outputs; it is not a fresh browser PASS. Reload the standalone page to restore initial closure. No imported component framework, exported runtime class, custom events or external service.

## Local source and distribution

```sh
npm pack ./story-cue-sequencer --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

This chapter has a hardcoded CSS illustration dependency and remains source-only. No code-only registry coordinate is advertised for installation; preserve original source/art and hold the candidate.

## Scope and accessibility

Fictional local visual rehearsal model; no copied performance, script or protected dialogue, no recording, voice, music, sound, actual bookings or timing service. CSS hardcodes assets/story-cue-sequencer.webp for stage/card crops; hold source-only, no stripping or rebuilding artwork.

Native named cue buttons with aria-pressed, select redraw restores focus. Earlier/later disabled at ends, Next disabled when stopped/last, Undo disabled empty. Check focus after move/duration render, manual controls, number input limits and clock text independent of illustration. Do not promise automatic time progress or audible cue.

Original illustrated scene and notices remain in source. MIT covers original software only, not anime IP or fan artwork. No official assets, copied performances or endorsement are implied.
