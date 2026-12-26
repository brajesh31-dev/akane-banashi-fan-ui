# Program Order

![Original fan-inspired chapter illustration](assets/program-order.webp)

An existing independent fictional theater-paper model in Akane-banashi unofficial fan UI. Not an actual performance or booking service.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual interaction

Fixed initial Welcome, Paper fan tale, Interlude, Farewell. Rotate moves first to end. Reverse reverses the entire current list, not merely swapping first and last acts; each item remains unique. Reset restores original array. Render ordered list of literal titles and summary first title FIRST. No editing, scheduling, export or saved program.

## Worked example

Rotate (Paper fan tale first), Reverse (Welcome first), Reset original full order.

The [fixture](tests/fixtures/scenario.json) records exact native actions and expected outputs; it is not a fresh browser PASS. Reload the standalone page to restore initial closure. No imported component framework, exported runtime class, custom events or external service.

## Local source and distribution

```sh
npm pack ./program-order --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-program-order@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload: original JS, CSS, TypeScript declarations and software metadata/notices, no source HTML or art. Provide compatible authorized markup and follow exact artifact interface. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/akane-banashi-program-order@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This does not establish current publication. No public npm submission.

## Scope and accessibility

Fictional original sample program names, no real performance schedule, booking, narration or sound.

Native labelled Rotate/Reverse/Reset and semantic ordered list, textual first indicator. Verify Tab/buttons, result focus stable since list only replaced, full order not just summary, and wrapping narrow layout.

Original illustrated scene and notices remain in source. MIT covers original software only, not anime IP or fan artwork. No official assets, copied performances or endorsement are implied.
