# Accessibility — Caption Layout

Native labels and controls, size and alignment text. Test keyboard and actual computed contrast/legibility with zoom; dark toggle not certified improvement. No spoken/timed captions implied.

## Manual acceptance

Use [standalone](index.html) at 930/390/320 widths and increased browser zoom. Tab/Shift+Tab through native controls, activate by appropriate keys, inspect focus after disabled states or redraw, and compare actual text independent of color/art. Reproduce Select center, increase28, toggle dark; text unchanged, observe style and summary.

Test reduced-motion preference; source CSS disables transitions but model arithmetic/state must not change. Inspect labels, names, states and real status announcement in accessibility tree. A visible summary alone is not a live region.

Specific source coverage and limitations: Existing checks center style/dark background RGB. Add size bounds, right/left, restored light, caption text unchanged, actual computed style. Fixture covers summary; style assertions remain separate browser check.

No certification or real venue access guarantee. Use fictional non-sensitive inputs. [Native DOM contracts](API.md) · [Testing](TESTING.md).
