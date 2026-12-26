# Accessibility — Story Cue Sequencer

Native named cue buttons with aria-pressed, select redraw restores focus. Earlier/later disabled at ends, Next disabled when stopped/last, Undo disabled empty. Check focus after move/duration render, manual controls, number input limits and clock text independent of illustration. Do not promise automatic time progress or audible cue.

## Manual acceptance

- Navigate using Tab and Shift+Tab at the real [standalone route](index.html); operate native controls with appropriate keys; verify actual focus, disabled and pressed states after redraw.
- Exercise Select Comic turn, move earlier, set 30 seconds, Start then Next displays cumulative 12s and Comic turn 30s; Undo restores duration.
- At 930, 390, 320 CSS pixels and zoomed views inspect horizontal overflow, text wrapping, visible focus and touch geometry, including generated rows.
- Test reduced motion independently; CSS preference handling must not change model arithmetic or state. Do not infer real accessibility conformance from visual styling.
- Review visible vs announced status; a visual count alone is not a live region.

Relevant source-specific tests and limitations: Existing browser case uses keyboard select, checks focus, moves earlier, applies 30, manually advances and undoes. Add invalid 0/121/fractional, edit stops preview, last disabled, full undo stack, Stop, and actual selected card state; do not trigger or simulate audio.

No blanket conformance or real venue access guarantee. Use original fictional values, not private or medical data. [API](API.md) · [Testing](TESTING.md).
