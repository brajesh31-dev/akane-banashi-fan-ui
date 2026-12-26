# Integrating Audience Entry

Serve complete illustrated source via local HTTP, link to [standalone](index.html) or embed separately, e.g. path relative to repository root:

```html
<iframe title="Audience Entry fictional local demo" src="audience-entry/index.html"></iframe>
```

The existing script binds actual IDs in its own document; avoid concatenating duplicate IDs. Each frame owns separate local state. No runtime class, custom element, event bus or framework API. Consult [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Fixed local groups A4, B2, C6 guests. State prefix length n=0. Admit increments, Back decrements, native disabled endpoints n3 and n0. Rows show group name/guests and Admitted if i<n else Waiting. Summary guest sum of admitted prefix not group count. No arbitrary group reordering, storage or real admissions.

## Distribution boundary

```sh
npm pack ./audience-entry --offline --ignore-scripts
```

Run from full source root for local illustrated source archive, including HTML and existing art. It is not an eligible code-only artifact. Clean offline install uses exact resulting archive and lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-audience-entry@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload original JS/CSS/type declaration and software metadata/notices, no HTML, artwork or media. Use compatible authorized markup. Only after verified availability and authentication:

```sh
npm install @brajesh31-dev/akane-banashi-audience-entry@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of publication. No public npm submission.

Fictional symbolic groups; no real attendee list, security or actual venue access or safety advice.

Original illustrated source remains intact; test actual integration with [fixture](tests/fixtures/scenario.json), not assumed package exports.
