# Testing — Program Print

The existing [browser suite](../tools/test-components.cjs) exercises 930/390/320 CSS-pixel standalone pages, narrowest reduced-motion, image decode, overflow, actual native interactions and zero page errors. With its existing browser runtime, from repository root:

```sh
TEST_ONLY=program-print node tools/test-components.cjs
```

This documentation pass did not execute browser gates. Record exact source/browser/width/output and blocked checks. [Fixture](tests/fixtures/scenario.json) specifies initial and step-by-step actual native expected assertions.

## Existing and proposed checks

Existing 80 and sides1=160. Add odd pages, one copy, invalid values, recovery.

## Model invariant

Native integer pages1–60 default8, copies1–300 default20, sides1–2 default2. Validate integer limits, valid ceil(pages/sides)*copies sheets; round up per copy rather than across combined pages. Invalid => — and INVALID/status limits. Valid summary LIVE RESULT and status one sheet count per copy, no printing. No print dialog, file or real printing.

Use actual state, not decorative image. Independently verify illustrated source archives, code-only package eligibility/integrity and current deployed Pages. No external actions, audio or real booking.
