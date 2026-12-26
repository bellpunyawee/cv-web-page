# How to Edit and Deploy Your Website

## Files

```
cv-web-page/
├── index.html    ← page content and structure
├── script.js     ← English and Thai text (TRANSLATIONS), and all behaviour
├── style.css     ← colours, type and layout
├── fonts/        ← Prompt and Noto Sans Thai, served from this site
├── photo.jpg     ← your portrait
├── bell.webp, bell-coffee.webp   ← the two Bell drawings the site uses
├── ver1.png, ver1b.png           ← thesis front and back cover
├── Design.md     ← the design in short
├── CLAUDE.md     ← context for Claude (AGENTS.md is the same for other assistants)
└── GUIDE.md      ← this file
```

Open `index.html` in a browser to preview. No server or installation is needed.

---

## Editing text

Most text exists twice in `script.js`: once under `en` and once under `th`. The
`data-i18n` name in `index.html` tells you which entry to look for.

```html
<p data-i18n="about.p1">My 9-to-5 basically makes me…</p>
```

1. Find `'about.p1'` in `script.js`. It appears twice. Change both languages.
2. Change the same English text in `index.html`, for visitors without JavaScript.

`**words**` makes text bold and `*words*` makes it italic. If the text contains an
apostrophe, write `’` or `\'`.

Paper titles, degrees, job titles, institutions and dates are only in `index.html`.

### Add a paper

In `index.html`, find `id="publications"` and copy one `<article class="card paper">`.

- `data-era`: `recent` for 2020–2023, `early` for 2016–2019. For a newer year, also
  change the filter button's label.
- `--sz`: the circle's size, √(citations ÷ highest citations) × 132. With 19 of 78
  citations: √(19 ÷ 78) × 132 = 65px.

### Update the citation totals

Change `141` and the h-index on Home (`.round` in `index.html`), then in `cite.summary`,
`link.scholar.desc` and `about.p2` in `script.js`, in both languages.

### Add a job

Find `id="experience"`, copy a whole `<details class="card hov role">`, and add its
description to `script.js` in both languages as `chapter.experience.detail.5`. Only one
job should have `open`; it is the one shown first.

### Change a link

Links are in `id="connect"`. Change `href`, and the short address next to it. The CV link
sends you an email request until you have a PDF to link to.

### Change your photo

Replace `photo.jpg` with a square picture of the same name, at least 1000 × 1000 pixels.
The current one is 400 × 400, so it looks a little soft on large screens.

### Change a colour

Colours are at the top of `style.css`, once for light and once for dark. `--pour` is the
green water, `--acc` is latte, `--card` is cream. Check that text is still easy to read
in both themes.

---

## Publishing

The site is served from the `main` branch of `github.com/bellpunyawee/cv-web-page`.

1. If you changed `style.css` or `script.js`, raise the number after `?v=` on both links in
   `index.html` (for example `ab1-2` to `ab1-3`). Otherwise visitors may see the old version.
2. Commit and push:

```bash
git add index.html style.css script.js
git commit -m "Update bio"
git push
```

The site updates a few minutes after the push. To undo a change, use `git revert <commit>`
and push again.

---

## How the site behaves

- **Pages.** Home and seven topics, one at a time. Addresses such as `#publications` can be
  shared, and Back and Forward work.
- **Feeding Bell.** Each tap serves a cold brew and the water rises a little, up to 10 cups.
  Bell reacts at 5, 10 and 25. The number is kept in that visitor's browser. It is not a
  total for all visitors.
- **Bell on other pages** says one line, and another after a tap or a choice.
- **Motion.** The button in the header stops all animation, and the choice is remembered.
  Until someone uses it, the site follows the device's reduced-motion setting.
- **Without JavaScript** the whole CV is shown on one page.
- **Printing** gives the whole CV in plain ink, with every detail open.

---

## Asking Claude for help

Open Claude Code in this folder and describe what you want, for example:

- "Add this paper to Publications: …"
- "Update my citations to 150 and h-index to 7"
- "Change the Thai text on the About page to …"
