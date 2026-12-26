/**
 * Existing DOM selector and observed-state types only.
 * No runtime JS exports, custom events, speech, playback or component constructor.
 */
export interface ChapterSelectors {
  readonly "#line": HTMLDivElement;
  readonly "#pause": HTMLInputElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
}

export type PauseSeconds = 1 | 2 | 3 | 4 | 5;
export interface ObservedPauseMarkers { readonly markedIndices: readonly number[]; readonly pause: PauseSeconds; readonly estimateSeconds: number; }
