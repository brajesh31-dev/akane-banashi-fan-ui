/**
 * Existing DOM selectors and observed-state types only.
 * No runtime exports, custom events, constructor or playback.
 */
export interface ChapterSelectors {
  readonly "#pages": HTMLInputElement;
  readonly "#copies": HTMLInputElement;
  readonly "#sides": HTMLInputElement;
  readonly "#result": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export interface PrintInputs { readonly pages: number; readonly copies: number; readonly sides: 1|2; }
export type PrintDisplay = `${number} sheets` | '—';
