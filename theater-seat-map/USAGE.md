# Using Theater Seat Map

Open [the standalone chapter](index.html) via local static HTTP. Read the existing labels and text; illustration is context.

## Fresh model

Toggle seats2 and5, count2, toggle2 again, count1, Clear0 keeps reserved buttons.

Initial observations:
- `#summary`: text = `0 SELECTED`.
- `#seats button`: count = `12`.
- `#seats button:nth-child(4)`: disabled = `True`.
- `#seats button:nth-child(8)`: disabled = `True`.

Follow [fixture steps](tests/fixtures/scenario.json) using actual controls and verify text, count, values or disabled states. Reopen/reload to restore native defaults and local closure.

## Repeating and correcting

Twelve numbered native buttons; reserved zero-based indices3 and7 correspond to displayed seats4 and8 disabled. Selected Set starts empty. Available seat click toggles membership, draw sets all aria-pressed values and n SELECTED summary. Clear empties chosen Set, preserves reserved buttons. Reserved guard is native disabled attribute (do not bypass direct handler). No seat allocation or real reservations.

Fictional local seat map only; no real venue access, booking, payment, safe capacity or reservation.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
