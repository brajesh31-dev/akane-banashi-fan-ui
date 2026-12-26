# Testing — Program Order

The existing [browser suite](../tools/test-components.cjs) exercises actual standalone pages at 930/390/320 CSS pixels, narrowest with reduced motion, validates image decode, horizontal overflow, native state and page errors. With the existing configured Playwright runtime, run from repository root:

```sh
TEST_ONLY=program-order node tools/test-components.cjs
```

No new browser execution is claimed in this documentation pass. Record exact commit, browser, actual outputs and limitations separately. The [fixture](tests/fixtures/scenario.json) provides initial state and sequential native action/check pairs; hosted runner integration is separate.

## Existing and additional test cases

Existing checks first after Rotate and Reverse. Add exact list positions both actions, repeated rotation cycle, reverse twice, Reset and uniqueness.

## Actual invariant

Fixed initial Welcome, Paper fan tale, Interlude, Farewell. Rotate moves first to end. Reverse reverses the entire current list, not merely swapping first and last acts; each item remains unique. Reset restores original array. Render ordered list of literal titles and summary first title FIRST. No editing, scheduling, export or saved program.

Check current model state, focus and local output rather than screenshots alone. Archive source install, reviewed code-only archive integrity and current Pages browser verification are distinct gates. No audio/playback, copied performance, real booking or external data required.
