# Using Cue Duration

Open [the standalone chapter](index.html) using a local HTTP server. The fan-inspired illustration is context; the native controls and text communicate actual local model state.

## Fresh model and worked example

Set count3: 155 seconds; count1: 45 seconds even with pause10; invalid count0 gives —.

Initial observations:
- `#result`: text = `210 seconds`.
- `#summary`: text = `LIVE RESULT`.
- `#count`: value = `4`.

The [fixture](tests/fixtures/scenario.json) records the chosen sample actions and output checks. Observe each result from actual native control operation, not an image or invented API. Reload resets the local closure and native markup.

## Correcting and repeating state

On native input, read numeric length 1–600, count1–20, interlude0–120; each must be integer in range. Valid result length*count + pause*(count-1) seconds, so pauses occur only between repetitions. Initial45*4+10*3 =210. Invalid result —, summary INVALID and status guidance; valid LIVE RESULT and fixed status. Numeric coercion means an empty pause becomes zero, while empty positive length/count invalid. No timer, playback, external or persistent state.

Fictional arithmetic, not actual performance timing, sound, real schedule or playback.

See [API](API.md), [accessibility](ACCESSIBILITY.md) and [testing](TESTING.md).
