# Story Card Match: verification scenarios

Review initial hidden labels, match1/5, mismatch2/3, next active card clears previous mismatch, correct moves increments only distinct pair. Reset and focus handling. No sound or performance playback.

The structured [scenario](tests/fixtures/scenario.json) specify fresh-document actions and assertions. A future test harness should activate actual native click targets, assign valid field values then dispatch the supported native input/change events, and read the specified DOM text, count, value or attribute. Dynamic children may be rebuilt. Each component scenario starts with a fresh document and its steps are sequential. The fixture is declarative only and has not been executed during this documentation pass. Exact expected values come from source behavior.

Existing repository [browser tests](../tools/test-components.cjs) are retained. Run browser/layout/keyboard QA separately on 930,390,320 CSS-pixel viewports and motion preference variants before claiming results. A syntax check cannot prove browser events, image decode, export bytes, physical action, or user interaction quality. For any existing download verify the actual file using synthetic data and explicit authorized test scope; no export is performed here.
