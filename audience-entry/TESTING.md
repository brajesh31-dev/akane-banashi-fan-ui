# Testing — Audience Entry

The existing [browser suite](../tools/test-components.cjs) exercises 930/390/320 CSS-pixel standalone pages, narrowest reduced-motion, image decode, overflow, actual native interactions and zero page errors. With its existing browser runtime, from repository root:

```sh
TEST_ONLY=audience-entry node tools/test-components.cjs
```

This documentation pass did not execute browser gates. Record exact source/browser/width/output and blocked checks. [Fixture](tests/fixtures/scenario.json) specifies initial and step-by-step actual native expected assertions.

## Existing and proposed checks

Baseline admits twice then back. Add last disabled, back disabled initial/final, guest sum and each visible row.

## Model invariant

Fixed local groups A4, B2, C6 guests. State prefix length n=0. Admit increments, Back decrements, native disabled endpoints n3 and n0. Rows show group name/guests and Admitted if i<n else Waiting. Summary guest sum of admitted prefix not group count. No arbitrary group reordering, storage or real admissions.

Use actual state, not decorative image. Independently verify illustrated source archives, code-only package eligibility/integrity and current deployed Pages. No external actions, audio or real booking.
