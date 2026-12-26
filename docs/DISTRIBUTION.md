# Distribution and original-code boundaries

## Baseline and intended separation

The baseline repository contains the complete illustrated source gallery: 25 chapter folders, 26 HTML pages including the gallery, 26 WebP images and source metadata. Root source package name is @brajesh31-dev/akane-banashi-fan-ui. Individual source manifests use @brajesh31-dev/akane-banashi-<slug>. In the baseline, the files allowlists deliberately include source artwork and the legacy offline verifier expects it.

Those full-source manifests are **not** approved code-only distribution artifacts. No public npm submission, public package availability, public release or registry access is implied by their existence. Actual npm staging is deferred; do not run registry login, upload, publish or external distribution procedures based on this document.

## Candidate code-only artifacts

A separately reviewed distribution may include original runtime JS/CSS, truthful source-derived type-only contracts, applicable licenses, and code-focused documentation. Inspect each exact path for franchise-specific content and provenance. Story Cue Sequencer CSS directly references assets/story-cue-sequencer.webp as a portrait sprite. It is held source-only under current code-only distribution scope: simply removing the WebP leaves an unresolved rendering dependency. The other 24 scripts/stylesheets lack direct artwork URL references, subject to path-by-path rights and code review. Any unverified rights-sensitive runtime or content must remain source-only until reviewed.

Exclude from code-only archives:

- Story Cue Sequencer artwork-coupled runtime while it remains held source-only.
- Existing fan-inspired WebP art and any copied or unverified illustration, character depiction, official asset or media.
- Source gallery HTML/CSS/JS that embeds or depends on gallery art, display texts or unreviewed franchise content.
- Any component markup or metadata containing unreviewed fan artwork, character identifiers or third-party branding.
- Secrets, credentials, logs, temporary browser artifacts, registry configuration and generated screenshots.
- Any new dependency or path that is not explicitly reviewed and included in the allowlist.

Do not copy the full-source folders recursively into a distributable archive. Separate copyright scope from technical package contents. The original-code MIT grant does not establish rights to franchise-related material.

## Validation of a prepared archive

When a maintainer has approved an exact code-only artifact for local preparation:

1. Record the source commit, approved component scope, manifest identities and path allowlist.
2. Inspect every archive entry, verify absence of artwork and unapproved file types or content, and compare original code bytes to the reviewed source.
3. Install only from the local archive into a clean temporary consumer directory with scripts disabled and offline operation. Never resolve an unresolved package from an unauthorized substitute registry.
4. Verify installed runtime and documentation paths and test local interactions against separate authorized fixture markup/assets. Confirm installed JS/CSS bytes match the reviewed archive; never silently fall back to source runtime for a package claim.
5. Record exact artifact digest, version and verified outcomes; stop if any file is out-of-scope. Clean temporary files after verification.

A package name alone does not mean it is available. Once an actual approved archive path exists, a local install may use `npm install --offline --ignore-scripts /path/to/reviewed-archive.tgz`. This is a conditional local usage example, not an executable archive location or instruction to publish.

## Registry and release gates

Do not infer permission from source manifest names or local pack success. npm submissions are deferred. GitHub package/release distribution, if separately approved, must use code-only verified artifacts and actual visibility checks. Do not alter protections or publish outside the approved scope. Source gallery Pages may include already authorized source references; that artifact is separate from the original-code registry archive.

See [NOTICE](../NOTICE.md), [RELEASE](RELEASE.md) and [TESTING](TESTING.md).


## Original-code archive preparation

The [audited original-code roster](../tools/source-audit.json) records 24 independently eligible runtime pairs. Story Cue Sequencer is retained source-only because its original CSS requires an illustration. The original source-gallery manifests are private; source and artwork remain unchanged. No gallery markup, artwork, named franchise content, recording, speech synthesis or music is part of the code-only archives. Voice Cue Notes is a plain-text local editor, not an audio control.

```sh
node tools/build-akane-code-packages.mjs --source . --output /tmp/akane-code-only
node tools/verify-akane-code-packages.mjs --source . --output /tmp/akane-code-only
```

The three scope variants produce 75 exact archives (24 controls plus umbrella each): GitHub Packages under `@brajesh31-dev` and locally prepared public npm scopes `@brajesh31-dev`, `@brajesh31`. Offline verification checks actual installed JS/CSS bytes, export resolution and deterministic evidence. The native browser IIFEs require the consumer's matching standalone DOM, not an exported class or custom element. Public npm staging remains deferred.

## Verified release and package evidence

The code-only release from exact source target `809d8e1323a22a9bb9d0d81865fdd28a9682510c` is live in GitHub Packages. All 25 public packages and 25 named prereleases (24 controls and umbrella) have been verified along with 75 attachment hashes and sizes. The [exact inventory](STAGING-INVENTORY.md) records package names and archive digests, source and installed test counts, and 50 prepared public npm archives that have **not** been submitted. All 26 canonical URLs and robots sitemap were verified separately against the live Pages output. Direct CDN testing remains deferred. The original 25-control gallery and artworks are separate from code-only distribution.
