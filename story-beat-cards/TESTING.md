# Testing — Story Beat Cards

The existing [browser suite](../tools/test-components.cjs) exercises actual standalone pages at 930/390/320 CSS pixels, narrowest with reduced motion, validates image decode, horizontal overflow, native state and page errors. With the existing configured Playwright runtime, run from repository root:

```sh
TEST_ONLY=story-beat-cards node tools/test-components.cjs
```

No new browser execution is claimed in this documentation pass. Record exact commit, browser, actual outputs and limitations separately. The [fixture](tests/fixtures/scenario.json) provides initial state and sequential native action/check pairs; hosted runner integration is separate.

## Existing and additional test cases

Existing test selects middle, saves generic line then clears. Add trim/whitespace clearing, overwrite same part count stable, set all three, literal markup-like text and clear not textarea reset.

## Actual invariant

Three fixed slots Beginning/Middle/Ending; initially first has local fictional text, others empty. Select native category, textarea maxlength100. Save trims current textarea and stores it at selectedIndex, overwriting existing field including blank. Clear sets selected card to empty but does not clear textarea. Render three cards labeled by part, value or Blank, and count truthy stored parts /3 WRITTEN. Part selection alone does not populate textarea or commit. No drag/reorder, undo, download, dialogue source or persistent save. Use original generic synthetic text only.

Check current model state, focus and local output rather than screenshots alone. Archive source install, reviewed code-only archive integrity and current Pages browser verification are distinct gates. No audio/playback, copied performance, real booking or external data required.
