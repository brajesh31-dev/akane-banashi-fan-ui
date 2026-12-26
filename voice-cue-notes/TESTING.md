# Testing — Voice Cue Notes

The existing [browser suite](../tools/test-components.cjs) exercises actual standalone pages at 930/390/320 CSS pixels, narrowest with reduced motion, validates image decode, horizontal overflow, native state and page errors. With the existing configured Playwright runtime, run from repository root:

```sh
TEST_ONLY=voice-cue-notes node tools/test-components.cjs
```

No new browser execution is claimed in this documentation pass. Record exact commit, browser, actual outputs and limitations separately. The [fixture](tests/fixtures/scenario.json) provides initial state and sequential native action/check pairs; hosted runner integration is separate.

## Existing and additional test cases

Baseline verifies Add default and exact downloaded UTF-8 Greeting: Warm welcome then Remove. Additional blank title/note, duplicate titles, literal text, remove exact row, empty file and no trailing newline. Existing test downloads local text only.

## Actual invariant

Local array initially empty. Add reads title and note, trims both; blank either causes Enter cue and note status, no append. Nonempty appends {t,n}, duplicates allowed, fields are not cleared. Render cards with literal title/note and Remove title button, removal splices captured row. No actual edit existing row; use remove/recreate. Download current rows as cue-notes.txt, one title: note joined by newline, text/plain Blob. String branch adds no extra newline, empty list exports empty string. Object URL revoked after 1 second. No voice recording, playback, speech synthesis or send.

Check current model state, focus and local output rather than screenshots alone. Archive source install, reviewed code-only archive integrity and current Pages browser verification are distinct gates. No audio/playback, copied performance, real booking or external data required.
