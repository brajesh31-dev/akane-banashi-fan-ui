# Using Story Beat Cards

Open [the standalone chapter](index.html) using a local HTTP server. The fan-inspired illustration is context; the native controls and text communicate actual local model state.

## Fresh model and worked example

Select Middle, type an invented paper scene label, save: two written; Clear returns one.

Initial observations:
- `#summary`: text = `1/3 WRITTEN`.
- `#beats .card`: count = `3`.
- `#beats .card:nth-child(2) p`: text = `Blank`.

The [fixture](tests/fixtures/scenario.json) records the chosen sample actions and output checks. Observe each result from actual native control operation, not an image or invented API. Reload resets the local closure and native markup.

## Correcting and repeating state

Three fixed slots Beginning/Middle/Ending; initially first has local fictional text, others empty. Select native category, textarea maxlength100. Save trims current textarea and stores it at selectedIndex, overwriting existing field including blank. Clear sets selected card to empty but does not clear textarea. Render three cards labeled by part, value or Blank, and count truthy stored parts /3 WRITTEN. Part selection alone does not populate textarea or commit. No drag/reorder, undo, download, dialogue source or persistent save. Use original generic synthetic text only.

Fictional original written sample only; no protected script, copied dialogue, private notes or external communication.

See [API](API.md), [accessibility](ACCESSIBILITY.md) and [testing](TESTING.md).
