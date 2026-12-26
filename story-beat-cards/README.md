# Story Beat Cards

![Original fan-inspired chapter illustration](assets/story-beat-cards.webp)

An existing independent fictional theater-paper model in Akane-banashi unofficial fan UI. Not an actual performance or booking service.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual interaction

Three fixed slots Beginning/Middle/Ending; initially first has local fictional text, others empty. Select native category, textarea maxlength100. Save trims current textarea and stores it at selectedIndex, overwriting existing field including blank. Clear sets selected card to empty but does not clear textarea. Render three cards labeled by part, value or Blank, and count truthy stored parts /3 WRITTEN. Part selection alone does not populate textarea or commit. No drag/reorder, undo, download, dialogue source or persistent save. Use original generic synthetic text only.

## Worked example

Select Middle, type an invented paper scene label, save: two written; Clear returns one.

The [fixture](tests/fixtures/scenario.json) records exact native actions and expected outputs; it is not a fresh browser PASS. Reload the standalone page to restore initial closure. No imported component framework, exported runtime class, custom events or external service.

## Local source and distribution

```sh
npm pack ./story-beat-cards --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-story-beat-cards@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload: original JS, CSS, TypeScript declarations and software metadata/notices, no source HTML or art. Provide compatible authorized markup and follow exact artifact interface. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/akane-banashi-story-beat-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This does not establish current publication. No public npm submission.

## Scope and accessibility

Fictional original written sample only; no protected script, copied dialogue, private notes or external communication.

Labelled select and textarea, native Save/Clear. Text count and part names distinguish state. Clarify selected part does not load saved text and Clear leaves input; check focus and wrap. Summary is visible not live status.

Original illustrated scene and notices remain in source. MIT covers original software only, not anime IP or fan artwork. No official assets, copied performances or endorsement are implied.
