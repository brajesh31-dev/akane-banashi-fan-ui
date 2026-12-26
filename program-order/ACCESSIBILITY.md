# Accessibility — Program Order

Native labelled Rotate/Reverse/Reset and semantic ordered list, textual first indicator. Verify Tab/buttons, result focus stable since list only replaced, full order not just summary, and wrapping narrow layout.

## Manual acceptance

- Navigate using Tab and Shift+Tab at the real [standalone route](index.html); operate native controls with appropriate keys; verify actual focus, disabled and pressed states after redraw.
- Exercise Rotate (Paper fan tale first), Reverse (Welcome first), Reset original full order.
- At 930, 390, 320 CSS pixels and zoomed views inspect horizontal overflow, text wrapping, visible focus and touch geometry, including generated rows.
- Test reduced motion independently; CSS preference handling must not change model arithmetic or state. Do not infer real accessibility conformance from visual styling.
- Review visible vs announced status; a visual count alone is not a live region.

Relevant source-specific tests and limitations: Existing checks first after Rotate and Reverse. Add exact list positions both actions, repeated rotation cycle, reverse twice, Reset and uniqueness.

No blanket conformance or real venue access guarantee. Use original fictional values, not private or medical data. [API](API.md) · [Testing](TESTING.md).
