# Program Print — actual native DOM API

[Markup](index.html), [runtime](program-print.js), [style](program-print.css). The immediately invoked script requires compatible named DOM and one document; neither a custom element nor exported class.

| Native selector | DOM type | Trigger | Actual behavior |
| --- | --- | --- | --- |
| `#pages` | `HTMLInputElement` | input | 1–60 default8 |
| `#copies` | `HTMLInputElement` | input | 1–300 default20 |
| `#sides` | `HTMLInputElement` | input | 1–2 default2 |

| Output | Native type | Observed state |
| --- | --- | --- |
| `#result` | `HTMLDivElement` | n sheets or — |
| `#summary` | `HTMLSpanElement` | LIVE RESULT or INVALID |
| `#status` | `HTMLParagraphElement` | Per-copy explanation or limits |

## State transitions

Native integer pages1–60 default8, copies1–300 default20, sides1–2 default2. Validate integer limits, valid ceil(pages/sides)*copies sheets; round up per copy rather than across combined pages. Invalid => — and INVALID/status limits. Valid summary LIVE RESULT and status one sheet count per copy, no printing. No print dialog, file or real printing.

Programmatic property assignment alone does not dispatch native input/change; use actual normal controls. Generated button actions are addressed by actual selector or name. No custom events, runtime exports, form association, network service, playback, persistence. [DOM declarations](types/component.d.ts) describe observed state, not executable API; [contract data](contracts/component.json) and [fixture](tests/fixtures/scenario.json) specify actual state.

Fictional paper arithmetic, not actual print job, manufacturing specification, purchasing or cost.
