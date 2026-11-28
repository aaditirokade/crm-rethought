# 0159 – React Aria for the interactive components; charts stay hand-drawn

Date: 2026-11-28

## Decision
The prototype's interactive controls now use React Aria Components (react-aria-components 1.22):
- The pipeline "Move to…" menu is a React Aria Select (listbox): arrow keys, type-ahead, Enter to pick, Escape to close and focus return come from the toolkit. The hand-rolled listbox (field + panel + keyboard handling) is removed.
- The draft-card actions (approve, edit, dismiss, undo, save, cancel, open/copy draft) and the round icon actions use React Aria Button.
- The "why was it wrong?" reasons and the Pin control use React Aria ToggleButton.
The look is unchanged — React Aria is headless, so the same classes and markup styling apply, and the recorded demos (baked mp4s) are unaffected. A thin wrapper (components/proto/aria.tsx) keeps `onClick` call sites reading as before.

The charts are deliberately NOT on a charting library. Recharts, Nivo and Chart.js would push the bespoke charts (the portfolio map, the coverage bars, the trend lines) toward generic shapes; each chart is built to answer one question, so it's drawn by hand in SVG and CSS. The case study says so by name.

## Why
Hand-rolling a listbox, dialogs and toggles is where accessibility is easy to get subtly wrong, and WCAG AA matters here. A headless toolkit gives correct behaviour without taking over the design. The charts are the data-viz showcase and are the opposite case — a library would cost more than it saves.

## Supersedes
Decision 0158's "no component library" framing. The charts half of 0158 (no charting library) still holds and is now explained with the library names.
