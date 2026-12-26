# Cue Duration

![Original fan-inspired chapter illustration](assets/cue-duration.webp)

An existing independent fictional theater-paper model in Akane-banashi unofficial fan UI. Not an actual performance or booking service.

[Standalone](index.html) · [API](API.md) · [Usage](USAGE.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md) · [Integration](INTEGRATION.md)

## Actual interaction

On native input, read numeric length 1–600, count1–20, interlude0–120; each must be integer in range. Valid result length*count + pause*(count-1) seconds, so pauses occur only between repetitions. Initial45*4+10*3 =210. Invalid result —, summary INVALID and status guidance; valid LIVE RESULT and fixed status. Numeric coercion means an empty pause becomes zero, while empty positive length/count invalid. No timer, playback, external or persistent state.

## Worked example

Set count3: 155 seconds; count1: 45 seconds even with pause10; invalid count0 gives —.

The [fixture](tests/fixtures/scenario.json) records exact native actions and expected outputs; it is not a fresh browser PASS. Reload the standalone page to restore initial closure. No imported component framework, exported runtime class, custom events or external service.

## Local source and distribution

```sh
npm pack ./cue-duration --offline --ignore-scripts
```

From the repository root, this produces the local illustrated source archive, with complete HTML and existing artwork, not an eligible code-only archive. Use the actual resulting filename for a clean isolated offline install with lifecycle scripts disabled.

The planned software-only coordinate `@brajesh31-dev/akane-banashi-cue-duration@0.1.0` is conditional on reviewed original-code eligibility and actual GitHub Packages publication. Intended payload: original JS, CSS, TypeScript declarations and software metadata/notices, no source HTML or art. Provide compatible authorized markup and follow exact artifact interface. After verified availability and registry authentication:

```sh
npm install @brajesh31-dev/akane-banashi-cue-duration@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This does not establish current publication. No public npm submission.

## Scope and accessibility

Fictional arithmetic, not actual performance timing, sound, real schedule or playback.

Native labelled numeric fields and result aria-live polite; status role=status. Verify keyboard editing, fractional/out-of-range, one repetition no pause and text not reliant on illustration. Avoid overlapping announcements or assumed certification.

Original illustrated scene and notices remain in source. MIT covers original software only, not anime IP or fan artwork. No official assets, copied performances or endorsement are implied.
