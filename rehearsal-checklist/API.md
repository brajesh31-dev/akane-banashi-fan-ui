# Rehearsal Checklist: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#list input` | Four dynamically created native checkboxes; change updates count. |
| `#progress` | Native progress max4, value checked count. |
| `#reset` | Click clears all flags. |
| `#summary` | n/4 READY; #status unused. |

## State and model invariants

Four fixed example tasks Read original cues, Arrange cards, Check program, Review access note. Script creates native labelled checkboxes inside #list. Initial unchecked; draw counts actual #list input.checked, sets #progress.value to count, summary n/4 READY. Each checkbox change recalculates; Reset explicitly clears checked properties in all four and redraws. No history, actual rehearsal verification, accessibility certification, real theater logistics, task scheduling or external actions. Checked statement is a user-selected fictional flag only; this guide contains no actual script or performance content. Node identities remain stable after initial generation.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](rehearsal-checklist.js).
