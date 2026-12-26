# Event Calendar: actual native interface

There is no exported JS API, custom element, CustomEvent, or event.detail state object. Runtime uses fixed document-wide selectors and a private IIFE. Native input/change/click notifications are the real interaction paths, and visible DOM contains the observed state.

| Native selector / dynamic output | Actual behavior |
| --- | --- |
| `#date` | Native date default2026-12-24, change event (not input-only). |
| `#day` | UTC day number or em dash. |
| `#weekday` | English locale weekday/month/year string or empty. |
| `#summary` | Exact date string or NO DATE; #status unused. |

## State and model invariants

One native date input default2026-12-24. On change reads YYYY-MM-DD supported native value; if blank, summary NO DATE, day em dash and weekday string empty. For nonempty, new Date with T12:00:00Z fixed UTC noon, day via getUTCDate and formatted date via Intl.DateTimeFormat('en',{weekday:'long',month:'long',year:'numeric',timeZone:'UTC'}). The weekday label is combined month/year/weekday in implementation locale format, not just isolated weekday. E.g. en environment may output December 2026 Thursday at default and February 2028 Tuesday for leap day. The current date is fixed seed, no actual performance date, reminder, calendar invitation or venue schedule. No timezone conversion or local date shift. Month/day/year from date input, not actual observatory/weather data. No date calculations beyond displayed card.

## Export boundary

None.

A host should not interpret visual changes as a remote action or modify generated markup to mutate private state. Do not log/send user-provided strings or fictional record details beyond intended local use. See [static source contract](contracts/component.json) and [runtime](event-calendar.js).
