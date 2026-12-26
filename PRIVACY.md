# Privacy and data handling

The authored components are fictional local browser models. In the audited baseline, component scripts do not call network APIs, read persistent browser storage, authenticate users or upload data. Their state generally exists within the current document until reset or reload. This statement refers to the repository source, not to every host, browser extension, third-party integration or delivery infrastructure.

## Inputs and local output

The source includes sample program dates, fictional performer cues, editable notes, captions, labels and bookmarks. Use invented values, not real personal appointments, performer records, audience lists, booking details, addresses, photographs or messages. Treat textbox input as visible to the people sharing your screen or browser session. Local UI state is not encrypted storage.

Some chapters construct local Blob URLs and request browser downloads from authored text or structured model data. The browser controls the destination and whether the file is retained. A local download does not represent a message sent to a performer or audience member, a booking, a purchase, external synchronization or an uploaded file. Review downloaded content, name it appropriately and delete it locally when no longer required.

## Hosting boundary

Loading a gallery from GitHub Pages, cloning repository source or obtaining development dependencies involves services with their own network requests and policies. The local component scripts do not establish what those services log. Browser extensions, developer tools, caches, or host applications may also observe visible page state. A local-only loopback HTTP server avoids needing a remote source for component operation once the authorized source is available.

Do not put secrets or private data in source, screenshots, issue descriptions, test fixtures, workflow logs, Pages artifacts or package archives. Sanitize reproduction steps and report vulnerabilities through [SECURITY](SECURITY.md). If adding persistence, analytics, network calls or integrations in the future, explicitly document data fields, destinations, retention, consent and user-facing behavior before implementation.

See [architecture](docs/ARCHITECTURE.md) and [distribution](docs/DISTRIBUTION.md).
