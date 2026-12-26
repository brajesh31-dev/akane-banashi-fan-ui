# Testing — Rehearsal Windows

The existing [browser suite](../tools/test-components.cjs) exercises actual standalone pages at 930/390/320 CSS pixels, narrowest with reduced motion, validates image decode, horizontal overflow, native state and page errors. With the existing configured Playwright runtime, run from repository root:

```sh
TEST_ONLY=rehearsal-windows node tools/test-components.cjs
```

No new browser execution is claimed in this documentation pass. Record exact commit, browser, actual outputs and limitations separately. The [fixture](tests/fixtures/scenario.json) provides initial state and sequential native action/check pairs; hosted runner integration is separate.

## Existing and additional test cases

Existing checks initial1 then performer2 09 gives2. Additional remove both, empty, toggles independent, stable pressed and fixed order.

## Actual invariant

Fixed ordered slots 09:00,11:00,14:00,16:00. Two local Sets initially performer1 [09:00,14:00], performer2 [11:00,14:00]. Each named button toggles membership of its own performer/slot, updates its aria-pressed without rebuilding input controls; draw computes intersection in original times order, replaces only common cards. Summary n COMMON. No real day, timezone, booking, participant contact, send or persistent data.

Check current model state, focus and local output rather than screenshots alone. Archive source install, reviewed code-only archive integrity and current Pages browser verification are distinct gates. No audio/playback, copied performance, real booking or external data required.
