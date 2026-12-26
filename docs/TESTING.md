# Verification and test strategy

The baseline includes a real browser test suite rather than placeholder test counts. [test-components.cjs](../tools/test-components.cjs) defines one interaction case per chapter and executes it at 930, 390 and 320 px. [test-gallery.cjs](../tools/test-gallery.cjs) validates the gallery at the same widths. [verify-all.cjs](../tools/verify-all.cjs) runs both. This guide describes the existing test implementation and the gates required for changes; it does not assert that a new run occurred.

## Local static checks

Check syntax of each component JS and gallery script with Node's syntax checker. Inspect relative stylesheet, script, artwork and documentation links. Confirm exactly 25 chapter manifests from root source manifest enrollment and expected gallery inventory. Read actual source for network calls, unsafe markup injection, persistent storage, runtime exports or unapproved dependency additions. A static scan is not a complete security audit or proof of browser behavior.

## Interactive regression cases

| Area | Existing representative behavior |
|---|---|
| Story cues | Select Comic turn via Enter, focus retention, reorder, change duration, manual next and undo. |
| Rehearsal | Cue-duration arithmetic, common rehearsal slots, beat-card edits and pause estimate. |
| Local notes | Add cue note, exact plain-text download, remove note. |
| Theater | Reserved sample seat disabled state, ticket remainder and queue admission/return. |
| Printcraft | Native lettering, curtain, tatami, fan and border controls update local visual model. |
| Archive | Matching game, task completion, story filter, selected calendar date and bookmark changes. |
| Gallery | Search/filter controls, selected embedded preview, standalone path and responsive behavior. |

Use the existing per-chapter checks as evidence; expand tests meaningfully when behavior changes. Verify initial state, native input transitions, rejected inputs, boundaries, undo/reset, rendered outputs and download contents when the chapter actually provides export. Inspect the native document and browser errors, not merely screenshots.

## Running the baseline suite

Use an installed compatible Playwright and Chromium runtime. The existing workflow installs a pinned Playwright test dependency outside the checkout and passes PLAYWRIGHT_MODULE. Run:

```sh
node tools/verify-all.cjs
```

The component runner supports TEST_ONLY with a comma-separated list of chapter slugs, for targeted local reproduction; the full release gate should include every chapter. Screenshots in temporary storage are evidence of layout, not proof of all interactions. Do not install a browser through workarounds when access is blocked; report unavailable runtime and retain hosted verification as pending.

## Local archive boundary

[verify-pack.sh](../tools/verify-pack.sh) creates temporary npm packs and installs them offline into clean consumer directories. It uses ignore-scripts and no-audit options and checks 26 source manifests. It expects image files for individual manifests. This is the **legacy full-source local inspection** gate, not a code-only artifact gate or online vulnerability check. Do not publish those temporary source archives.

For reviewed original-code distributions, test exact allowlist paths, package manifests, archive install from local file, exact installed runtime bytes, types/docs if included, and actual consumer interaction with separately authorized fixture markup/art. Check no fan artwork or unreviewed IP content in archive. See [DISTRIBUTION](DISTRIBUTION.md).

## Hosted gate and evidence

The existing [gallery workflow](../.github/workflows/gallery.yml) verifies browser behavior, local source archives, and the source manifest's gallery artifact; it expects 26 HTML and 26 WebP paths. It deploys Pages on main only when verification succeeds. Hosted run state is separate from local passing results; record exact run, commit, outcomes, and deployment URL before claiming live success.

If a step fails, preserve its exact error and affected scope, determine whether code, data, test environment or packaging changed, fix the actual issue, and rerun relevant checks without bypassing them. Distinguish not run, failed, passed and not applicable. An unavailable browser is not equivalent to passing a browser check.


## Native contracts and actual installed consumer tests

Each of the 25 controls has a source-derived native interaction fixture, static DOM contract and TypeScript selector declaration. `node tools/verify-native-contracts.cjs` asserts native actions and visible DOM outputs at 930, 390 and 320 CSS pixels; 320 uses reduced motion. With `AKANE_MODE=individual` or `umbrella` and `AKANE_ARCHIVES` set to local archive output, the runner installs exact original-code archives offline, uses the matching temporary DOM with decorative artwork removed, and asserts the installed JS/CSS bytes rather than falling back to repository code. The source-gallery-only control is excluded from installed package tests. The hosted workflow installs test-only Chromium and TypeScript separately; no new dependency is added to the original runtime. Tests use fictional text and silent native actions.

## Verified release and package evidence

The code-only release from exact source target `809d8e1323a22a9bb9d0d81865fdd28a9682510c` is live in GitHub Packages. All 25 public packages and 25 named prereleases (24 controls and umbrella) have been verified along with 75 attachment hashes and sizes. The [exact inventory](STAGING-INVENTORY.md) records package names and archive digests, source and installed test counts, and 50 prepared public npm archives that have **not** been submitted. All 26 canonical URLs and robots sitemap were verified separately against the live Pages output. Direct CDN testing remains deferred. The original 25-control gallery and artworks are separate from code-only distribution.
