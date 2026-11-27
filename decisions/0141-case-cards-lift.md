# 0141 · Cards on the case study lift, and a quiet Pause above the hero

**Date:** 2026-11-27

**Decision:** cards on the case study page (the key goal tiles, before and after, the test's log cards, when the AI is wrong, Ask's anatomy pictures, the color swatches, the build steps) carry Morning Crate's soft elevation through a `card-lift` class, which wins over the flat rule of decision 0126. The prototype itself stays flat. The web recordings and chapter pictures get the same lift. The hero recording's Pause sits outside the recording, above its top right corner, as a secondary button: the page's surface, ink text and a thin outline.

**Why:** the case study matches the portfolio; the Pause no longer covers the recording.

**Note:** decision 0138's lift for recordings used --shadow-lift, which decision 0126 sets to none; this fixes it.

**Checks:** the build passes; every card checked for a shadow in the browser, and screenshots.
