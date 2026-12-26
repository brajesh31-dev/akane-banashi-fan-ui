/**
 * Existing DOM selector and observed-state types only.
 * No runtime JS exports, custom events, speech, playback or component constructor.
 */
export interface ChapterSelectors {
  readonly "#part": HTMLSelectElement;
  readonly "#line": HTMLTextAreaElement;
  readonly "#save": HTMLButtonElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#beats": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
}

export type BeatPart = 'Beginning' | 'Middle' | 'Ending';
export type StoryBeatSlots = readonly [string,string,string];
export interface ObservedStoryBeats { readonly slots: StoryBeatSlots; readonly written: number; }
