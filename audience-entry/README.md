# Audience Entry

![Original fan-inspired scene](assets/audience-entry.webp)

An existing independent local theater-paper model in the Akane-banashi unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and behavior

Fixed local groups A4, B2, C6 guests. State prefix length n=0. Admit increments, Back decrements, native disabled endpoints n3 and n0. Rows show group name/guests and Admitted if i<n else Waiting. Summary guest sum of admitted prefix not group count. No arbitrary group reordering, storage or real admissions.

## Worked sample

Admit A4, B2, C6 shows 4/6/12; Back yields6, then4 then0.

The [fixture](tests/fixtures/scenario.json) records source-derived expected native behavior, not a current hosted test pass. Reload restores initial local state; there are no runtime imports or custom event hooks.

## Source and software-only distribution

```sh
npm pack ./audience-entry --offline --ignore-scripts
```

Run from full source root for local illustrated source archive, including HTML and existing art. It is not an eligible code-only artifact. Clean offline install uses exact resulting archive and lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-audience-entry@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload original JS/CSS/type declaration and software metadata/notices, no HTML, artwork or media. Use compatible authorized markup. Only after verified availability and authentication:

```sh
npm install @brajesh31-dev/akane-banashi-audience-entry@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of publication. No public npm submission.

## Scope and rights

Fictional symbolic groups; no real attendee list, security or actual venue access or safety advice.

Native actions and disabled endpoints, row text readable independent of color. Queue redraw leaves actions in place but disabling active button may move focus. Check keyboard, full state progression and textual count; visible summary not live announcement.

MIT covers original software only, not anime IP or fan artwork. Existing illustration and source notices remain unchanged; no real affiliation, copied performance, or external action.
