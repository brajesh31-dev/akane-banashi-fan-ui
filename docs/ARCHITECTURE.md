# Source architecture and integration boundaries

## Application layers

The repository has two runtime layers. The root gallery creates its 25 chapter cards from a static array in gallery.js, filters by text and family, sets the active preview description and iframe URL, and updates selected states. It uses ResizeObserver to fit the embedded document, and a direct standalone link for each chapter. The underlying chapter remains the same local HTML file in both modes.

Each chapter supplies native document markup, a CSS stylesheet, an IIFE JavaScript script, local WebP gallery art and supporting manifest/documentation. There is no framework, service API, shared component state or JavaScript module export in the audited baseline. The components use document-level query selectors and event handlers; their required IDs form part of the authored markup contract. There are no CustomEvent emissions or advertised programmatic setter/getter APIs.

## State flow

```mermaid
flowchart TD
  A[Native input or button] --> B[Local chapter handler]
  B --> C[Validation or calculation]
  C --> D[Local in-memory model]
  D --> E[DOM output, labels, lists and geometry]
  D --> F[Authored local download]
  G[Local artwork in source document] --> E
```

Not every control has every layer. A direct range-to-style calculation may not have a separate persistent model; a list editor can maintain an array, while a timing calculation can derive a value from numeric fields. Do not assume that each control has undo, export or an external state signal merely because another chapter provides it.

## Rehearsal and theater models

Story Cue Sequencer keeps four cue identifiers, order, durations, selected cue, manual preview index and undo snapshots. The preview total is the sum of durations; the clock displays elapsed seconds from preceding cues rather than playing media. Its portrait selector changes a CSS background position against the existing artwork sprite. Cue Duration uses repetitions and interludes; Rehearsal Windows finds a local intersection of two fictional availability selections. Pause Marker calculates a sample duration estimate. These are not real performer calendars, recorded speech, sound playback or live timekeeping services.

Theater controls model seats, fictional queue admission, capacity, print quantities and sample notice text. Marking a seat or admitting a queue group changes the page model; it does not reserve a seat, process payment, or admit an audience member. Printcraft uses SVG paths, CSS geometry, colors and arrays to calculate decorative proofs. Archive controls model local checklists, bookmarks and fictional story titles. No live venue inventory or actual accessibility verification exists.

## Consumer integration

Use the exact chapter's original HTML markup as a reference. Keep required field IDs, semantics and labels; load the stylesheet and deferred script in its intended document. A source page can be embedded in a local same-origin iframe with a descriptive title. Source art remains a separate rights-sensitive resource. Story Cue Sequencer is specifically source-only because its portrait CSS contains a hardcoded relative artwork atlas URL; substituting generic art requires a separately designed and verified adaptation. A code-only deployment should use appropriate host assets and verify all references.

Do not execute multiple IIFEs against duplicated IDs in one document. The authored source does not expose a factory, scoped root parameter, teardown or lifecycle contract. A host that needs reusable multi-instance mounting must implement and independently test such a redesign as a separate change, not document it as current behavior.

Generated rows and buttons may be replaced on each render. Re-query controls after changes; don't retain stale references. Use the native visible outputs as the integration contract. Never inject untrusted input as HTML or assume that a visual label is a secure data channel.

## Download and network boundaries

Components use native download helpers where authored. Blob URL creation and a temporary local link create browser files; revoke the URL when no longer needed. Do not route a local export to a server without a separate design and privacy review. The source does not include account storage or a service endpoint. In a host, implement any desired save/restore explicitly and disclose it.

The root Pages workflow builds a static artifact from its source manifest after verification. Since the baseline manifest includes source gallery artwork, it is a hosting/source artifact, not a reviewed plain-code package. Code-only distribution must follow [DISTRIBUTION](DISTRIBUTION.md).

## Change review

Before modifying an input handler, identify initial state, native action, model validation, expected output and error/disabled behavior. Preserve exact native event semantics; do not invent custom API contracts. Review link and resource paths, focused elements after render, minimum layouts, reduced motion, and local export bytes. Record test evidence using [TESTING](TESTING.md).
