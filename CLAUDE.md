# Claude Context

## Project Overview

Personal academic portfolio for **Punyawee Anunpattana** (nickname: Bell), Research Fellow at the Augmented Human Lab (AHLab), National University of Singapore.

**Stack:** Plain HTML + CSS + JavaScript — no framework, no build step, no npm.
Open `index.html` directly in a browser, or serve with any static host.

---

## File Map

| File         | Purpose                                          |
|--------------|--------------------------------------------------|
| `index.html` | All page content — text, links, structure        |
| `style.css`  | All styling — design tokens in `:root`           |
| `script.js`  | Icosahedron animation + scroll-reveal            |
| `DESIGN-starbucks.md` | **Source of truth** for the design system    |
| `.impeccable.md` | Design context — audience, voice, principles      |
| `Design.md`  | Design system reference (colors, type, layout)   |
| `GUIDE.md`   | How to modify content and deploy to GitHub Pages |

---

## Design Intent

**Starbucks-inspired — warm cream canvas + four-tier green system.**
Full spec in `DESIGN-starbucks.md`; that file is the source of truth.

The greens are **role-mapped** — this is the point of the system. Do not collapse
them into "one brand green".

| Token | Value | Role |
|-------|-------|------|
| `--bg` | `oklch(99.2% 0.003 160)` | Near-white page canvas (not pure `#fff` — carries a trace of brand hue) |
| `--surface` | `#F4F2ED` | Warm cream cards — they must read *on* the white page |
| `--bg-tinted` | `#edebe9` | Ceramic — hover, deeper zones |
| `--primary` | `#006241` | Starbucks Green — headings, tabs, icons, links |
| `--accent` | `#00754A` | Green Accent — interactive / "now" signal |
| `--house` | `#1E3932` | House Green — deep bands, footer |
| `--primary-dim` / `--primary-light` | `#d4e9e2` | Green Light — icon containers, focus rings |
| `--gold` | `#cba258` | Ceremony only — borders, and gold on dark |
| `--gold-ink` | `#856121` | Gold **text on light surfaces** (see note below) |
| `--text` | `rgba(0,0,0,0.87)` | Text Black — never pure black |
| `--text-2` | `#33433d` | Rewards Green — muted slate body copy |
| `--text-3` | `rgba(0,0,0,0.58)` | Text Black Soft — metadata |

- **Two golds, deliberately.** The doc's `#cba258` is calibrated for dark-green
  surfaces (5.25:1 there, but only **2.08:1 on cream** — fails WCAG AA). Gold *text*
  on a light surface must use `--gold-ink`. Gold is for achievement moments only
  (award badge, citation pill, thesis label) — never a general accent.
- **Geometry:** `--r-card: 12px` for anything holding content, `--r-pill: 50px` for
  anything label-shaped, `50%` for circular icon containers. No other radii.
- **No coloured side-stripes.** `border-left`/`border-right` wider than 1px as an
  accent is banned — it is the most overused AI design tell. Use a full hairline
  border, a background tint, or hover motion instead.
- **Width:** `--max-w: min(1320px, 94vw)`. The page uses the screen; prose is capped
  separately in `ch` (68–80ch) so lines stay readable. Do not cap prose in `em`.
- **Elevation:** always layer 2–3 low-alpha shadows (`--shadow-card`, `--shadow-nav`,
  `--shadow-lift`). Never one heavy drop shadow.
- **`scale(0.95)`** is the universal button/row active state.
- Canvas icosahedron ACCENT: `'0, 117, 74'` (the `#00754A` RGB triple in `script.js`)
- Font: System font stack (`-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Helvetica Neue', sans-serif`) with `letter-spacing: -0.01em` on `body` — hierarchy via weight and size only

Do not change the overall aesthetic without the user's approval. Do not introduce
glassmorphism, gradients (the system is solid color-block throughout), or
blue/purple/cyan color schemes.

