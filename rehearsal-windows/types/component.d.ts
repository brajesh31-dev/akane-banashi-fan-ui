/**
 * Existing DOM selector and observed-state types only.
 * No runtime JS exports, custom events, speech, playback or component constructor.
 */
export interface ChapterSelectors {
  readonly "#slots": HTMLDivElement;
  readonly "#windows": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
}

export type RehearsalSlot = '09:00' | '11:00' | '14:00' | '16:00';
export interface ObservedAvailability { readonly performerOne: readonly RehearsalSlot[]; readonly performerTwo: readonly RehearsalSlot[]; readonly common: readonly RehearsalSlot[]; }
