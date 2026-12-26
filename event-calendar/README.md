# Event Calendar

![Original fan-inspired decorative chapter illustration](assets/event-calendar.webp)

[Usage](USAGE.md) · [Native DOM API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration and distribution](INTEGRATION.md) · [Contract](contracts/component.json) · [Scenario fixtures](tests/fixtures/scenario.json)

## Local model

One native date input default2026-12-24. On change reads YYYY-MM-DD supported native value; if blank, summary NO DATE, day em dash and weekday string empty. For nonempty, new Date with T12:00:00Z fixed UTC noon, day via getUTCDate and formatted date via Intl.DateTimeFormat('en',{weekday:'long',month:'long',year:'numeric',timeZone:'UTC'}). The weekday label is combined month/year/weekday in implementation locale format, not just isolated weekday. E.g. en environment may output December 2026 Thursday at default and February 2028 Tuesday for leap day. The current date is fixed seed, no actual performance date, reminder, calendar invitation or venue schedule. No timezone conversion or local date shift. Month/day/year from date input, not actual observatory/weather data. No date calculations beyond displayed card.

## Worked practice

Select hypothetical 2028-02-29; summary same ISO string, day29, weekday formatter contains Tuesday with February2028. Clear field ->NO DATE, day em dash/empty weekday. Reload seed2026-12-24. This date exercise does not create events.

This is an independent, unofficial fan-themed demonstration. Artwork frames the code's local interaction and is not part of any MIT license grant for original software. No official artwork, endorsement, real performance booking, authentication or external service is implied. The educational model is fictional; no scripts, music, audio or recognizable protected performance material are generated or reproduced.

## Developer integration

Open the complete [standalone page](index.html) and keep its [stylesheet](event-calendar.css), [runtime](event-calendar.js) and original source asset paths. The script runs in its own browser document and its selectors are document-wide; it is not a custom element or importable class. Use iframe isolation for multiple components. Its real inputs and outputs are described in [API](API.md); no synthetic custom event or public constructor is supplied.

Reserved package identity: `@brajesh31-dev/akane-banashi-event-calendar@0.1.0` ([manifest](package.json)). Existing illustrated source uses art-inclusive files; [integration guidance](INTEGRATION.md) distinguishes a future code-only package, not a published registry version. Public npm remains deferred. MIT applies to original code only ([license](LICENSE)).

## Verification

Check leap day and empty date, weekday semantic Tuesday rather than assert brittle Intl punctuation. Fixture asserts date and day values, separate browser review confirms weekday label. Dates hypothetical.

The documentation audit verified JavaScript syntax without executing it, relative links and the source-derived fixture schema. The scenario data are proposed native interaction checks, not a report that a browser ran them. No new source, artwork, music/audio, export file or public artifact was produced.
