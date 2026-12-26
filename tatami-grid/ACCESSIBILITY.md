# Tatami Grid: keyboard and accessible state

Native buttons labelled Mat N, aria-pressed true meaning vertical and arrows visibly distinguish. The label doesn't explicitly name orientation, but state and summary convey selection. Focus after click restored at same index; Reset leaves own focus. #summary not live and #status unused. No grid navigation role; Tab/Space/Enter normal.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
