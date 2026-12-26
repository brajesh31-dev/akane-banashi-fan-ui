# Support and troubleshooting

This repository is a static unofficial fan UI collection, not a supported commercial product. Questions about the underlying anime, licensing, real theater bookings, live accessibility, recorded performances or event arrangements are outside its technical support scope.

## Getting started

Serve the authorized checkout through a local HTTP server bound to loopback and open the gallery. The illustrated standalone chapter paths require their existing source folder structure, local stylesheet, script and image file. Do not assume a code-only archive contains gallery art or a complete illustrated demo.

| Symptom | What to inspect |
|---|---|
| Gallery opens but preview is blank | Use HTTP, check the actual iframe route and look for a missing chapter document, script or stylesheet. |
| Search shows no results | Clear the search text, select All, and try a known chapter name. |
| Chapter button appears unavailable | Check the model's valid input bounds and disabled state. Try the original sample before reporting. |
| Cue duration or preview looks unexpected | Inspect numeric seconds, cue order and manual preview position. It is not an audio player or wall-clock playback. |
| Seat or entry result looks unexpected | Inspect the sample model selection, reserved positions, group counts and disabled controls. No real booking or ticket system is involved. |
| Download does not appear | Check the browser's download settings and local origin; the control does not send files to a server. |
| Standalone page works but embedded integration fails | Review required IDs and markup, script execution order and global styles; use one isolated document. |
| npm command cannot resolve | A source manifest name is not proof of publication. See the code-only distribution plan, not unofficial registry substitutes. |

## What to include in a report

Name the chapter, repository commit, browser version, viewport, expected and actual result, and minimal steps using fictional values. If you report an accessibility problem, state input method and the part that cannot be operated or understood. For a visual issue, provide an authorized screenshot without private information. For a download issue, supply sanitized sample output or its structure, not a real document.

Use [contributing](CONTRIBUTING.md) for development and [testing](docs/TESTING.md) for reproduction. Security findings go to [SECURITY](SECURITY.md), not regular issue comments. Rights concerns should use the appropriate private channel described in [NOTICE](NOTICE.md).

No response deadline, active package support or uptime guarantee is claimed.
