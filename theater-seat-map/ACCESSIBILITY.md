# Accessibility — Theater Seat Map

Seat n accessible label, pressed toggle state, disabled reserved4/8. Disabled buttons not keyboard focusable; review accessible explanation beyond color. Stable button DOM preserves focus. Summary text not live state.

## Manual acceptance

Use [standalone](index.html) at 930/390/320 widths and increased browser zoom. Tab/Shift+Tab through native controls, activate by appropriate keys, inspect focus after disabled states or redraw, and compare actual text independent of color/art. Reproduce Toggle seats2 and5, count2, toggle2 again, count1, Clear0 keeps reserved buttons.

Test reduced-motion preference; source CSS disables transitions but model arithmetic/state must not change. Inspect labels, names, states and real status announcement in accessibility tree. A visible summary alone is not a live region.

Specific source coverage and limitations: Baseline Seat2 selection and disabled Seat4. Add Seat8 disabled, deselect, choose all ten available through native actions, clear retains reserves.

No certification or real venue access guarantee. Use fictional non-sensitive inputs. [Native DOM contracts](API.md) · [Testing](TESTING.md).
