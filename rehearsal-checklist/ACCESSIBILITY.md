# Rehearsal Checklist: keyboard and accessible state

Native input within label gives task name and checked state; Tab/Space. Native progress bar numeric max4; selected count text gives meaningful alternative. Progress has no explicit aria-label from source; test whether surrounding context adequate rather than claim certified. #summary not live and #status unused. Reset leaves native controls in place and checkboxes remain focusable.

## Review procedure

Use keyboard only to follow [worked interaction](USAGE.md), then read actual text/label outputs described in the [native DOM API](API.md). Inspect focus after controls that rebuild descendant nodes rather than assuming it is preserved. At narrow width verify no horizontal overflow, no clipped actual controls, sufficient focus visibility and readable labels. Review motion preferences independently; a static source inspection cannot establish assistive technology behavior, target size, contrast compliance or WCAG certification.

The existing illustration has alternative text describing its fan-inspired scene; it is not the control. Preserve labels and native semantics while separating decorative art from original-code-only packages.
