# Testing — Cue Duration

The existing [browser suite](../tools/test-components.cjs) exercises actual standalone pages at 930/390/320 CSS pixels, narrowest with reduced motion, validates image decode, horizontal overflow, native state and page errors. With the existing configured Playwright runtime, run from repository root:

```sh
TEST_ONLY=cue-duration node tools/test-components.cjs
```

No new browser execution is claimed in this documentation pass. Record exact commit, browser, actual outputs and limitations separately. The [fixture](tests/fixtures/scenario.json) provides initial state and sequential native action/check pairs; hosted runner integration is separate.

## Existing and additional test cases

Existing test asserts 210 then 155. Add count1, valid zero pause, empty pause coercion, invalid 0/fractional/out-of-range, and restoration.

## Actual invariant

On native input, read numeric length 1–600, count1–20, interlude0–120; each must be integer in range. Valid result length*count + pause*(count-1) seconds, so pauses occur only between repetitions. Initial45*4+10*3 =210. Invalid result —, summary INVALID and status guidance; valid LIVE RESULT and fixed status. Numeric coercion means an empty pause becomes zero, while empty positive length/count invalid. No timer, playback, external or persistent state.

Check current model state, focus and local output rather than screenshots alone. Archive source install, reviewed code-only archive integrity and current Pages browser verification are distinct gates. No audio/playback, copied performance, real booking or external data required.
