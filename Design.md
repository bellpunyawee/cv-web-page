# Design System

> **This file is a pointer, not a spec.**
>
> It previously duplicated the design system and fell two redesigns out of date
> (it still described a Persona-red palette with Google-Font serifs long after the
> site had moved on). Duplicated design docs rot. There are now two sources of
> truth and no third copy:
>
> | For | Read |
> |-----|------|
> | The design system itself — palette, type, components, do's and don'ts | `DESIGN-starbucks.md` |
> | How this site maps onto it — tokens, file map, section list, rules | `CLAUDE.md` |
> | Editing content and deploying | `GUIDE.md` |

## The short version

Starbucks-inspired: a warm cream canvas (`#f2f0eb`) with a **role-mapped four-tier
green system** — Starbucks Green `#006241` for headings, Green Accent `#00754A` for
interactive, House Green `#1E3932` for the footer band, Green Light `#d4e9e2` for
tints and icon containers. Gold `#cba258` is reserved for achievement moments only.

Cards are white at `12px`; anything label-shaped is a `50px` pill; icon containers
are circles. Elevation is always 2–3 layered low-alpha shadows, never one heavy drop.
`scale(0.95)` is the universal active state. No gradients — the system is solid
color-block throughout.

Every colour lives in `:root` in `style.css`. The one value that must be kept in
sync by hand is `ACCENT` in `script.js` (the icosahedron), currently `'0, 117, 74'`.
