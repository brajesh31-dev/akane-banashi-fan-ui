/**
 * Existing DOM selectors and observed-state types only.
 * No runtime exports, custom events, constructor or playback.
 */
export interface ChapterSelectors {
  readonly "#size": HTMLInputElement;
  readonly "#align": HTMLSelectElement;
  readonly "#dark": HTMLInputElement;
  readonly "#caption": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
}

export type CaptionAlignment = 'left' | 'center' | 'right';
export interface ObservedCaptionStyle { readonly sizePx: number; readonly alignment: CaptionAlignment; readonly dark: boolean; }
