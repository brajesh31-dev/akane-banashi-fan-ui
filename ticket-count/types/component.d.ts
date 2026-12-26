/**
 * Existing DOM selectors and observed-state types only.
 * No runtime exports, custom events, constructor or playback.
 */
export interface ChapterSelectors {
  readonly "#capacity": HTMLInputElement;
  readonly "#reserved": HTMLInputElement;
  readonly "#walk": HTMLInputElement;
  readonly "#result": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export interface TicketInputs { readonly capacity: number; readonly reserved: number; readonly walk: number; }
export type TicketDisplay = `${number}` | 'Over capacity' | '—';
