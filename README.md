# Akane-banashi — Unofficial Fan UI

25 independent functional original rakugo-inspired cue, rehearsal, theater, printcraft and archive controls. Inspired by Akane-banashi, #14 in [Anime Corner Spring 2026](https://animecorner.me/spring-2026-anime-of-the-season-rankings/). Original generated fan-inspired illustrations; no official images, copied frames, logos or scripts. This is not endorsed or affiliated. MIT covers original software only, not anime IP or artwork. Sample local theater activities; no real booking or external actions.

Open index.html via a local static server or each component independently without network. Local package install: `npm install --offline ./component-archive.tgz`. Registry publication not performed.

## Components

- [Story Cue Sequencer](story-cue-sequencer/): Arrange four illustrated original narration cues, set their seconds, and step through the resulting scene program. Restore the previous edit with Undo.
- [Cue Duration](cue-duration/): Calculate the full running time of a fictional set from repetitions and interludes.
- [Rehearsal Windows](rehearsal-windows/): Find common sample rehearsal windows by selecting two performers’ available slots.
- [Story Beat Cards](story-beat-cards/): Draft a three-part original story on labeled scene cards; edit and clear individually.
- [Pause Marker](pause-marker/): Place pause markers on an original narrated line and calculate its estimated reading time.
- [Voice Cue Notes](voice-cue-notes/): Keep editable original delivery cue notes and download plain text for rehearsal.
- [Program Order](program-order/): Order a fictional program and switch the first and last act without duplicating entries.
- [Theater Seat Map](theater-seat-map/): Select sample seats on a small stage-facing map; reserved positions cannot be changed.
- [Ticket Count](ticket-count/): Find sample remaining ticket capacity after reservations and walk-ins.
- [Audience Entry](audience-entry/): Mark fictional queue groups admitted and return a group to waiting.
- [Program Print](program-print/): Calculate printed sheets for a sample double- or single-sided program.
- [Accessibility Note Preview](accessibility-note-preview/): Compose an informational theater access notice from sample services and a free-form note.
- [Caption Layout](caption-layout/): Preview sample caption contrast, text size and alignment without altering the original dialogue.
- [Calligraphy Proof](calligraphy-proof/): Preview original lettering with different spacing and line direction on a paper proof.
- [Curtain Palette](curtain-palette/): Choose stage curtain colors and stripe widths to produce a live woven swatch.
- [Tatami Grid](tatami-grid/): Toggle decorative tatami tiles between two directions and count the layout.
- [Fan Pattern](fan-pattern/): Decorate a folding fan with a programmable number of paper segments and alternating colors.
- [Program Border](program-border/): Compose a print border with line style, width and ink color.
- [Stage Banner](stage-banner/): Preview an original stage banner with custom title, background and text position.
- [Story Card Match](story-card-match/): Match the original story symbols in a keyboard-operable memory game.
- [Rehearsal Checklist](rehearsal-checklist/): Complete sample preparation tasks and view the live progress meter.
- [Story Index](story-index/): Search four original sample tale titles and filter by theme.
- [Event Calendar](event-calendar/): Choose a fictional program date and see the weekday and day-of-month in the calendar card.
- [Venue Table](venue-table/): Estimate sample table capacity and spare places from a simple room layout.
- [Program Bookmarks](program-bookmarks/): Choose bookmark pages in a sample program, remove them and export an ordered list.

## Verification

Run `node tools/verify-all.cjs` with Playwright and `bash tools/verify-pack.sh` for clean offline archives.
