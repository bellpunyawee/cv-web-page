# Claude Context

## Project Overview

Personal academic portfolio for **Punyawee Anunpattana** (nickname: Bell, in Thai **เบลล์**), Research Fellow at the Augmented Human Lab (AHLab), National University of Singapore.

**Stack:** Plain HTML + CSS + JavaScript — no framework, no build step, no npm, no external requests.
Open `index.html` directly in a browser, or serve with any static host.

`AGENTS.md` is the same document for other assistants. Change both together.

---

## File Map

| File | Purpose |
|------|---------|
| `index.html` | All content and structure, plus the inline SVG sprite (`#i-*` icons, `#t-*` coffee cups) |
| `style.css` | All styling — design tokens in `:root` and `[data-theme="dark"]` |
| `script.js` | `TRANSLATIONS` (EN + TH), page switching, motion, and one small block per page |
| `fonts/` | Self-hosted Prompt and Noto Sans Thai (WOFF2) with their licences |
| `bell.webp`, `bell-coffee.webp` | Bell cut out, without and with coffee (made from the two `bell-chibi*.png` originals) |
| `photo.jpg`, `ver1.png`, `ver1b.png` | Portrait; thesis front and back cover |
| `Design.md` | The AB1 design system in short |
| `.impeccable.md` | Audience, voice, principles |
| `GUIDE.md` | How to edit content and deploy |
| `DESIGN-starbucks.md` | Earlier design system. **Superseded by AB1**; background only |

When `style.css` or `script.js` changes, raise the `?v=` value on both links in `index.html`.

---

## Design Intent: "AB1"

A white page where green water rises and falls, and Bell stands in it. Home is mostly
page with water at the bottom; an inner page is a band of water that holds its title.

Four rules that must never break:

1. **Water never crosses text.**
2. **Every page looks finished with motion off.**
3. **Everything is rounded.** No sharp corners.
4. **Glass lies only over pictures, cups and the header**, never over text.

| Token | Light | Dark | Role |
|-------|-------|------|------|
| `--bg` | `#ffffff` | `#0d241b` | Page |
| `--card` | `#f6f0e6` | `#17352a` | Cards, nav track, circles |
| `--pour` | `#00573d` | `#d8efe4` | Water, the chosen state, the main button |
| `--on` / `--onsoft` | `#ffffff` / `#cfe6db` | `#0d2a1f` / `#2c5141` | Text and quiet text on `--pour` |
| `--ink` / `--soft` | `#14231c` / `#545a50` | `#f2faf6` / `#b9cfc5` | Text and quiet text |
| `--line` | `#e2d8c7` | `#2c4d40` | Hairlines |
| `--acc` / `--onacc` | `#ecdabd` / `#38261a` | `#d9bf97` / `#2c1c10` | Latte: feed button, lit keywords, awards, hover, next page |
| `--cup` `--ring` `--cof` `--crema` `--milk` `--lift` | | | Coffee artwork only |

- **Chosen = `--pour`. Hover or highlight = `--acc`.** A card that becomes chosen also
  remaps `--ink`, `--soft` and `--focus`, so its contents and focus ring stay readable.
- **Radius:** `--r-card` 36px (smaller on phones), `--r-pill` 50px, `--r-book` 12px, or 50%.
- **Type:** Prompt 500/600 for headings (`--head`); system font for Latin body text; Noto
  Sans Thai for Thai. All self-hosted. Never tighten Thai tracking the way Latin is.
- **Solid colour.** The only gradient is the highlight in the glass drop.
- **No coloured side stripes** (`border-left`/`border-right` as an accent).
- **Hover** styles live only inside `@media (hover: hover)`.
- **Glass** needs a solid fallback outside `@supports (backdrop-filter: blur(1px))`. Its
  text is always `#14231c`, since the picture below does not change with the theme. The
  header has no `backdrop-filter` at 820px and below, because it would trap the fixed nav.

Do not change the overall look without the user's approval.

---

## Pages

One page is shown at a time. `initPages()` adds `.js` to `<html>`; until then, and in
print, every page is visible. The hash selects the page.

| ID | Content | Interaction |
|----|---------|-------------|
| `#home` | `.hero`, `.thesis`, citations `.round`, `.coasters` | Feed Bell; flip the cover |
| `#research` | `.cloud` (4 `.kf` fields, 20 `.kt` keywords) and `.desc` panel | A field lights its keywords and fills the cup |
| `#publications` | 5 `.paper` cards | Year filters; circle **area** follows citations |
| `#education` | 3 `.cupb` cups and `.deg` details | The chosen cup fills; the thesis unfolds |
| `#experience` | 5 `.role` details | One open at a time |
| `#about` | `.ph` portrait and two `.af` details | Glass panel on the portrait |
| `#personality` | 2 `.bag` cards | Flip, one at a time |
| `#connect` | `.mail` and `.adr` links | Copy the address |

