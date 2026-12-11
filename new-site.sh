#!/usr/bin/env bash
# Scaffold a new mock site from _template and register it in the gallery + README.
#
#   ./new-site.sh <slug> "<Display Name>" "<modelled on>"
#   ./new-site.sh acme-saas "Acme SaaS" "linear.app"
#
# Creates sites/<slug>/ with index.html, assets/, README.md, then inserts a card into
# index.html and a row into the README table. Nothing is committed.
set -Eeuo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
slug="${1:-}"
name="${2:-}"
modelled="${3:-}"

if [[ -z "$slug" || -z "$name" || -z "$modelled" ]]; then
  echo "usage: ./new-site.sh <slug> \"<Display Name>\" \"<modelled on>\"" >&2
  echo "  e.g. ./new-site.sh acme-saas \"Acme SaaS\" \"linear.app\"" >&2
  exit 2
fi

if [[ ! "$slug" =~ ^[a-z0-9][a-z0-9-]{0,40}$ ]]; then
  echo "error: slug must be lowercase letters, digits and hyphens (got '$slug')" >&2
  exit 2
fi

dest="$REPO_DIR/sites/$slug"
if [[ -e "$dest" ]]; then
  echo "error: sites/$slug already exists" >&2
  exit 1
fi

cp -a "$REPO_DIR/_template" "$dest"

python3 - "$REPO_DIR" "$slug" "$name" "$modelled" <<'PY'
import html, pathlib, sys

repo, slug, name, modelled = sys.argv[1:5]
name_esc, model_esc = html.escape(name), html.escape(modelled)

# --- fill the placeholder tokens in the new site -------------------------
for path in pathlib.Path(repo, "sites", slug).rglob("*"):
    if path.is_file() and path.suffix in {".html", ".css", ".js", ".md"}:
        text = path.read_text(encoding="utf-8")
        text = (text.replace("__SLUG__", slug)
                    .replace("__NAME__", name_esc)
                    .replace("__MODELLED__", model_esc)
                    .replace("__TAGLINE__", modelled))
        path.write_text(text, encoding="utf-8")

# --- gallery card --------------------------------------------------------
card = f"""      <article class="card">
        <h2>{name_esc}</h2>
        <p class="model">modelled on <b>{model_esc}</b></p>
        <p>Replace this with one sentence on what the layout demonstrates.</p>
        <div class="tags"><span>{model_esc}</span></div>
        <a class="open" href="sites/{slug}/">Open demo <span aria-hidden="true">&rarr;</span></a>
      </article>
"""
index = pathlib.Path(repo, "index.html")
text = index.read_text(encoding="utf-8")
marker = "      <!-- SITES:END -->"
if marker not in text:
    sys.exit("error: gallery marker '<!-- SITES:END -->' not found in index.html")
text = text.replace(marker, card + marker, 1)
index.write_text(text, encoding="utf-8")

# --- README table row ----------------------------------------------------
row = f"| `{slug}` | {model_esc} | TODO: what it demonstrates | [open](sites/{slug}/) |\n"
readme = pathlib.Path(repo, "README.md")
text = readme.read_text(encoding="utf-8")
end = "<!-- SITES:TABLE:END -->"
if end not in text:
    sys.exit("error: table marker '<!-- SITES:TABLE:END -->' not found in README.md")
text = text.replace(end, row + end, 1)
readme.write_text(text, encoding="utf-8")

print(f"created sites/{slug}/ and registered it in index.html + README.md")
PY

cat <<EOF

Next:
  1. Read the reference site before writing markup; list its section order.
  2. Fill in sites/$slug/README.md — modelled / mocked / to-make-real / security.
  3. Swap the copy, prices and brand tokens; balance bullet counts across cards.
  4. Preview:  python3 -m http.server 8080   ->  http://localhost:8080/sites/$slug/
  5. Verify at 1440 px and 390 px (full page, mobile nav open, scrollWidth == clientWidth).
  6. Tidy the gallery card sentence and the TODO row in README.md.
EOF
