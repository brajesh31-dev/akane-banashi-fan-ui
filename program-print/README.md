# Program Print

![Original fan-inspired scene](assets/program-print.webp)

An existing independent local theater-paper model in the Akane-banashi unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and behavior

Native integer pages1–60 default8, copies1–300 default20, sides1–2 default2. Validate integer limits, valid ceil(pages/sides)*copies sheets; round up per copy rather than across combined pages. Invalid => — and INVALID/status limits. Valid summary LIVE RESULT and status one sheet count per copy, no printing. No print dialog, file or real printing.

## Worked sample

Pages7 copies20 sides2 yields80 because four per copy, sides1 gives140, sides3 invalid.

The [fixture](tests/fixtures/scenario.json) records source-derived expected native behavior, not a current hosted test pass. Reload restores initial local state; there are no runtime imports or custom event hooks.

## Source and software-only distribution

```sh
npm pack ./program-print --offline --ignore-scripts
```

Run from full source root for local illustrated source archive, including HTML and existing art. It is not an eligible code-only artifact. Clean offline install uses exact resulting archive and lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-program-print@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload original JS/CSS/type declaration and software metadata/notices, no HTML, artwork or media. Use compatible authorized markup. Only after verified availability and authentication:

```sh
npm install @brajesh31-dev/akane-banashi-program-print@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of publication. No public npm submission.

## Scope and rights

Fictional paper arithmetic, not actual print job, manufacturing specification, purchasing or cost.

Native labelled fields and result aria-live polite/status. Verify keyboard edit, invalid bounds, odd page rounding independent of image, text wrapping and announcements.

MIT covers original software only, not anime IP or fan artwork. Existing illustration and source notices remain unchanged; no real affiliation, copied performance, or external action.
