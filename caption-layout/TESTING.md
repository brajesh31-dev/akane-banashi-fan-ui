# Testing — Caption Layout

The existing [browser suite](../tools/test-components.cjs) exercises 930/390/320 CSS-pixel standalone pages, narrowest reduced-motion, image decode, overflow, actual native interactions and zero page errors. With its existing browser runtime, from repository root:

```sh
TEST_ONLY=caption-layout node tools/test-components.cjs
```

This documentation pass did not execute browser gates. Record exact source/browser/width/output and blocked checks. [Fixture](tests/fixtures/scenario.json) specifies initial and step-by-step actual native expected assertions.

## Existing and proposed checks

Existing checks center style/dark background RGB. Add size bounds, right/left, restored light, caption text unchanged, actual computed style. Fixture covers summary; style assertions remain separate browser check.

## Model invariant

Native size16–32 default20, select left/center/right default left and dark checkbox unchecked. Native input writes style.fontSize value px, textAlign selected, background dark #182332 or light #fff9e8, foreground dark #fff or light #25364c. Summary size PX · uppercase alignment. Fixed original generic caption text unchanged. No text editing, timed caption stream, recording, audio, export or actual accessibility measurement.

Use actual state, not decorative image. Independently verify illustrated source archives, code-only package eligibility/integrity and current deployed Pages. No external actions, audio or real booking.
