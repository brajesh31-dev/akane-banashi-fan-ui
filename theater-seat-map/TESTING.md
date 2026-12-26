# Testing — Theater Seat Map

The existing [browser suite](../tools/test-components.cjs) exercises 930/390/320 CSS-pixel standalone pages, narrowest reduced-motion, image decode, overflow, actual native interactions and zero page errors. With its existing browser runtime, from repository root:

```sh
TEST_ONLY=theater-seat-map node tools/test-components.cjs
```

This documentation pass did not execute browser gates. Record exact source/browser/width/output and blocked checks. [Fixture](tests/fixtures/scenario.json) specifies initial and step-by-step actual native expected assertions.

## Existing and proposed checks

Baseline Seat2 selection and disabled Seat4. Add Seat8 disabled, deselect, choose all ten available through native actions, clear retains reserves.

## Model invariant

Twelve numbered native buttons; reserved zero-based indices3 and7 correspond to displayed seats4 and8 disabled. Selected Set starts empty. Available seat click toggles membership, draw sets all aria-pressed values and n SELECTED summary. Clear empties chosen Set, preserves reserved buttons. Reserved guard is native disabled attribute (do not bypass direct handler). No seat allocation or real reservations.

Use actual state, not decorative image. Independently verify illustrated source archives, code-only package eligibility/integrity and current deployed Pages. No external actions, audio or real booking.
