/**
 * Existing DOM selectors and observed-state types only.
 * No runtime exports, custom events, constructor or playback.
 */
export interface ChapterSelectors {
  readonly "#step": HTMLInputElement;
  readonly "#captions": HTMLInputElement;
  readonly "#quiet": HTMLInputElement;
  readonly "#note": HTMLTextAreaElement;
  readonly "#notice": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
}

export interface ObservedAccessNotice { readonly stepFree: boolean; readonly captioned: boolean; readonly quietWaiting: boolean; readonly note: string; }
