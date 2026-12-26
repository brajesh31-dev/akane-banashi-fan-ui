# Integrating Ticket Count

Serve complete illustrated source via local HTTP, link to [standalone](index.html) or embed separately, e.g. path relative to repository root:

```html
<iframe title="Ticket Count fictional local demo" src="ticket-count/index.html"></iframe>
```

The existing script binds actual IDs in its own document; avoid concatenating duplicate IDs. Each frame owns separate local state. No runtime class, custom element, event bus or framework API. Consult [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Native whole numbers capacity1–300 default100, reserved0–300 default24, walk0–300 default15. Valid capacity>=reserved+walk yields difference including zero, else Over capacity. Summary LIVE RESULT even valid over capacity; invalid integer/bounds gives — and INVALID/status guidance. Empty reserved/walk coerces zero, empty capacity invalid. No checkout, storage or external service.

## Distribution boundary

```sh
npm pack ./ticket-count --offline --ignore-scripts
```

Run from full source root for local illustrated source archive, including HTML and existing art. It is not an eligible code-only artifact. Clean offline install uses exact resulting archive and lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-ticket-count@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload original JS/CSS/type declaration and software metadata/notices, no HTML, artwork or media. Use compatible authorized markup. Only after verified availability and authentication:

```sh
npm install @brajesh31-dev/akane-banashi-ticket-count@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of publication. No public npm submission.

Fictional arithmetic only, not real ticket purchase, venue compliance, occupancy safety or reservation.

Original illustrated source remains intact; test actual integration with [fixture](tests/fixtures/scenario.json), not assumed package exports.
