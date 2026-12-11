# gsm — mailcow admin UI skin (CSS only)

A **skin**, not a rebuild: mailcow keeps every function and every backend; this folder is
a stylesheet you drop into its theme directory. The result reads like a modern hosting
control panel — white surfaces, one blue accent, soft radii, quiet tables — in light and
dark.

| | |
|---|---|
| Live preview | <https://trisdaresa.github.io/mock-sites/sites/gsm-mailcow-theme/> |
| Modelled on | one.com's control-panel surface (not its layout — see below) |
| Requires | mailcow **2026-10+** (themes) |
| Installed files | `data/web/css/themes/gsm/{theme.css,dark.css,theme.json}` |
| Survives `update.sh` | Yes — own theme folders are untracked |

## Preview page

`index.html` is a **harness**: Bootstrap 5.3.3 plus the class names mailcow actually uses,
lifted from its `data/web/templates/`. It links the real `theme.css`, and its Dark-mode
button flips the real `dark.css` on and off — so the page you're looking at *is* the theme,
not a mock of it. The fake mailbox rows are illustrative only.

## Install

```bash
sudo ./install.sh /opt/mailcow-dockerized
```

Then **System → Configuration → Options → Customize → Theme = gsm**, or set it for
everyone in `data/web/inc/vars.local.inc.php`:

```php
$UI_THEME = 'gsm';
```

Revert by selecting another theme in the UI, or deleting the folder. Nothing else is
created.

## Change the brand

`theme.css`, first block — `--gsm-brand` (plus `--gsm-brand-dk`, `--gsm-brand-soft`). One
value drives buttons, links, active tabs, focus rings and progress bars. Dark mode carries
its own lighter blue in `dark.css`.

## What it restyles

Navbar, dropdowns, buttons and button groups, tabs, forms and selects, tables incl.
DataTables chrome, cards/panels, modals, alerts, badges, progress bars, pagination, focus
rings, scrollbars, print view. Type is `Inter` first, then the system stack — no font is
bundled and nothing is fetched from a CDN.

## What a skin cannot do

- **Layout.** You get mailcow's structure: top navbar, its page flow, its tables. No left
  rail, no tile start page, no "Manage" drill-down.
- **Wording, menu items, fields.** Those are Twig templates — a fork, not a theme, with a
  merge cost on every release.
- **Hiding is not access control.** `display:none` only hides a control; the route and the
  API stay reachable. mailcow's own permission checks remain the real enforcement.

## Verified / not verified

Verified in a real browser at 1440 px, light and dark: 14 px type, 8–14 px radii, no
horizontal overflow, 13.8:1 text contrast on the dark table. Two bugs found and fixed in
that pass — Bootstrap paints cells from `--bs-table-color` (dark mode was black-on-dark
until set), and `input[type="number"]` beat the dark rule on specificity (now driven by
`--mc-input-bg`).

**Not verified:** components only a live instance has — mailbox sidebar, DataTables
dialogs, login page, SOGo. Expect one visual pass on 172.16.10.10 after install.

## Licence

mailcow: dockerized is GPL-3.0. Running this skin on your own instance is not distribution —
no publishing obligation. **These files are published anyway**, on this public repo, so they
are offered under the same terms: original CSS, reuse and modify freely. No mailcow code is
copied here — only its documented CSS variable names and class names.
