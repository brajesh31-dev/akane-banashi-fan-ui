# Event Calendar: keyboard and accessible state

Native date field labelled by original HTML; browser keyboard/date picker varies. Card displays day number and formatted text; summary preserves exact date. #status not used and no live summary guarantee. Check empty state and long locale-formatted string at narrow viewport. No real booking or announcement.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
