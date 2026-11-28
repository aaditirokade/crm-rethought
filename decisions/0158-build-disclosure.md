# 0158 – Build section as plain disclosure, not interview

Date: 2026-11-28

## Decision
The "Three changes I'd walk through" block is reframed away from the interview. The Built-in-code section now discloses the tech plainly:
- The "No component library" stack card becomes "No UI or chart library": the components are hand-built React and the charts are hand-drawn SVG and CSS, with no UI toolkit and no charting library.
- A new "How the repo is laid out" block: one Next.js App Router app, hand-built components, plain-SVG charts, sample data kept apart from components, and the decision/prompt/research/test trail in the open. A folder list names app/, components/{case,proto,mobile}, content/, lib/, and decisions/ · prompts/ · research/ · test/.
- The three build decisions stay, retitled "Three decisions that keep the rule", with an intro that states the rule (nothing reaches the record without a person) instead of framing them as interview talking points.

## Why
The section is worth keeping as verifiable proof behind the approval rule, but the interview framing made it about the author rather than the work. Plain disclosure fits the "Built in the open" ethos, and it now answers what toolkit and charting library were used: none.
