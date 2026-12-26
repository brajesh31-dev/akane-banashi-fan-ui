# Akane-banashi — unofficial fan UI

![Existing illustrated rakugo theater program cover](art/diary-cover.webp)

**Twenty-five independent, functional native browser controls for fictional storytelling rehearsal, theater planning, printcraft and a small story archive.** An indigo stage curtain, warm cream paper, vermilion details, gold registration accents and tatami textures frame real interactive models, rather than a collection of decorative cards.

[Source gallery](index.html) · [All 25 chapters](#component-inventory) · [Local setup](#local-setup) · [Security](SECURITY.md) · [Contributions](CONTRIBUTING.md)

This is an unofficial non-endorsed fan project inspired by *Akane-banashi*. The source describes its illustrations as original generated fan-inspired work. The original software license does not grant rights to underlying anime or manga IP, artwork, scripts, character depictions or marks. The cover above references the existing gallery asset; it is not a standalone artwork distribution package. No endorsement or official affiliation is claimed.

## Contents

- [Purpose and boundaries](#purpose-and-boundaries)
- [Design and actual interaction](#design-and-actual-interaction)
- [Component inventory](#component-inventory)
- [Local setup](#local-setup)
- [Independent integration](#independent-integration)
- [State model and output](#state-model-and-output)
- [Technical architecture](#technical-architecture)
- [Verification and testing](#verification-and-testing)
- [Accessibility](#accessibility)
- [Privacy and security](#privacy-and-security)
- [Code distribution and releases](#code-distribution-and-releases)
- [Repository navigation](#repository-navigation)
- [Contribution and support](#contribution-and-support)
- [Rights and credits](#rights-and-credits)

## Purpose and boundaries

Akane-banashi Fan UI presents a fictional printed theater program through 25 independent chapter documents. The gallery groups the chapters, supports search and category filtering, and loads the selected document into an interactive iframe. The standalone route opens the same component source rather than a copy of its display.

The component models are intentionally local. A cue timeline advances through text and illustrated scene positions, a duration calculator performs arithmetic, a rehearsal grid compares invented availability, and theater controls update sample counts. They do not deliver real theater operations: no seat reservation, purchase, venue booking, performer notification, live caption service, microphone input, speech recording, synthesis or audio playback is supplied by the reviewed component scripts. A sample accessibility notice is not verified venue accessibility information. A sample time estimate is not a promise about real performance timing.

The authored text examples are short fictional lines. They are not a script library, official dialogue, training recording, soundtrack or reproduction of a protected performance. Keep new example inputs original and nonsensitive.

## Design and actual interaction

The [design brief](DESIGN.md) establishes a printed rakugo-inspired program with cream paper, an indigo stage, vermilion accents, tatami textures and registration marks. The first chapter adds a portrait strip that moves with the selected cue. Most other chapters derive geometry, counts, palette swatches, sort order or local text projections from a small authored state model.

- **The cue is concrete.** Story Cue Sequencer stores four cue identifiers, an order array, duration values and an undo history. Native buttons select and reorder cues, a numeric field updates seconds, manual Start and Next advance a textual preview through the cumulative schedule. This is not an automatic audio playback timeline or a voice synthesis control.
- **Planning changes are real local state.** The theater map tracks selected and reserved seats, the ticket calculator derives a sample remainder, and Audience Entry moves fictional queue groups through a local admitted/waiting model.
- **Printcraft follows values.** Curtain colors, stripe widths, tatami orientation, radial fan segments and border styles are rendered from actual user inputs. The displayed print is a local digital proof rather than a production print recommendation.
- **Archives are editable.** Checklist completion, search, calendar selections and bookmarks are visible and reversible where the individual chapter explicitly implements it. There is no shared account history.
- **Motion remains optional.** Reduced-motion styling is part of the source. Native input feedback and readable text remain the interaction foundation.

### Chapter families

| Family | Number of chapters | Main model |
|---|---:|---|
| Rehearsal | 7 | Cue ordering, timing, writable prompts and fictional performer availability |
| Theater | 6 | Sample seat/count/queue models, program print and readability previews |
| Printcraft | 6 | Native color, pattern, tile and letter-layout controls |
| Archive | 6 | Fictional records, search, calendar and paper-program organization |


## Component inventory

The list follows the existing gallery order. Component descriptions identify currently authored source behavior; the demo links are local document paths, not claims about current hosted availability or published packages.

| # | Chapter guide | Family | Existing interaction | Standalone |
|---:|---|---|---|---|
| 01 | [Story Cue Sequencer](story-cue-sequencer/README.md) | Rehearsal | Arrange four illustrated original narration cues, set their seconds, and step through the resulting scene program. Restore the previous edit with Undo. | [Demo](story-cue-sequencer/index.html) |
| 02 | [Cue Duration](cue-duration/README.md) | Rehearsal | Calculate the full running time of a fictional set from repetitions and interludes. | [Demo](cue-duration/index.html) |
| 03 | [Rehearsal Windows](rehearsal-windows/README.md) | Rehearsal | Find common sample rehearsal windows by selecting two performers’ available slots. | [Demo](rehearsal-windows/index.html) |
| 04 | [Story Beat Cards](story-beat-cards/README.md) | Rehearsal | Draft a three-part original story on labeled scene cards; edit and clear individually. | [Demo](story-beat-cards/index.html) |
| 05 | [Pause Marker](pause-marker/README.md) | Rehearsal | Place pause markers on an original narrated line and calculate its estimated reading time. | [Demo](pause-marker/index.html) |
| 06 | [Voice Cue Notes](voice-cue-notes/README.md) | Rehearsal | Keep editable original delivery cue notes and download plain text for rehearsal. | [Demo](voice-cue-notes/index.html) |
| 07 | [Program Order](program-order/README.md) | Rehearsal | Order a fictional program and switch the first and last act without duplicating entries. | [Demo](program-order/index.html) |
| 08 | [Theater Seat Map](theater-seat-map/README.md) | Theater | Select sample seats on a small stage-facing map; reserved positions cannot be changed. | [Demo](theater-seat-map/index.html) |
| 09 | [Ticket Count](ticket-count/README.md) | Theater | Find sample remaining ticket capacity after reservations and walk-ins. | [Demo](ticket-count/index.html) |
| 10 | [Audience Entry](audience-entry/README.md) | Theater | Mark fictional queue groups admitted and return a group to waiting. | [Demo](audience-entry/index.html) |
| 11 | [Program Print](program-print/README.md) | Theater | Calculate printed sheets for a sample double- or single-sided program. | [Demo](program-print/index.html) |
| 12 | [Accessibility Note Preview](accessibility-note-preview/README.md) | Theater | Compose an informational theater access notice from sample services and a free-form note. | [Demo](accessibility-note-preview/index.html) |
| 13 | [Caption Layout](caption-layout/README.md) | Theater | Preview sample caption contrast, text size and alignment without altering the original dialogue. | [Demo](caption-layout/index.html) |
| 14 | [Calligraphy Proof](calligraphy-proof/README.md) | Printcraft | Preview original lettering with different spacing and line direction on a paper proof. | [Demo](calligraphy-proof/index.html) |
| 15 | [Curtain Palette](curtain-palette/README.md) | Printcraft | Choose stage curtain colors and stripe widths to produce a live woven swatch. | [Demo](curtain-palette/index.html) |
| 16 | [Tatami Grid](tatami-grid/README.md) | Printcraft | Toggle decorative tatami tiles between two directions and count the layout. | [Demo](tatami-grid/index.html) |
| 17 | [Fan Pattern](fan-pattern/README.md) | Printcraft | Decorate a folding fan with a programmable number of paper segments and alternating colors. | [Demo](fan-pattern/index.html) |
| 18 | [Program Border](program-border/README.md) | Printcraft | Compose a print border with line style, width and ink color. | [Demo](program-border/index.html) |
| 19 | [Stage Banner](stage-banner/README.md) | Printcraft | Preview an original stage banner with custom title, background and text position. | [Demo](stage-banner/index.html) |
| 20 | [Story Card Match](story-card-match/README.md) | Archive | Match the original story symbols in a keyboard-operable memory game. | [Demo](story-card-match/index.html) |
| 21 | [Rehearsal Checklist](rehearsal-checklist/README.md) | Archive | Complete sample preparation tasks and view the live progress meter. | [Demo](rehearsal-checklist/index.html) |
| 22 | [Story Index](story-index/README.md) | Archive | Search four original sample tale titles and filter by theme. | [Demo](story-index/index.html) |
| 23 | [Event Calendar](event-calendar/README.md) | Archive | Choose a fictional program date and see the weekday and day-of-month in the calendar card. | [Demo](event-calendar/index.html) |
| 24 | [Venue Table](venue-table/README.md) | Archive | Estimate sample table capacity and spare places from a simple room layout. | [Demo](venue-table/index.html) |
| 25 | [Program Bookmarks](program-bookmarks/README.md) | Archive | Choose bookmark pages in a sample program, remove them and export an ordered list. | [Demo](program-bookmarks/index.html) |

## Local setup

Obtain an authorized checkout and start a local static server in its root. Python's standard-library server is enough:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/`, search the program, choose a chapter and experiment with its existing examples. For an isolated chapter use its folder path, for example `http://127.0.0.1:8000/cue-duration/`. Stop the server when finished. Local operation does not require runtime npm dependencies, a framework, an API key, user account or external data service. Browser-based development tests have separate tooling requirements.

Keep the source directory structure intact when viewing the illustrated gallery. The HTML points to existing WebP source art. Story Cue Sequencer's CSS additionally references its own illustration atlas in the portrait background; removing the art without redesigning the component causes a visual dependency failure. This source-only exception is addressed in [distribution](docs/DISTRIBUTION.md).

## Independent integration

The existing controls are native light-DOM document scripts. Each chapter has its own stylesheet, expected IDs and deferred IIFE script; the baseline does not expose custom elements, ES module factory exports, React props, component lifecycle methods, programmatic state setters or CustomEvent detail contracts.

For an authorized code integration:

1. Inspect the chapter's exact HTML and script selectors, and use the original markup as a reference. Preserve labels, input type and valid bounds.
2. Load its CSS in a context where standalone layout rules will not unexpectedly affect unrelated host elements. The source does not provide automatic style encapsulation.
3. Keep required document IDs unique. Since the script uses document-level selectors, an isolated iframe/document is the reliable existing integration model. Duplicating controls inside one document is not an implemented multi-instance API.
4. Use independent original or appropriately licensed artwork for host presentation. The source illustration and franchise references are not covered by the MIT code grant.
5. Observe actual UI state through native fields, attributes and rendered outputs; generated rows may be rebuilt after a change. Re-query relevant elements rather than keeping stale references.
6. Verify keyboard behavior, responsive layout and local output for the host document. Do not advertise a public component callback or hidden state-binding interface that isn't in source.

For example, a cue duration host can learn the existing inputs and displayed seconds from [Cue Duration](cue-duration/README.md) and [its script](cue-duration/cue-duration.js). A seating prototype uses the [Theater Seat Map](theater-seat-map/README.md) local selection model but must never present it as actual availability. A print demo can compare [Curtain Palette](curtain-palette/README.md) geometry against the displayed swatch without relying on externally loaded design assets.

### Source tree

```text
index.html / gallery.js / gallery.css
    └── selected chapter iframe and standalone path
        └── <chapter>/
            ├── index.html       native input and output markup
            ├── <chapter>.css    responsive standalone styles
            ├── <chapter>.js     local IIFE logic
            ├── assets/          fan-inspired source art (not code-package content)
            ├── README.md        source-specific explanation
            ├── package.json     baseline manifest
            └── LICENSE          original code only, with fan-art exclusion
```

The tree describes the source checkout. It is not a promise of installed package contents, which must be derived from a separately reviewed allowlist.

## State model and output

### Rehearsal and timing

The Story Cue Sequencer keeps cue order independent of the selected cue and preview position. Each cue's seconds contribute to the displayed total; manual preview steps calculate the elapsed total from preceding durations. An undo snapshot can restore an earlier arrangement or duration. The first chapter uses CSS background positioning to display a corresponding part of the existing source sprite artwork. It is not a music sequencer, automatic narration scheduler or media player.

Cue Duration computes a fictional running time from repetitions and interludes. Rehearsal Windows compares selected sample time slots; it does not read calendars or invite performers. Pause Marker estimates reading time using the authored sample inputs, not recorded speech or audio measurement. Voice Cue Notes stores local text and can download the current plain-text notes; it does not access microphones or synthesize a voice.

### Theater and print models

Seat selection, capacity and group admission are separate models. A reserved seat's disabled state is a sample interface constraint, not a reservation system. Ticket Count derives sample remaining capacity, Program Print calculates a sheet count, and Venue Table derives spare places from the authored inputs. A venue integration must separately establish live inventory, access requirements, safety limits, transactions and real records.

The printcraft controls alter authored SVG or CSS values. A pattern might be a real generated element count or color display even though its theme is decorative. Caption Layout and Accessibility Note Preview show fictional text in a local visual layout, not automatic captioning, translation or verified accessibility services. Use only original text and avoid private data.

### Archive and local downloads

Checklist and bookmark state belongs to that standalone document. Search narrows a local array, not a hosted archive. The calendar shows a chosen fictional date, not a user's live calendar. Download helpers where wired to native controls create browser Blob files from current example content. They do not upload the notes or share them with external services. Verify local bytes and filenames when changing a download; don't equate a successful download with external delivery.

## Technical architecture

```mermaid
flowchart TD
  A[Gallery search and group controls] --> B[Local chapter iframe]
  A --> C[Standalone chapter link]
  B --> D[Native inputs and buttons]
  C --> D
  D --> E[Local handler and model]
  E --> F[Text, list, CSS or SVG output]
  E --> G[Authored local download]
  H[Existing source WebP] --> B
  H --> I[Story Cue portrait CSS atlas]
  I --> F
```

The source gallery and its initial cue artwork have a distinct visual dependency from the other native models. None of the model layers implies an asset right, media generation system or service backend. The root gallery's inventory is authored directly in its script; each chapter owns its state and event listeners. The [architecture guide](docs/ARCHITECTURE.md) covers model boundaries, document lifecycle and source versus code-only resources.

## Verification and testing

The baseline ships real component checks, a gallery browser test and an offline source archive verifier:

- [tools/test-components.cjs](tools/test-components.cjs) runs the 25 existing chapter interactions at 930, 390 and 320 px.
- [tools/test-gallery.cjs](tools/test-gallery.cjs) verifies the root gallery and native preview behavior.
- [tools/verify-all.cjs](tools/verify-all.cjs) runs both browser suites.
- [tools/verify-pack.sh](tools/verify-pack.sh) creates local temporary full-source packs and offline installs from the baseline manifests.

With an already available compatible Playwright and Chromium runtime, run:

```sh
node tools/verify-all.cjs
```

The existing browser scripts accept PLAYWRIGHT_MODULE for a test dependency installed outside this source checkout. The component suite checks decoded images, horizontal overflow, native action results, page errors and screenshot evidence. Story Cue Sequencer's case verifies selection by Enter, focus retention, reorder, duration adjustment, manual preview step and undo. Voice Cue Notes includes an exact local text download check. Other cases cover theater state, arithmetic, print controls and archive interactions.

The legacy offline pack script expects illustrated source content in 26 manifests. It is a local source-inspection check, not a registry audit or an approved original-code-only artifact check. Do not upload its temporary archives.

```sh
bash tools/verify-pack.sh
```

The existing GitHub Actions workflow assembles a static Pages source artifact from the baseline manifest after verification. It checks 26 HTML and 26 WebP files; that gallery artifact is separate from reviewed code packages. New, pending or unavailable verification must be reported honestly. These documentation changes do not claim that a new browser run, release, package publication or Pages deployment succeeded. [TESTING](docs/TESTING.md) explains the gates.

## Accessibility

Native control semantics, text feedback, visible focus and reduced-motion handling are the relevant foundation. Story Cue Sequencer's explicit keyboard test checks focus retention after selecting a cue; the gallery uses a descriptive preview title, and generated controls carry meaningful accessible labels where authored. The baseline three-width browser tests are useful layout checks, not an accessibility compliance certification.

Review all actual buttons, sliders, inputs, visible state changes, dynamic re-rendered elements and text alternatives. Don't present Accessibility Note Preview output as a verified venue accommodation. Caption styling is a visual sample, not measured live-caption accuracy or automatic transcript generation. See [ACCESSIBILITY](docs/ACCESSIBILITY.md).

## Privacy and security

The reviewed component scripts have no network API calls, persistent local storage, audio constructors or custom event emissions. Input is handled inside the local document; reloading can reset model state. Some controls offer local downloads, which may remain on the user's device. Use fictional cue notes, titles, names and dates rather than real performer, venue, audience or calendar details.

Hosting services and browser tooling have different data boundaries from the local component. Do not share personal notes, private text, secrets, booking records or credentials in public screenshots, code examples, issues, archive artifacts or logs. See [PRIVACY](PRIVACY.md) and [SECURITY](SECURITY.md).

## Code distribution and releases

The baseline root manifest identifies `@brajesh31-dev/akane-banashi-fan-ui`, with individual source packages named `@brajesh31-dev/akane-banashi-<slug>`. These names are not confirmed public installation endpoints.

The original-code-only distribution review must exclude fan-inspired artwork and any rights-sensitive unreviewed content. The Story Cue Sequencer CSS sprite reference couples it directly to existing artwork, so it remains source-only under the current code distribution scope pending a separate rights-safe redesign or review. The other 24 native components appear to have no hardcoded artwork URL in their runtime/CSS; this technical finding is not a blanket license or completed archive review.

Actual npm staging and publication are deferred, and no public npm submission is claimed. A local package can only be called verified after an exact reviewed archive exists, its contents and installed bytes are checked, and consumer tests run without source-runtime fallback. GitHub package, release and Pages status must be verified independently. See [DISTRIBUTION](docs/DISTRIBUTION.md) and [RELEASE](docs/RELEASE.md).

## Repository navigation

| Topic | Guide or source |
|---|---|
| Visual system | [DESIGN.md](DESIGN.md) |
| Runtime/source layering | [Architecture](docs/ARCHITECTURE.md) |
| Keyboard and responsive review | [Accessibility](docs/ACCESSIBILITY.md) |
| Verification and reporting | [Testing](docs/TESTING.md) |
| Code-only packaging boundaries | [Distribution](docs/DISTRIBUTION.md) |
| Release readiness | [Release](docs/RELEASE.md) |
| Contribution and support | [CONTRIBUTING.md](CONTRIBUTING.md), [SUPPORT.md](SUPPORT.md) |
| Privacy and security | [PRIVACY.md](PRIVACY.md), [SECURITY.md](SECURITY.md) |
| Original-code and fan-art rights | [LICENSE](LICENSE), [NOTICE.md](NOTICE.md) |

## Contribution and support

Contributions should improve actual control behavior, accessibility, verifiable output, architecture, documentation or security. Do not add imitation recordings, protected narrative, copied manga panels, unnecessary dependencies, filler controls or synthetic test claims. Preserve the existing collection and source-art boundary. Follow the [contribution guide](CONTRIBUTING.md), report ordinary issues via the provided templates, and use private reporting for sensitive security findings.

## Rights and credits

Brajesh Kumar is the copyright holder identified in the existing original software license. Original code is MIT under the explicit scope limitation in [LICENSE](LICENSE). Fan-inspired illustrations and underlying rights in *Akane-banashi* are not included in that grant. All franchise rights remain with their respective holders. The title here identifies inspiration; no official relationship is implied. [NOTICE](NOTICE.md) provides the intended distribution boundary.


## Original-code archive preparation

The [audited original-code roster](tools/source-audit.json) includes 24 eligible runtime pairs. Story Cue Sequencer remains in the original illustrated gallery only. All 75 locally prepared archives across three destinations passed offline installations, 288 installed original JS/CSS byte comparisons, and 507 export resolutions. No public npm submission or registry reservation is claimed. See [distribution](docs/DISTRIBUTION.md) and [release readiness](docs/RELEASE.md).


## Verified original-code preview distribution

25 public GitHub Packages and 25 named releases (24 eligible controls and umbrella) are available. All 75 release attachments match the expected SHA-256 digests and sizes. See the [exact archive inventory](docs/STAGING-INVENTORY.md), including 50 public npm archives prepared but not submitted. Source, installed-package, CodeQL and live Pages canonical URL checks passed. The illustration-dependent Story Cue Sequencer remains source-gallery-only.
