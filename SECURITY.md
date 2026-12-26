# Security policy

## Scope and supported source

This is a static, dependency-free-at-runtime collection of fictional fictional rehearsal, theater, printcraft and archive controls. The root source manifest identifies version 0.1.0. The default branch is main. The source does not define an authenticated account service, a data API or a paid transaction system. Treat the current main source as the review target; historical copies and unverified archives may not include later corrections. No public package availability or ongoing patch guarantee is implied.

Report issues in native DOM handling, unsafe URL creation, download serialization, third-party dependency or Actions supply-chain configuration, accidental inclusion of private information, unexpected network traffic, or script execution from untrusted text. Artwork and franchise rights concerns should follow [NOTICE](NOTICE.md), unless they involve actual security exposure.

## Responsible disclosure

Use the repository's private vulnerability reporting feature if it is enabled. Otherwise use a private channel that the maintainer has explicitly identified; do not invent an address or post exploit details publicly. Include:

- Repository, exact commit or version, affected chapter and browser/OS.
- A minimal reproduction using fictional data on a local copy; specify native action, expected result and actual result.
- Impact, prerequisites, affected output or request, and whether a benign reproduction can be shared privately.
- Suggested mitigation when available, independently verified and limited to the issue.

Remove credentials, performer or audience details, private notes, local paths, real booking or calendar data, session tokens and other sensitive details from logs and attachments. Do not probe other users' data, live services, credentials or third-party infrastructure. Do not publish unpatched exploit steps in an issue. If a platform's private reporting option is unavailable, wait for a confirmed private destination rather than disclosing sensitive details publicly.

## Security boundaries

Each chapter uses standalone markup, a stylesheet and a local IIFE. Baseline component source review found no network API calls, audio constructors, persistent storage APIs or exported programmatic component contracts. User-facing text is rendered through DOM operations; test future changes to ensure input stays text rather than executable markup. Some chapters create local files with Blob URLs; inspect filenames and serialized content, revoke object URLs, and keep source-only fan artwork out of code distribution.

A component's native DOM assumptions are not a sandbox or authorization boundary. Duplicate IDs, host-page styles, hostile scripts, modified selectors and injected markup can change behavior. Embedding the source control through a local iframe provides document isolation but not a security guarantee for arbitrary host code. Review browser and hosting policies independently.

The existing Actions workflow runs browser tests and offline full-source archive checks before Pages deployment using scoped job permissions. Review pinning, checkout credentials, trigger scope and artifact contents before updates. Local archive checks do not establish a registry package is safe or published.

## Triage and remediation

Classify the issue by actual impact, preserve a minimal private reproduction, identify the affected paths, and avoid claiming a security fix until the changed code is reviewed and tested. Prefer narrowly scoped patching, valid native interactions, explicit regression fixtures and accurate release notes. Recheck affected source and any code-only artifact; do not republish artwork-bearing archives. If the issue cannot be reproduced, document that limitation and keep the original report private. No response time or vulnerability-free guarantee is offered.

See [testing](docs/TESTING.md), [privacy](PRIVACY.md) and [contribution rules](CONTRIBUTING.md).
