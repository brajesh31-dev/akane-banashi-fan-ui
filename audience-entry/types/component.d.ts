/**
 * Existing DOM selectors and observed-state types only.
 * No runtime exports, custom events, constructor or playback.
 */
export interface ChapterSelectors {
  readonly "#admit": HTMLButtonElement;
  readonly "#back": HTMLButtonElement;
  readonly "#queue": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
}

export type QueueGroup = 'A' | 'B' | 'C';
export type QueueState = 'Admitted' | 'Waiting';
export interface ObservedQueueRow { readonly group: QueueGroup; readonly guests: number; readonly state: QueueState; }
