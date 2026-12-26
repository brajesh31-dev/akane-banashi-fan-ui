# Integrating Program Print

Serve complete illustrated source via local HTTP, link to [standalone](index.html) or embed separately, e.g. path relative to repository root:

```html
<iframe title="Program Print fictional local demo" src="program-print/index.html"></iframe>
```

The existing script binds actual IDs in its own document; avoid concatenating duplicate IDs. Each frame owns separate local state. No runtime class, custom element, event bus or framework API. Consult [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Native integer pages1–60 default8, copies1–300 default20, sides1–2 default2. Validate integer limits, valid ceil(pages/sides)*copies sheets; round up per copy rather than across combined pages. Invalid => — and INVALID/status limits. Valid summary LIVE RESULT and status one sheet count per copy, no printing. No print dialog, file or real printing.

## Distribution boundary

```sh
npm pack ./program-print --offline --ignore-scripts
```

Run from full source root for local illustrated source archive, including HTML and existing art. It is not an eligible code-only artifact. Clean offline install uses exact resulting archive and lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-program-print@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload original JS/CSS/type declaration and software metadata/notices, no HTML, artwork or media. Use compatible authorized markup. Only after verified availability and authentication:

```sh
npm install @brajesh31-dev/akane-banashi-program-print@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of publication. No public npm submission.

Fictional paper arithmetic, not actual print job, manufacturing specification, purchasing or cost.

Original illustrated source remains intact; test actual integration with [fixture](tests/fixtures/scenario.json), not assumed package exports.
