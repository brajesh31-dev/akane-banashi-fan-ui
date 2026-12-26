# Accessibility Note Preview — actual native DOM API

[Markup](index.html), [runtime](accessibility-note-preview.js), [style](accessibility-note-preview.css). The immediately invoked script requires compatible named DOM and one document; neither a custom element nor exported class.

| Native selector | DOM type | Trigger | Actual behavior |
| --- | --- | --- | --- |
| `#step` | `HTMLInputElement` | input | Step-free sample default checked |
| `#captions` | `HTMLInputElement` | input | Captioned sample |
| `#quiet` | `HTMLInputElement` | input | Quiet waiting sample |
| `#note` | `HTMLTextAreaElement` | input | Freeform sample maxlength120 |

| Output | Native type | Observed state |
| --- | --- | --- |
| `#notice` | `HTMLDivElement` | One paragraph per selected service plus note |
| `#summary` | `HTMLSpanElement` | n SAMPLE SERVICES |

## State transitions

Three native checkboxes Step-free entrance, Captioned session, Quiet waiting area, initially only Step-free checked. Input on checkbox/textarea reads checked values and creates paragraph per selected sample service in fixed order plus a final literal paragraph for note (maxlength120), including empty note. Count selected services only, not real accessibility. No submit/export, venue inspection or verification.

Programmatic property assignment alone does not dispatch native input/change; use actual normal controls. Generated button actions are addressed by actual selector or name. No custom events, runtime exports, form association, network service, playback, persistence. [DOM declarations](types/component.d.ts) describe observed state, not executable API; [contract data](contracts/component.json) and [fixture](tests/fixtures/scenario.json) specify actual state.

Fictional sample access notice, not actual services, compliance or access guarantee. No personal health or accessibility request data.
