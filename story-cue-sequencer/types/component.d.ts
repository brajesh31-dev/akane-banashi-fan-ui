/**
 * Existing DOM selector and observed-state types only.
 * No runtime JS exports, custom events, speech, playback or component constructor.
 */
export interface ChapterSelectors {
  readonly "#seconds": HTMLInputElement;
  readonly "#apply": HTMLButtonElement;
  readonly "#earlier": HTMLButtonElement;
  readonly "#later": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#start": HTMLButtonElement;
  readonly "#next": HTMLButtonElement;
  readonly "#stop": HTMLButtonElement;
  readonly "#cues": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#stage": HTMLDivElement;
  readonly "#clock": HTMLDivElement;
  readonly "#status": HTMLParagraphElement;
}

export type CueId = 0 | 1 | 2 | 3;
export interface ObservedCue { readonly label: string; readonly seconds: number; readonly chosen: boolean; }
export interface ObservedSequencer { readonly cues: readonly ObservedCue[]; readonly summary: string; readonly clock: string; }
