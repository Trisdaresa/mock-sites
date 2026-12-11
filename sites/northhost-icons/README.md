# Northhost · icon-heavy — mock site modelled on one.com

Third variant of the Northhost page: the same layout and copy as
[`../northhost/`](../northhost/), rebuilt around **icons as the primary visual
language**. No stock photos, no illustrations, no icon font — one inline SVG sprite at
the top of the document, referenced 47 times.

| | |
|---|---|
| Modelled on | one.com (structure only) |
| Type | Hosting landing page · icon-heavy variant |
| Preview | <https://trisdaresa.github.io/mock-sites/sites/northhost-icons/> |
| Icons | 24 symbols, 47 uses, ~5 KB of `<path>` markup, 0 HTTP requests |

## What changed from `../northhost/`

| | northhost | northhost-icons |
|---|---|---|
| Hero fine print | one line of text | four benefit chips, each with a glyph |
| Nav | plain text links | icon + label per item |
| New section | — | **"Everything in the box"**: 12-tile icon grid + 6-badge stack strip |
| Product cards | one icon each | icon + a row of three secondary glyphs |
| Support / footer | text only | icon badges; footer icon links |
| Requests for imagery | 0 (already) | 0 — still one HTML + one CSS + one JS |

## How the icon system works

```html
<svg width="0" height="0" style="position:absolute" aria-hidden="true">  <!-- sprite -->
  <symbol id="i-shield" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" …>…</g></symbol>
  …
</svg>

<svg aria-hidden="true"><use href="#i-shield"/></svg>   <!-- any use, anywhere -->
```

- **One glyph set, one style:** 24 × 24 viewBox, `fill:none`, `stroke:currentColor`,
  1.7 stroke width, round caps. Because the stroke is `currentColor`, an icon inherits
  the colour of its container — no per-icon CSS.
- **Size comes from CSS**, not attributes: `.icotile__ico svg{width:23px;height:23px}`.
  Every icon context has an explicit size, so nothing collapses to 0 or blows up if a
  rule is missed.
- **Decorative by default:** every `<use>` wrapper carries `aria-hidden="true"` because
  the adjacent text already names the thing. Icons that were the only label (the footer
  links) are inside `<a aria-label="…">` instead.

## Adding an icon

1. Paste a `<symbol id="i-name" viewBox="0 0 24 24">` into the sprite, using
   `fill="none" stroke="currentColor" stroke-width="1.7"` with round caps.
2. Reference it: `<svg aria-hidden="true"><use href="#i-name"/></svg>`.
3. Give that `<svg>` a width/height in the stylesheet.

Verify with the check used here: every `use[href]` must resolve
(`document.querySelector(href)` non-null), and every icon must have a rendered box
(`getBoundingClientRect().width >= 8`). A typo in an `#id` fails silently otherwise —
you get empty space, not an error.

## What is mocked

Same as the parent site: the domain search is a local simulation (labelled "Demo only"),
plan buttons are in-page anchors, and the stats are invented.

## To make it real

Identical integration list to [`../northhost/README.md`](../northhost/README.md) —
registrar API, payment gateway, provisioning hook, server-side domain validation.

## Security notes

- No new input surface: icons are static markup, no `innerHTML`, no fetching.
- The sprite is inline, so there is no external asset to be swapped or MITM'd, and no
  icon-font CDN in the supply chain.
- The domain input keeps the parent's sanitiser (`[a-z0-9.-]`, rendered via
  `textContent`), verified in-browser.

## Brand swap

`northhost` in `index.html`; `--brand` / `--brand-dk` in `assets/style.css`. Icon colour
follows those tokens automatically.
