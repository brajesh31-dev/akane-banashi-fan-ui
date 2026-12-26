# Accessibility — Story Beat Cards

Labelled select and textarea, native Save/Clear. Text count and part names distinguish state. Clarify selected part does not load saved text and Clear leaves input; check focus and wrap. Summary is visible not live status.

## Manual acceptance

- Navigate using Tab and Shift+Tab at the real [standalone route](index.html); operate native controls with appropriate keys; verify actual focus, disabled and pressed states after redraw.
- Exercise Select Middle, type an invented paper scene label, save: two written; Clear returns one.
- At 930, 390, 320 CSS pixels and zoomed views inspect horizontal overflow, text wrapping, visible focus and touch geometry, including generated rows.
- Test reduced motion independently; CSS preference handling must not change model arithmetic or state. Do not infer real accessibility conformance from visual styling.
- Review visible vs announced status; a visual count alone is not a live region.

Relevant source-specific tests and limitations: Existing test selects middle, saves generic line then clears. Add trim/whitespace clearing, overwrite same part count stable, set all three, literal markup-like text and clear not textarea reset.

No blanket conformance or real venue access guarantee. Use original fictional values, not private or medical data. [API](API.md) · [Testing](TESTING.md).