**Dark mode exists** (`[data-theme="dark"]`, toggled in the nav and persisted). It
remaps the canvas to House Green. The design doc has no dark variant — this is a
deliberate extension. Keep both themes passing WCAG AA when changing colors.

---

## Content Locations (all in `index.html`)

| What to change          | Where to find it                                  |
|-------------------------|---------------------------------------------------|
| Name                    | `.name` spans in `.hero`                          |
| Nickname / location     | `.name-sub`                                       |
| Role / tagline          | `.tagline`                                        |
| About bio               | `.lede`, `.about-body` paragraphs, `.about-aside`  |
| Education degrees       | `.edu-item` divs in `#education` (02)             |
| Thesis abstract/link    | `.thesis-book` in `#education` (02)               |
| Experience roles        | `.exp-item` divs in `#experience` (03)            |
| Research keywords       | `.kw-cloud` pills + `.kw-desc` panels in `#research` (04) |
| Publications            | `.pub-item` articles in `#publications` (05)      |
| Personality types       | `.persona-card` divs in `#personality` (06)       |
| Links / URLs            | `.link-row` anchors in `#connect` (07)            |
| Photo                   | `.photo-wrap` — see comment in HTML               |
| Tab labels              | `.tab` anchors in `.tab-nav`                      |
| Footer name             | `<footer>` text                                   |

## Sections (7 total — academic CV priority order)

| # | ID             | Content                                                          |
|---|----------------|------------------------------------------------------------------|
| 01 | `#about`      | Three zones: `.about-rail` (photo + socials) · `.lede` spanning · `.about-body` + `.about-aside` margin note |
| 02 | `#education`  | Interactive degree timeline + thesis book + degree detail        |
| 03 | `#experience` | Vertical timeline of roles (JS-drawn connectors)                 |
| 04 | `#research`   | Keyword cloud + sticky description panel (click to focus)        |
| 05 | `#publications` | 5 papers in a 2-up grid + gold citation pills + Scholar link   |
| 06 | `#personality` | Enneagram Type 3 + ENFJ/INFJ character cards                    |
| 07 | `#connect`    | 7 links with 36px circular icon containers                      |

Sections **06 and 07 share one row** inside `.section-pair` (≥901px; stacked below).
Because they sit at the same vertical position, the tab scroll-spy can never
distinguish "scrolled to Connect" from "scrolled to Personality" — clicking the tab
is handled explicitly via `lastClicked` in `initTabs()`. This is inherent, not a bug.

The nav also carries a **theme toggle** (light / dark) and a **TH/EN language
toggle** driven by `data-i18n` attributes; both live in `.nav-controls`.

## Real Profile Info

- **Name:** Punyawee Anunpattana (Bell)
- **Role:** Research Fellow, Augmented Human Lab, NUS Singapore
- **PhD:** Information Science, JAIST (2018–2023)
- **B.Eng.:** Information and Communication Technology, SIIT, Thammasat University (2014–2018)
- **Thesis:** "Analyzing Learning Process on Educational Assessment and Its Theoretical Concepts Using Motion in Mind" — https://dspace.jaist.ac.jp/dspace/bitstream/10119/18418/2/paper.pdf
- **Email:** punyawee@ahlab.org
- **LinkedIn:** linkedin.com/in/bell-punyawee
- **GitHub:** github.com/bellpunyawee
- **Scholar:** scholar.google.com/citations?user=J4xtAsQAAAAJ (141 citations, h-index 6)
- **ResearchGate:** researchgate.net/profile/Punyawee-Anunpattana-2

---

## Style Rules

- **Colors:** Only change via CSS custom properties in `:root` at the top of `style.css`.
  Never hardcode a hex in a component rule — that is what forced the old thesis-book
  dark-mode override block, and it has been removed.
