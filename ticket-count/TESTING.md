# Testing — Ticket Count

The existing [browser suite](../tools/test-components.cjs) exercises 930/390/320 CSS-pixel standalone pages, narrowest reduced-motion, image decode, overflow, actual native interactions and zero page errors. With its existing browser runtime, from repository root:

```sh
TEST_ONLY=ticket-count node tools/test-components.cjs
```

This documentation pass did not execute browser gates. Record exact source/browser/width/output and blocked checks. [Fixture](tests/fixtures/scenario.json) specifies initial and step-by-step actual native expected assertions.

## Existing and proposed checks

Existing initial61, walk30=>46. Add zero, valid over, negative/fractional, empty applicable fields and restoration.

## Model invariant

Native whole numbers capacity1–300 default100, reserved0–300 default24, walk0–300 default15. Valid capacity>=reserved+walk yields difference including zero, else Over capacity. Summary LIVE RESULT even valid over capacity; invalid integer/bounds gives — and INVALID/status guidance. Empty reserved/walk coerces zero, empty capacity invalid. No checkout, storage or external service.

Use actual state, not decorative image. Independently verify illustrated source archives, code-only package eligibility/integrity and current deployed Pages. No external actions, audio or real booking.
