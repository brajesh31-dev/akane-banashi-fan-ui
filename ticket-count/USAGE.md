# Using Ticket Count

Open [the standalone chapter](index.html) via local static HTTP. Read the existing labels and text; illustration is context.

## Fresh model

Walk30 leaves46, walk76 leaves0, walk77 Over capacity; invalid capacity0 yields —.

Initial observations:
- `#result`: text = `61`.
- `#summary`: text = `LIVE RESULT`.

Follow [fixture steps](tests/fixtures/scenario.json) using actual controls and verify text, count, values or disabled states. Reopen/reload to restore native defaults and local closure.

## Repeating and correcting

Native whole numbers capacity1–300 default100, reserved0–300 default24, walk0–300 default15. Valid capacity>=reserved+walk yields difference including zero, else Over capacity. Summary LIVE RESULT even valid over capacity; invalid integer/bounds gives — and INVALID/status guidance. Empty reserved/walk coerces zero, empty capacity invalid. No checkout, storage or external service.

Fictional arithmetic only, not real ticket purchase, venue compliance, occupancy safety or reservation.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
