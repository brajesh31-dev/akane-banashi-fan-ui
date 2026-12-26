# Release readiness and verification

The source manifest version is 0.1.0. This document records a checklist, not a release announcement, tag, package availability confirmation or deployment claim. No actual npm submission is currently authorized by the documentation. The existing source gallery and original-code package artifacts are distinct.

## Before preparing a release

- Freeze the exact reviewed source commit and approved component count; preserve meaningful changes and version consistency.
- Confirm license scope and independently review code-only distribution eligibility for all components. Keep unverified art/franchise-related runtime outside package archives.
- Run source syntax and documentation checks, the relevant native browser regression suite, and the full gallery verification when available. Record any blocked runtime requirement as pending.
- Verify source Pages artifact separately from registry artifacts. The baseline workflow expects 26 HTML documents and 26 WebP gallery images; a code-only pack must not contain source artwork.
- Inspect exact local code-only archive file allowlist, identity, checksum and offline consumer verification evidence.

## Recording status

| Status | Meaning |
|---|---|
| Source staged | Edits or documentation are local; no remote claim. |
| Source committed | Exact repository commit observed; not proof of CI or deployment. |
| Verified source | Required source tests inspected for the same commit. |
| Offline archive verified | Reviewed local code-only artifact installed and checked; no registry claim. |
| Deployment verified | The hosting workflow and resulting URL were inspected for the exact revision. |
| Release/package verified | Approved publication exists and actual visibility/content checks succeeded. |

Do not confuse a full-source local archive with an approved code-only release. Do not mark incomplete tests as passing, invent a release date, or fabricate a package link. If approval or provenance remains incomplete, keep the corresponding artifact unpublished and report the specific outstanding condition.

## Release notes

Describe user-visible behavior, supported integration, accessibility improvements, documentation and defects fixed. State exact component count, package/archive scope and any excluded source-only component. Identify security fixes responsibly with reproduction details withheld where appropriate. Distinguish compatibility limitations, tested browsers and unverified scenarios.

After an approved release, inspect hosting, package metadata and artifact contents to confirm the result. Re-test an installed code-only artifact without source-runtime fallback. If a release needs correction, record the specific issue and follow normal approval and versioning boundaries; do not replace a published artifact silently.

See [TESTING](TESTING.md) and [DISTRIBUTION](DISTRIBUTION.md).


## Named GitHub code-only preview workflow

The manual release workflow requires exact verified main SHA, successful source/type, actual installed archive consumer and gallery workflow gates, and review of both CodeQL languages. It builds 24 eligible original-code control archives plus umbrella, publishes only to GitHub Packages and creates 25 named preview releases with exact archive, JSON evidence and checksum attachments. The evidence records the original audited runtime baseline and exact release target. Verify actual registry public visibility, association, releases and archive digests before declaring publication. Never rerun a partially published release without reconciling prior versions. Public npm staging is deferred.

## Verified release and package evidence

The code-only release from exact source target `809d8e1323a22a9bb9d0d81865fdd28a9682510c` is live in GitHub Packages. All 25 public packages and 25 named prereleases (24 controls and umbrella) have been verified along with 75 attachment hashes and sizes. The [exact inventory](STAGING-INVENTORY.md) records package names and archive digests, source and installed test counts, and 50 prepared public npm archives that have **not** been submitted. All 26 canonical URLs and robots sitemap were verified separately against the live Pages output. Direct CDN testing remains deferred. The original 25-control gallery and artworks are separate from code-only distribution.
