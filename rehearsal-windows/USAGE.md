# Using Rehearsal Windows

Open [the standalone chapter](index.html) using a local HTTP server. The fan-inspired illustration is context; the native controls and text communicate actual local model state.

## Fresh model and worked example

Toggle performer2 09:00 to make two common slots; toggle performer1 14:00 off and common count one.

Initial observations:
- `#summary`: text = `1 COMMON`.
- `#windows .card`: text = `14:00`.
- `#slots button`: count = `8`.

The [fixture](tests/fixtures/scenario.json) records the chosen sample actions and output checks. Observe each result from actual native control operation, not an image or invented API. Reload resets the local closure and native markup.

## Correcting and repeating state

Fixed ordered slots 09:00,11:00,14:00,16:00. Two local Sets initially performer1 [09:00,14:00], performer2 [11:00,14:00]. Each named button toggles membership of its own performer/slot, updates its aria-pressed without rebuilding input controls; draw computes intersection in original times order, replaces only common cards. Summary n COMMON. No real day, timezone, booking, participant contact, send or persistent data.

Fictional availability puzzle, not actual availability, appointment scheduling or real people.

See [API](API.md), [accessibility](ACCESSIBILITY.md) and [testing](TESTING.md).
