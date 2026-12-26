# Using Audience Entry

Open [the standalone chapter](index.html) via local static HTTP. Read the existing labels and text; illustration is context.

## Fresh model

Admit A4, B2, C6 shows 4/6/12; Back yields6, then4 then0.

Initial observations:
- `#summary`: text = `0 ADMITTED`.
- `#back`: disabled = `True`.
- `#queue .row`: count = `3`.

Follow [fixture steps](tests/fixtures/scenario.json) using actual controls and verify text, count, values or disabled states. Reopen/reload to restore native defaults and local closure.

## Repeating and correcting

Fixed local groups A4, B2, C6 guests. State prefix length n=0. Admit increments, Back decrements, native disabled endpoints n3 and n0. Rows show group name/guests and Admitted if i<n else Waiting. Summary guest sum of admitted prefix not group count. No arbitrary group reordering, storage or real admissions.

Fictional symbolic groups; no real attendee list, security or actual venue access or safety advice.

[API](API.md) · [Accessibility](ACCESSIBILITY.md) · [Testing](TESTING.md).