- **Accent in canvas:** Must also update `ACCENT` constant in `script.js` when changing `--accent`
- **Spacing:** Use existing `--sp-*` tokens; avoid arbitrary pixel values
- **Radius:** Use `--r-card` / `--r-pill` / `50%`. Do not introduce new radius values.
- **Shadows:** Use `--shadow-card` / `--shadow-nav` / `--shadow-lift`
- **Fonts:** System font stack only — do not add Google Fonts or web fonts
- **Contrast:** Any color change must keep both themes at WCAG AA (4.5:1 for body
  text, 3:1 for large). Gold on light surfaces is the known trap — use `--gold-ink`.
  When auditing contrast in the browser, resolve colours through a canvas — `--bg`
  is `oklch()` and naive parsing of `getComputedStyle` reports nonsense ratios.
- **Copy:** Every user-visible string needs a `data-i18n` key with **both** an `en`
  and a `th` entry in `TRANSLATIONS` (`script.js`). A missing key silently falls
  back to the other language.
- **Voice:** The prose is deliberately playful and coffee-themed (see `.impeccable.md`).
  Structured data — publication titles, institutions, dates — stays plain.

---

## Icon Rules (STRICT)

- **Never** use emoji as icons. Zero exceptions.
- Use **inline SVG stroke icons** only — Lucide/Heroicons outline style
- `stroke-width="1.75"`, `fill="none"`, `stroke="currentColor"`
- In link rows and education items: 36px **circular** (`border-radius: 50%`) container, `--primary-dim` (Green Light) background, `--primary` stroke
- In tab nav: icons are inline (no container), inherit tab color via `currentColor`

## Motion

Four effects, all pure CSS and all optional by design:

| Effect | How | Fallback |
|--------|-----|----------|
| Scroll-progress bar | `.accent-bar` + `animation-timeline: scroll()` | one-shot reveal |
| Swash under "Bell" | inline SVG + `stroke-dashoffset` | drawn, unanimated |
| Card hover lift/tilt | `transform` on hover | none needed |
| Section reveals | `animation-timeline: view()` | content simply visible |

### Grid placement gotcha

`.about-profile` places four items in a 3×2 grid and **nothing spans rows** on
purpose. An earlier version had `.about-body { grid-row: 1 / span 2 }`; the browser
distributes a spanning item's height across the rows it covers, which inflated row 1
to 356px against a 250px photo and pushed the social icons 130px down. If you add an
item here, give it an explicit single-row placement.

Two more layout rules worth keeping:
- `.pub-more` must stay **outside** `.pub-list` — inside, the 2-column grid lays the
  Scholar link out as if it were a sixth paper.
- In the two-column Education view the book's `margin-block` is zeroed, or its top
  edge sits 32px below the degree detail beside it.

**Sections are visible by default**; reveals are added only inside
`@supports (animation-timeline: view())`. Never reintroduce `.section { opacity: 0 }`
— that made content depend on JS, so a script failure blanked the page.

Note: `.tab-nav { top: 3px }` must stay in an `@supports` block placed **after**
`.tab-nav`'s own `top: 0`, or the later rule wins and the bar overlaps the nav.

## Common Tasks

**Add a new link:**
Copy an existing `.link-row` in `#connect`, replace the SVG inside `.link-icon`, update `href`, `.link-name`, `.link-desc`.

**Add a new section:**
Follow the `<section class="section">` pattern with `.section-head` header. Increment the `<span class="n">` number.

**Change the accent color:**
1. Update `--accent` in `:root` of `style.css`
2. Update `ACCENT` on the marked line in `script.js` (use `r, g, b` format — currently `'0, 117, 74'`)

**Change rotation speed:**
In `script.js`, adjust `SPEED` (lower = slower). Also `TILT` for the static viewing angle.

**Update thesis link:**
In `#education`, find `.thesis-link` anchor and update the `href` attribute.

**Add a publication / paper:**
Copy an existing `.pub-item` in `#publications`, update year, title, and author/citation info.

---

## What NOT to change without asking

- The icosahedron geometry in `script.js` (it is mathematically exact)
- The `clamp()` spacing system (it handles all screen sizes)
- The `IntersectionObserver` scroll-reveal logic
- The thesis book SVG (it is the same mathematical projection as the canvas)
- The role mapping of the four greens — collapsing them into one green flattens the system
