/**
 * Existing DOM selector and observed-state types only.
 * No runtime JS exports, custom events, speech, playback or component constructor.
 */
export interface ChapterSelectors {
  readonly "#length": HTMLInputElement;
  readonly "#count": HTMLInputElement;
  readonly "#pause": HTMLInputElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#result": HTMLDivElement;
  readonly "#status": HTMLParagraphElement;
}

export interface CueDurationInputs { readonly length: number; readonly count: number; readonly pause: number; }
export type DurationDisplay = `${number} seconds` | '—';