An inner page is `header.sea.band` + `.w.body` (content, then the `a.nextb.go` link).

## Content Rules

- **`index.html` is the source of facts.** If this file or another document differs, `index.html` wins.
- **Every visible string needs a `data-i18n` key with both an `en` and a `th` entry** in
  `TRANSLATIONS`; labels use `data-i18n-aria`. `**bold**` and `*italic*` work in a string.
  Paper titles, degrees, job titles, institutions and dates stay in English, without keys.
- **Voice:** prose is playful and coffee-themed (see `.impeccable.md`). Structured data stays plain.

## Real Profile Info

- **Name:** Punyawee Anunpattana (Bell)
- **Role:** Research Fellow, Augmented Human Lab, NUS Singapore
- **Ph.D.:** Information Science — Entertainment Computing & Game-Based Learning, JAIST (2020–2023)
- **M.S.:** Information Science, JAIST (2018–2020)
- **B.Eng.:** Electronics and Communication Engineering, SIIT, Thammasat University (2013–2017)
- **Thesis:** "Analyzing Learning Process on Educational Assessment and Its Theoretical Concepts Using Motion in Mind" — https://dspace.jaist.ac.jp/dspace/bitstream/10119/18418/2/paper.pdf
- **Email:** punyawee@ahlab.org
- **LinkedIn:** linkedin.com/in/bell-punyawee
- **GitHub:** github.com/bellpunyawee
- **Scholar:** scholar.google.com/citations?user=J4xtAsQAAAAJ (141 citations, h-index 6)
- **ResearchGate:** researchgate.net/profile/Punyawee-Anunpattana-2

---

## Code Rules

- **Colours** only through the tokens. Never hardcode a hex in a component rule (the glass is the one exception).
- **Contrast:** WCAG AA in both themes (4.5:1, or 3:1 for large text and focus rings).
- **Icons:** never emoji. Use `<svg class="i"><use href="#i-name"/></svg>`; stroke style, `currentColor`.
- **Motion:** every scripted animation goes through `play()`, which respects the motion
  button and `prefers-reduced-motion` and can be cancelled by `settle()`. Content, URL
  and focus change at once; motion never delays them. Check `allowsMotion()` for anything else.
- **Waves** animate only `--ph`. `--lv` is the water level.
- **Without JavaScript** everything must be readable, and controls that need it stay `hidden` or `disabled`.
- **Print** shows every page, detail and card back. `initPrint()` opens the details and restores them.
- **Bell's replies:** call `react(page)` after a choice. Texts are `chapter.<page>.note` and `.reply`.
- **Glass drop:** put `data-glass="feed|flip|pour|open"` on a picture or cup to give it one.
- **Storage keys:** `theme`, `lang`, `coffee-motion`, `bell-cold-brews`. Do not rename them.

## Traps

- `.ch { scroll-margin-top: 100vh }` under `.js` stops the browser from jumping to the hash.
- `name` on `<details>` lets the browser keep one open. Printing removes it for a moment, or only one would open.
- The phone rules are inside `max-width: 820px`, and **paper is narrower than that**, so they also apply in print.
- `.paper .c` is reversed on screen so that "78 cited" is read in the right order.
- Long titles on 320px phones sit close to Bell. Check "Publications" after changing `.band h1`.

## Common Tasks

**Add a paper:** copy an `.paper` article in `#publications`; set `data-era` (`recent` or
`early`), and `--sz` to √(citations ÷ the highest count) × 132px. The highest one has
`.hot` and shows its number in the circle. If the highest count changes, update every `--sz`.

**Add a role:** copy a `.role` in `#experience` and add its text as `chapter.experience.detail.N`.

**Add a link:** copy an `<a>` in `.adr` in `#connect` and add its `link.*` key.

**Change citation totals:** `141` in `.round` on Home, `cite.summary`, `link.scholar.desc` and `about.p2`, in both languages.

**Change a colour:** edit the token in both themes, then check contrast.

---

## What NOT to change without asking

- The four rules under Design Intent, and the roles of `--pour` and `--acc`
- Facts, links and Thai wording
- The storage keys
