# Design System: AB1

> This file describes the design in short. `style.css` holds the exact values, and
> `CLAUDE.md` holds the token table and the rules for changing the code.
> `DESIGN-starbucks.md` describes an earlier design and no longer applies where it differs.

## The idea

A white page, green water, and Bell standing in it. On Home the water fills the lower
part of the first screen and rises a little with each cold brew. On an inner page it
becomes a band that holds the title. Moving between Home and an inner page raises or
lowers the water, and Bell travels to his new place.

## Four rules

1. Water never crosses text.
2. Every page looks finished with motion off.
3. Everything is rounded.
4. Glass lies only over pictures, cups and the header, never over text.

## Colour

Three colours do the work, and each has one job:

- **Cream** (`--card`): things you can read or open.
- **Green** (`--pour`): water, and whatever is chosen now.
- **Latte** (`--acc`): what answers you, such as hover, lit keywords, awards and the next page.

Dark mode swaps the values, not the jobs: the water becomes pale mint on deep green.
Surfaces are solid. Coffee artwork has its own colours, used nowhere else.

## Shape and type

Cards have a 36px radius, labels and buttons are pills, and pictures sit in circles.
Headings use Prompt, large and tight; body text uses the reader's system font, and Thai
uses Noto Sans Thai with looser lines. Nothing has an outline unless it is a small keyword.

## Motion

Things pour, fill, flip and glide. A chosen cup fills, a card turns, papers slide to
their new places. Motion follows an action, can be interrupted, and never holds back
content. The pause button and the device setting both turn it off.
