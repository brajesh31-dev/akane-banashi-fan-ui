# Accessibility Note Preview

![Original fan-inspired scene](assets/accessibility-note-preview.webp)

An existing independent local theater-paper model in the Akane-banashi unofficial fan UI.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Model and behavior

Three native checkboxes Step-free entrance, Captioned session, Quiet waiting area, initially only Step-free checked. Input on checkbox/textarea reads checked values and creates paragraph per selected sample service in fixed order plus a final literal paragraph for note (maxlength120), including empty note. Count selected services only, not real accessibility. No submit/export, venue inspection or verification.

## Worked sample

Check captions and quiet, enter invented Local sample only; uncheck step-free; observe remaining services.

The [fixture](tests/fixtures/scenario.json) records source-derived expected native behavior, not a current hosted test pass. Reload restores initial local state; there are no runtime imports or custom event hooks.

## Source and software-only distribution

```sh
npm pack ./accessibility-note-preview --offline --ignore-scripts
```

Run from full source root for local illustrated source archive, including HTML and existing art. It is not an eligible code-only artifact. Clean offline install uses exact resulting archive and lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-accessibility-note-preview@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload original JS/CSS/type declaration and software metadata/notices, no HTML, artwork or media. Use compatible authorized markup. Only after verified availability and authentication:

```sh
npm install @brajesh31-dev/akane-banashi-accessibility-note-preview@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not proof of publication. No public npm submission.

## Scope and rights

Fictional sample access notice, not actual services, compliance or access guarantee. No personal health or accessibility request data.

Labelled native checkboxes and textarea, visible text and count. Keyboard toggle and note wrapping; preview cannot establish real services or conformance. Summary not live region; inspect labels and announcement.

MIT covers original software only, not anime IP or fan artwork. Existing illustration and source notices remain unchanged; no real affiliation, copied performance, or external action.
