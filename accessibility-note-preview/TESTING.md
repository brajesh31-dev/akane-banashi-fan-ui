# Testing — Accessibility Note Preview

The existing [browser suite](../tools/test-components.cjs) exercises 930/390/320 CSS-pixel standalone pages, narrowest reduced-motion, image decode, overflow, actual native interactions and zero page errors. With its existing browser runtime, from repository root:

```sh
TEST_ONLY=accessibility-note-preview node tools/test-components.cjs
```

This documentation pass did not execute browser gates. Record exact source/browser/width/output and blocked checks. [Fixture](tests/fixtures/scenario.json) specifies initial and step-by-step actual native expected assertions.

## Existing and proposed checks

Existing caption check count2 and note. Additional all/off, note retained without service, stable fixed order, literal markup-like text and keyboard.

## Model invariant

Three native checkboxes Step-free entrance, Captioned session, Quiet waiting area, initially only Step-free checked. Input on checkbox/textarea reads checked values and creates paragraph per selected sample service in fixed order plus a final literal paragraph for note (maxlength120), including empty note. Count selected services only, not real accessibility. No submit/export, venue inspection or verification.

Use actual state, not decorative image. Independently verify illustrated source archives, code-only package eligibility/integrity and current deployed Pages. No external actions, audio or real booking.
