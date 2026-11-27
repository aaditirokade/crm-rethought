# 0148 – A slower, re-recorded hero, and prototype polish

Date: 2026-11-27

## Decision
- The hero recording (Ask) is recorded again from the current prototype and plays at 0.75 speed, so each step can be followed.
- The recorder no longer re-sends the pointer on every frame. Mouse events go out only when the pointer moves or the page scrolls, so hover states hold still.
- Ask's reading steps (emails, tickets, the call, usage, the record) are rose pills once done, so what the AI read stands out.
- The suggested next move now says what to do: get a fix date from support before the 10:00, and set a new date for the missed report. It no longer reads as if the account manager is being asked to bring something.
- "Why, and the next move" is a navy pill (Ink from the palette, on a light navy tint). Rose stays on the actions.
- Pipeline stages have their own color, shown as a dot on the column, the card's menu and each option: Idea gray, Qualified periwinkle, Proposal amber, Committed green. The word always sits beside the color.
- In a row of Review cards, the approve, edit and dismiss buttons sit at the foot of each card, so they line up.
- The case study title is descriptive, in two lines like Morning Crate's: "Groundwork: a CRM where AI drafts and people approve every line".
- "How does the team see what the AI did?" now says the account manager checks every line before it saves; the team lead sees what the AI did across the team and who approved it. The old line ("shouldn't have to think about the AI") read as if the account manager were not the one approving.
- Chapter 04's title is plainer: "Every chart leads to a next step" (was "Every chart is built backward from a decision").
- Cards light up on hover, and for keyboard focus only (`:has(:focus-visible)` in place of `:focus-within`). A mouse click no longer leaves a card lit after the pointer has moved on, which read as a flicker in the recordings.
- How the palette was chosen: each round's line sits above its pictures; rounds 01 and 02 share a row; round 03 runs full width with the periwinkle-leads and rose-leads pairs side by side (round-blend-dark.jpg split into round-blend-peri.jpg and round-blend-rose.jpg). Section titles in chapter 04 are larger.
- The meta line over the title reads "AI Integrated CRM · Web first · 2026". The Review recording is re-recorded too, with the aligned buttons and no hover flicker.
