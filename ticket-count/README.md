# Ticket Count

![Original fan-inspired scene](assets/ticket-count.webp)

An existing independent local theater-paper model in the Akane-banashi unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and behavior

Native whole numbers capacity1–300 default100, reserved0–300 default24, walk0–300 default15. Valid capacity>=reserved+walk yields difference including zero, else Over capacity. Summary LIVE RESULT even valid over capacity; invalid integer/bounds gives — and INVALID/status guidance. Empty reserved/walk coerces zero, empty capacity invalid. No checkout, storage or external service.

## Worked sample

Walk30 leaves46, walk76 leaves0, walk77 Over capacity; invalid capacity0 yields —.

The [fixture](tests/fixtures/scenario.json) records source-derived expected native behavior, not a current hosted test pass. Reload restores initial local state; there are no runtime imports or custom event hooks.

## Source and software-only distribution

```sh
npm pack ./ticket-count --offline --ignore-scripts
```

Run from full source root for local illustrated source archive, including HTML and existing art. It is not an eligible code-only artifact. Clean offline install uses exact resulting archive and lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-ticket-count@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload original JS/CSS/type declaration and software metadata/notices, no HTML, artwork or media. Use compatible authorized markup. Only after verified availability and authentication:

```sh
npm install @brajesh31-dev/akane-banashi-ticket-count@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of publication. No public npm submission.

## Scope and rights

Fictional arithmetic only, not real ticket purchase, venue compliance, occupancy safety or reservation.

Native labelled numeric input, result aria-live polite and status role=status. Distinguish zero from invalid, over text explicit; review keyboard and announcements independent of art.

MIT covers original software only, not anime IP or fan artwork. Existing illustration and source notices remain unchanged; no real affiliation, copied performance, or external action.
