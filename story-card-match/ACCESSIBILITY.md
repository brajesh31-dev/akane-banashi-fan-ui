# Story Card Match: keyboard and accessible state

Native buttons labelled Card N hidden, Card N symbol when open, Card N matched when done. Revealed text actual symbol; matched label not name, but matched status available. Explicit focus restoration after successful reveal supports keyboard; ignored matched click after mismatch does not redraw. No aria-pressed/disabled for matches, do not claim toggle semantics or automatic timed hide. #summary not live and #status unused; read progress on demand.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
