# Testing — Story Cue Sequencer

The existing [browser suite](../tools/test-components.cjs) exercises actual standalone pages at 930/390/320 CSS pixels, narrowest with reduced motion, validates image decode, horizontal overflow, native state and page errors. With the existing configured Playwright runtime, run from repository root:

```sh
TEST_ONLY=story-cue-sequencer node tools/test-components.cjs
```

No new browser execution is claimed in this documentation pass. Record exact commit, browser, actual outputs and limitations separately. The [fixture](tests/fixtures/scenario.json) provides initial state and sequential native action/check pairs; hosted runner integration is separate.

## Existing and additional test cases

Existing browser case uses keyboard select, checks focus, moves earlier, applies 30, manually advances and undoes. Add invalid 0/121/fractional, edit stops preview, last disabled, full undo stack, Stop, and actual selected card state; do not trigger or simulate audio.

## Actual invariant

Four fixed local cue IDs ordered initially Greeting, Set the scene, Comic turn, Closing bow; durations 12,20,15,8 seconds, chosen first and preview stopped. Selecting a named cue updates chosen index and re-renders, restoring focus to its current card position. Earlier/later swap selected cue with adjacent item, disabled at ends. Apply commits integer duration 1–120 only; invalid shows Enter 1–120 seconds and leaves model. Successful reorder/duration edits snapshot order, durations, chosen and stop preview. Undo restores last edit, stops preview, and disables when empty. Start chooses index zero; Next advances one manually and disables when stopped or last. Clock is sum of durations of previous ordered cues plus current label and duration; Stop resets preview index to -1. No elapsed timer, sound, speech or automatic progression. Selecting while preview runs changes chosen for editing, current manual preview remains at its prior step until stopped or edit.

Check current model state, focus and local output rather than screenshots alone. Archive source install, reviewed code-only archive integrity and current Pages browser verification are distinct gates. No audio/playback, copied performance, real booking or external data required.
