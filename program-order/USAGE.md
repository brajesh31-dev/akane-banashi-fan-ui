# Using Program Order

Open [the standalone chapter](index.html) using a local HTTP server. The fan-inspired illustration is context; the native controls and text communicate actual local model state.

## Fresh model and worked example

Rotate (Paper fan tale first), Reverse (Welcome first), Reset original full order.

Initial observations:
- `#summary`: text = `Welcome FIRST`.
- `#order li`: count = `4`.
- `#order li:last-child`: text = `Farewell`.

The [fixture](tests/fixtures/scenario.json) records the chosen sample actions and output checks. Observe each result from actual native control operation, not an image or invented API. Reload resets the local closure and native markup.

## Correcting and repeating state

Fixed initial Welcome, Paper fan tale, Interlude, Farewell. Rotate moves first to end. Reverse reverses the entire current list, not merely swapping first and last acts; each item remains unique. Reset restores original array. Render ordered list of literal titles and summary first title FIRST. No editing, scheduling, export or saved program.

Fictional original sample program names, no real performance schedule, booking, narration or sound.

See [API](API.md), [accessibility](ACCESSIBILITY.md) and [testing](TESTING.md).
