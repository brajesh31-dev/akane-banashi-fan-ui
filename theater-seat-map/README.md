# Theater Seat Map

![Original fan-inspired scene](assets/theater-seat-map.webp)

An existing independent local theater-paper model in the Akane-banashi unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and behavior

Twelve numbered native buttons; reserved zero-based indices3 and7 correspond to displayed seats4 and8 disabled. Selected Set starts empty. Available seat click toggles membership, draw sets all aria-pressed values and n SELECTED summary. Clear empties chosen Set, preserves reserved buttons. Reserved guard is native disabled attribute (do not bypass direct handler). No seat allocation or real reservations.

## Worked sample

Toggle seats2 and5, count2, toggle2 again, count1, Clear0 keeps reserved buttons.

The [fixture](tests/fixtures/scenario.json) records source-derived expected native behavior, not a current hosted test pass. Reload restores initial local state; there are no runtime imports or custom event hooks.

## Source and software-only distribution

```sh
npm pack ./theater-seat-map --offline --ignore-scripts
```

Run from full source root for local illustrated source archive, including HTML and existing art. It is not an eligible code-only artifact. Clean offline install uses exact resulting archive and lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-theater-seat-map@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload original JS/CSS/type declaration and software metadata/notices, no HTML, artwork or media. Use compatible authorized markup. Only after verified availability and authentication:

```sh
npm install @brajesh31-dev/akane-banashi-theater-seat-map@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of publication. No public npm submission.

## Scope and rights

Fictional local seat map only; no real venue access, booking, payment, safe capacity or reservation.

Seat n accessible label, pressed toggle state, disabled reserved4/8. Disabled buttons not keyboard focusable; review accessible explanation beyond color. Stable button DOM preserves focus. Summary text not live state.

MIT covers original software only, not anime IP or fan artwork. Existing illustration and source notices remain unchanged; no real affiliation, copied performance, or external action.
