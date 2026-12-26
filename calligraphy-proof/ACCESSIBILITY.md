# Calligraphy Proof: keyboard and accessible state

Native labelled text, range and checkbox with standard keyboard input. Proof itself displays actual text, not raster; count audible only if read because #summary not live and #status unused. Vertical writing may affect visual reading order but underlying textContent same. Count isn't grapheme count or accessibility metric. Review focus, wrapping of long text at narrow width and actual reader behavior separately.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
