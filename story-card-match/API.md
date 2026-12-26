# Story Card Match: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#deck > button` | Six rebuilt native click targets, text '?' or symbol, aria-label Card N [open symbol/matched]. |
| `#reset` | Click clears matched/open/moves but preserves fixed order. |
| `#summary` | pairs/3 MATCHED · moves MOVES; #status unused. |

## State and model invariants

Six fixed fictional symbol cards Fan, Bell, Moon, Bell, Fan, Moon. Private open index array, matched index Set, moves counter. Initial all hidden '?' with moves0. First unmatched card reveals; choosing second different index increments moves. Matching pair adds both indices to matched and clears open; unmatched pair stays visible until next active card click, which first clears old pair then attempts new reveal. Clicking the same currently open first card or an already matched card does not add a move. Subtle implementation: with open mismatch pair length2, clicking already matched card clears internal open then returns before draw, so prior mismatch may remain visually visible until next successful redraw; don't claim all visual state changes immediately for that ignored action. Matched cards not disabled, clicks ignored. Every successful reveal rebuilds all six and explicitly restores focus to clicked index. Restart resets open/matched/moves, not shuffled random order. Symbols are generic fictional icon names, not reproduced dialogue, anime art or musical material.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](story-card-match.js).
