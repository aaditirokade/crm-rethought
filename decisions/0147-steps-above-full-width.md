# 0147 – Step text above full-width recordings; phones side by side

Date: 2026-11-27

## Decision
- The walkthrough ("Approve in place, and ask for a list") puts each step's bullet and line above its recording, and the recording takes the full content width, the same as the hero.
- "Keep going between meetings" leaves the walkthrough. It sits beside "After the meeting, a voice note" in the phone section, two phones side by side, which shortens the Design part.
- "Designed for the moment the AI is wrong": each panel's number, title and line sit above its picture. A subgrid keeps the three pictures on one line.

## Why
- The recordings were small beside the text, so the taps were hard to follow.
- The two phone clips belong together and read faster side by side.

## Addendum: steady recordings, one theme per picture
- The hover state on Approve flickered in the Review, Ask and Lists recordings. The flicker came from the old recorder re-sending the pointer each frame. Re-recording wasn't possible, so the existing takes were repaired: while the pointer rests on a button, its area holds one steady frame; one-to-three-frame blips are replaced by the frame before; the Review card's fade is a clean dissolve. Same for the portfolio's Groundwork thumbnail.
- Chapter 04's pictures showed both the light and dark versions at once (a display rule overrode `.only-dark`). They now follow the page theme.
