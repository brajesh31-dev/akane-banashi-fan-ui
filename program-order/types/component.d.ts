/**
 * Existing DOM selector and observed-state types only.
 * No runtime JS exports, custom events, speech, playback or component constructor.
 */
export interface ChapterSelectors {
  readonly "#rotate": HTMLButtonElement;
  readonly "#reverse": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#order": HTMLOListElement;
  readonly "#summary": HTMLSpanElement;
}

export type ProgramAct = 'Welcome' | 'Paper fan tale' | 'Interlude' | 'Farewell';
export interface ObservedProgramOrder { readonly order: readonly ProgramAct[]; readonly first: ProgramAct; }
