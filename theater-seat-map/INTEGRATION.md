# Integrating Theater Seat Map

Serve complete illustrated source via local HTTP, link to [standalone](index.html) or embed separately, e.g. path relative to repository root:

```html
<iframe title="Theater Seat Map fictional local demo" src="theater-seat-map/index.html"></iframe>
```

The existing script binds actual IDs in its own document; avoid concatenating duplicate IDs. Each frame owns separate local state. No runtime class, custom element, event bus or framework API. Consult [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Twelve numbered native buttons; reserved zero-based indices3 and7 correspond to displayed seats4 and8 disabled. Selected Set starts empty. Available seat click toggles membership, draw sets all aria-pressed values and n SELECTED summary. Clear empties chosen Set, preserves reserved buttons. Reserved guard is native disabled attribute (do not bypass direct handler). No seat allocation or real reservations.

## Distribution boundary

```sh
npm pack ./theater-seat-map --offline --ignore-scripts
```

Run from full source root for local illustrated source archive, including HTML and existing art. It is not an eligible code-only artifact. Clean offline install uses exact resulting archive and lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-theater-seat-map@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload original JS/CSS/type declaration and software metadata/notices, no HTML, artwork or media. Use compatible authorized markup. Only after verified availability and authentication:

```sh
npm install @brajesh31-dev/akane-banashi-theater-seat-map@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of publication. No public npm submission.

Fictional local seat map only; no real venue access, booking, payment, safe capacity or reservation.

Original illustrated source remains intact; test actual integration with [fixture](tests/fixtures/scenario.json), not assumed package exports.
