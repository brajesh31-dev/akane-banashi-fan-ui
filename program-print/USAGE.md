# Using Program Print

Open [the standalone chapter](index.html) via local static HTTP. Read the existing labels and text; illustration is context.

## Fresh model

Pages7 copies20 sides2 yields80 because four per copy, sides1 gives140, sides3 invalid.

Initial observations:
- `#result`: text = `80 sheets`.
- `#summary`: text = `LIVE RESULT`.

Follow [fixture steps](tests/fixtures/scenario.json) using actual controls and verify text, count, values or disabled states. Reopen/reload to restore native defaults and local closure.

## Repeating and correcting

Native integer pages1–60 default8, copies1–300 default20, sides1–2 default2. Validate integer limits, valid ceil(pages/sides)*copies sheets; round up per copy rather than across combined pages. Invalid => — and INVALID/status limits. Valid summary LIVE RESULT and status one sheet count per copy, no printing. No print dialog, file or real printing.

Fictional paper arithmetic, not actual print job, manufacturing specification, purchasing or cost.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
