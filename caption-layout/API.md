# Caption Layout — actual native DOM API

[Markup](index.html), [runtime](caption-layout.js), [style](caption-layout.css). The immediately invoked script requires compatible named DOM and one document; neither a custom element nor exported class.

| Native selector | DOM type | Trigger | Actual behavior |
| --- | --- | --- | --- |
| `#size` | `HTMLInputElement` | input | 16–32 default20 |
| `#align` | `HTMLSelectElement` | input | left/center/right |
| `#dark` | `HTMLInputElement` | input | Toggle dark theme |

| Output | Native type | Observed state |
| --- | --- | --- |
| `#caption` | `HTMLDivElement` | Fixed text with fontSize, textAlign, background and color styles |
| `#summary` | `HTMLSpanElement` | n PX · ALIGN |

## State transitions

Native size16–32 default20, select left/center/right default left and dark checkbox unchecked. Native input writes style.fontSize value px, textAlign selected, background dark #182332 or light #fff9e8, foreground dark #fff or light #25364c. Summary size PX · uppercase alignment. Fixed original generic caption text unchanged. No text editing, timed caption stream, recording, audio, export or actual accessibility measurement.

Programmatic property assignment alone does not dispatch native input/change; use actual normal controls. Generated button actions are addressed by actual selector or name. No custom events, runtime exports, form association, network service, playback, persistence. [DOM declarations](types/component.d.ts) describe observed state, not executable API; [contract data](contracts/component.json) and [fixture](tests/fixtures/scenario.json) specify actual state.

Fictional local typography only; no captured dialogue, transcription, audio, actual access promise or network.
