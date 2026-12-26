# Testing — Pause Marker

The existing [browser suite](../tools/test-components.cjs) exercises actual standalone pages at 930/390/320 CSS pixels, narrowest with reduced motion, validates image decode, horizontal overflow, native state and page errors. With the existing configured Playwright runtime, run from repository root:

```sh
TEST_ONLY=pause-marker node tools/test-components.cjs
```

No new browser execution is claimed in this documentation pass. Record exact commit, browser, actual outputs and limitations separately. The [fixture](tests/fixtures/scenario.json) provides initial state and sequential native action/check pairs; hosted runner integration is separate.

## Existing and additional test cases

Existing test marks fourth token then reset. Add second marker, toggle off, slider min/max, reset preserves slider, count actual pressed buttons.

## Actual invariant

Fixed six original generic text-token buttons, local Set of marked indices initially empty. Button toggles position, sets aria-pressed and appends visual bar to marked token text. Native pause range 1–5 default2 seconds; summary = 3 baseline + mark count * slider value SEC ESTIMATE. Estimate is a toy arithmetic value, not real passage length or measured speech. Reset clears marks only, preserves slider; redraw updates existing buttons, no automatic playback or sound.

Check current model state, focus and local output rather than screenshots alone. Archive source install, reviewed code-only archive integrity and current Pages browser verification are distinct gates. No audio/playback, copied performance, real booking or external data required.
