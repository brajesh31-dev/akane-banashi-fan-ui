# Accessibility — Voice Cue Notes

Native labelled inputs, named Add/Download/Remove. Duplicate titles produce ambiguous names; document focus after redraw/removal, status error, no automatic edit. Text output and note count independently readable.

## Manual acceptance

- Navigate using Tab and Shift+Tab at the real [standalone route](index.html); operate native controls with appropriate keys; verify actual focus, disabled and pressed states after redraw.
- Exercise Add invented Paper cue with a generic note; remove it, then blank note rejects.
- At 930, 390, 320 CSS pixels and zoomed views inspect horizontal overflow, text wrapping, visible focus and touch geometry, including generated rows.
- Test reduced motion independently; CSS preference handling must not change model arithmetic or state. Do not infer real accessibility conformance from visual styling.
- Review visible vs announced status; a visual count alone is not a live region.

Relevant source-specific tests and limitations: Baseline verifies Add default and exact downloaded UTF-8 Greeting: Warm welcome then Remove. Additional blank title/note, duplicate titles, literal text, remove exact row, empty file and no trailing newline. Existing test downloads local text only.

No blanket conformance or real venue access guarantee. Use original fictional values, not private or medical data. [API](API.md) · [Testing](TESTING.md).
