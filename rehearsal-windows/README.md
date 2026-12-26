# Rehearsal Windows

![Original fan-inspired chapter illustration](assets/rehearsal-windows.webp)

An existing independent fictional theater-paper model in Akane-banashi unofficial fan UI. Not an actual performance or booking service.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual interaction

Fixed ordered slots 09:00,11:00,14:00,16:00. Two local Sets initially performer1 [09:00,14:00], performer2 [11:00,14:00]. Each named button toggles membership of its own performer/slot, updates its aria-pressed without rebuilding input controls; draw computes intersection in original times order, replaces only common cards. Summary n COMMON. No real day, timezone, booking, participant contact, send or persistent data.

## Worked example

Toggle performer2 09:00 to make two common slots; toggle performer1 14:00 off and common count one.

The [fixture](tests/fixtures/scenario.json) records exact native actions and expected outputs; it is not a fresh browser PASS. Reload the standalone page to restore initial closure. No imported component framework, exported runtime class, custom events or external service.

## Local source and distribution

```sh
npm pack ./rehearsal-windows --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-rehearsal-windows@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload: original JS, CSS, TypeScript declarations and software metadata/notices, no source HTML or art. Provide compatible authorized markup and follow exact artifact interface. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/akane-banashi-rehearsal-windows@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This does not establish current publication. No public npm submission.

## Scope and accessibility

Fictional availability puzzle, not actual availability, appointment scheduling or real people.

Native buttons carry explicit Performer N time names and aria-pressed. Stable buttons retain focus after activation; verify keyboard toggling and reading common texts. Empty result is explicit count though no new live status announcement.

Original illustrated scene and notices remain in source. MIT covers original software only, not anime IP or fan artwork. No official assets, copied performances or endorsement are implied.
