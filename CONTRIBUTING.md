# Contributing

Thank you for improving the rakugo-inspired theater program. The goal is useful, well-crafted native controls, not static screenshots, repeated variants or file-count padding. Preserve the existing 25-chapter collection unless an explicit catalog change is requested. Fix real behavior, refine accessible interaction, strengthen tests, improve documentation or clarify code distribution.

## Before making a change

Read [README](README.md), [DESIGN](DESIGN.md), [architecture](docs/ARCHITECTURE.md) and the relevant chapter guide. Confirm the expected behavior from its HTML and JavaScript. All chapters have a local document-level IIFE, not a mounted custom-element API. Do not invent attributes, events, methods, state setters, modules or multi-instance guarantees. Keep public-facing guide wording tied to actual source.

Use fictional sample data. Do not include real personal records, location information, private rehearsal and calendar content or credentials. Keep fan-inspired art in the source gallery only unless separate rights review permits another use. The original code is MIT within the scope set out in [LICENSE](LICENSE); underlying franchise art, character and trademark rights are not granted. Don't add external music, anime clips or unofficial asset downloads.

## Local workflow

1. Obtain the authorized checkout and start a loopback-only HTTP server.
2. Identify the smallest meaningful file set. Do not bundle unrelated redesigns with a bug fix. Preserve existing gallery routes, folder names and native labels unless the change requires migration.
3. Validate input bounds, rejected values, keyboard interaction, screen size, reduced motion and native output. The control should perform real state changes; decorative animation alone is not enough.
4. Inspect generated DOM and downloads for text safety and correct values. Avoid introducing persistence, tracking, external requests or network services without explicitly approved design changes.
5. Update the component guide and tests to match the actual behavior. Use precise expected outcomes and describe the boundaries of source-only or unexecuted tests.
6. With a compatible installed Playwright/browser runtime, run the existing [component and gallery suite](tools/verify-all.cjs). The legacy [offline archive check](tools/verify-pack.sh) includes source artwork and is local inspection only; do not upload its archives.
7. Write a clear change summary, distinguish tests actually run from planned tests, and report limitations. See [testing](docs/TESTING.md).

## Native interaction acceptance criteria

A useful patch should retain explicit labels, keyboard operability, visible focus, usable validation feedback and readable results at 320 px, 390 px and desktop widths. Prefer native input types and button controls. Don't use decorative click-only divs in place of controls. When replacing generated lists or options, verify focus does not disappear or move unexpectedly. Use a text output or accessible state in addition to visual color and motion.

Use fictional theater conventions consistently. The cue sequencer’s manual preview total is built from authored durations, not measured audio or a running theater system. Do not add protected dialogue, songs, recordings, copied manga frames or generated audio. Paper controls use local geometry and color models rather than production print or physical craft recommendations. Theater capacity is fictional, not evidence of live venue safety or availability.

## Review and publication

Keep changes in the repository's primary branch workflow and use clear, independent change units. Do not bypass required checks, mark security findings fixed without evidence, fabricate screenshots, or claim a release is published merely because a package manifest exists. Public distribution requires original-code-only artifact review, exact runtime checks, truthful package status and respect for registry scope. See [distribution](docs/DISTRIBUTION.md) and [release](docs/RELEASE.md).

Use the issue templates for reproducible bug reports, documentation requests or accessibility gaps. Sensitive vulnerabilities belong in the private route described in [SECURITY](SECURITY.md). Rights concerns are described in [NOTICE](NOTICE.md).
