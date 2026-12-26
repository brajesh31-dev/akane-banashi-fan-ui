# Accessibility — Pause Marker

Native buttons and aria-pressed communicate state; visible bar supplements text. Button name changes with bar when marked; use position or current name. Stable buttons retain focus. Labelled slider keyboard; visible summary not live region.

## Manual acceptance

- Navigate using Tab and Shift+Tab at the real [standalone route](index.html); operate native controls with appropriate keys; verify actual focus, disabled and pressed states after redraw.
- Exercise Toggle the fourth token, read 5 SEC ESTIMATE; set pause3, read6; reset returns3 while slider stays3.
- At 930, 390, 320 CSS pixels and zoomed views inspect horizontal overflow, text wrapping, visible focus and touch geometry, including generated rows.
- Test reduced motion independently; CSS preference handling must not change model arithmetic or state. Do not infer real accessibility conformance from visual styling.
- Review visible vs announced status; a visual count alone is not a live region.

Relevant source-specific tests and limitations: Existing test marks fourth token then reset. Add second marker, toggle off, slider min/max, reset preserves slider, count actual pressed buttons.

No blanket conformance or real venue access guarantee. Use original fictional values, not private or medical data. [API](API.md) · [Testing](TESTING.md).
