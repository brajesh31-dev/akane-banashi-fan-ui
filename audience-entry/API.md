# Audience Entry — actual native DOM API

[Markup](index.html), [runtime](audience-entry.js), [style](audience-entry.css). The immediately invoked script requires compatible named DOM and one document; neither a custom element nor exported class.

| Native selector | DOM type | Trigger | Actual behavior |
| --- | --- | --- | --- |
| `#admit` | `HTMLButtonElement` | click | Admit next group |
| `#back` | `HTMLButtonElement` | click | Return latest group to waiting |

| Output | Native type | Observed state |
| --- | --- | --- |
| `#queue` | `HTMLDivElement` | Three group rows named Admitted or Waiting |
| `#summary` | `HTMLSpanElement` | Guest sum + ADMITTED |

## State transitions

Fixed local groups A4, B2, C6 guests. State prefix length n=0. Admit increments, Back decrements, native disabled endpoints n3 and n0. Rows show group name/guests and Admitted if i<n else Waiting. Summary guest sum of admitted prefix not group count. No arbitrary group reordering, storage or real admissions.

Programmatic property assignment alone does not dispatch native input/change; use actual normal controls. Generated button actions are addressed by actual selector or name. No custom events, runtime exports, form association, network service, playback, persistence. [DOM declarations](types/component.d.ts) describe observed state, not executable API; [contract data](contracts/component.json) and [fixture](tests/fixtures/scenario.json) specify actual state.

Fictional symbolic groups; no real attendee list, security or actual venue access or safety advice.
