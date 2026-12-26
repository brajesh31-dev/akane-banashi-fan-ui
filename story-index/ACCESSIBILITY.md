# Story Index: keyboard and accessible state

Native labelled text and select keyboard/touch. Cards rendered inert text divs, not links or focus targets. Summary count explicitly zero when no matches; #status unused, no live update guarantee. Keep textual cards, no reliance on art. Dynamic list rebuilt but focus remains input/select during normal filtering.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
