/**
 * Existing DOM selectors and observed-state types only.
 * No runtime exports, custom events, constructor or playback.
 */
export interface ChapterSelectors {
  readonly "#seats": HTMLDivElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#summary": HTMLSpanElement;
}

export type SeatNumber = 1|2|3|4|5|6|7|8|9|10|11|12;
export interface ObservedSeatMap { readonly selected: readonly SeatNumber[]; readonly reserved: readonly [4,8]; }
