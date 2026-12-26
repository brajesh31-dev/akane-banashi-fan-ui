/**
 * Existing DOM selector and observed-state types only.
 * No runtime JS exports, custom events, speech, playback or component constructor.
 */
export interface ChapterSelectors {
  readonly "#title": HTMLInputElement;
  readonly "#note": HTMLTextAreaElement;
  readonly "#add": HTMLButtonElement;
  readonly "#export": HTMLButtonElement;
  readonly "#notes": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}

export interface ObservedVoiceNote { readonly title: string; readonly note: string; }
export type VoiceNotesDownloadName = 'cue-notes.txt';
