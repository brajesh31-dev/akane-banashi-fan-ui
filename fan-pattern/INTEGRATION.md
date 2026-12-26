# Fan Pattern: embedding and distribution

Serve the original edition using a local static server (loopback). To use the independent chapter, open `/fan-pattern/index.html` from that origin; keep original script deferred and relative CSS/art paths. The script uses document-wide selectors rather than a root scope or reusable registration API. Embed the complete same-origin page in an iframe if multiple controls share an application. Native field updates must dispatch the real event listed in [API](API.md); no cross-origin messaging API exists. Do not merge two copies of markup with duplicate IDs. The [contract](contracts/component.json) inventories declared controls; dynamic output descriptions are in API.

Source-specific integration boundary: SVG paths rebuilt after each native input. Radius/center fixed, chosen segments set wedge angles only. Not a real paper-fold/cut pattern or verified craft process.

Manifest name `@brajesh31-dev/akane-banashi-fan-pattern` version `0.1.0`. This baseline manifest includes assets/ and is **not** a verified public code-only package. Source gallery HTML references [the fan-inspired WebP](assets/fan-pattern.webp); its runtime does not load that illustration. MIT covers original software, not artwork or anime IP. A future approved code-only staging must exclude original raster fan art, use independently authorized neutral replacement or compatible host markup, and verify archive files and standalone runtime before publication. No public npm submission is instructed.

Only after an authorized code-only archive of this exact identity is actually published and accessible at GitHub Packages:

```sh
npm install @brajesh31-dev/akane-banashi-fan-pattern@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is conditional, not evidence of publication. No install/pack/publish performed in current review. The manifest has no automatic framework entrypoint; serve the supplied HTML/CSS/JS rather than importing the package name as a custom-element module.
