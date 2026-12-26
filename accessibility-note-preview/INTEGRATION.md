# Integrating Accessibility Note Preview

Serve complete illustrated source via local HTTP, link to [standalone](index.html) or embed separately, e.g. path relative to repository root:

```html
<iframe title="Accessibility Note Preview fictional local demo" src="accessibility-note-preview/index.html"></iframe>
```

The existing script binds actual IDs in its own document; avoid concatenating duplicate IDs. Each frame owns separate local state. No runtime class, custom element, event bus or framework API. Consult [API](API.md), [types](types/component.d.ts) and [contract](contracts/component.json).

Three native checkboxes Step-free entrance, Captioned session, Quiet waiting area, initially only Step-free checked. Input on checkbox/textarea reads checked values and creates paragraph per selected sample service in fixed order plus a final literal paragraph for note (maxlength120), including empty note. Count selected services only, not real accessibility. No submit/export, venue inspection or verification.

## Distribution boundary

```sh
npm pack ./accessibility-note-preview --offline --ignore-scripts
```

Run from full source root for local illustrated source archive, including HTML and existing art. It is not an eligible code-only artifact. Clean offline install uses exact resulting archive and lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-accessibility-note-preview@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload original JS/CSS/type declaration and software metadata/notices, no HTML, artwork or media. Use compatible authorized markup. Only after verified availability and authentication:

```sh
npm install @brajesh31-dev/akane-banashi-accessibility-note-preview@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of publication. No public npm submission.

Fictional sample access notice, not actual services, compliance or access guarantee. No personal health or accessibility request data.

Original illustrated source remains intact; test actual integration with [fixture](tests/fixtures/scenario.json), not assumed package exports.
