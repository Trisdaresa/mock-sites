#!/usr/bin/env bash
# Install the "gsm" mailcow theme onto a mailcow: dockerized instance.
#   ./install.sh /opt/mailcow-dockerized
# Look-only: copies CSS into data/web/css/themes/gsm/. Touches no templates,
# no PHP, no database.
set -Eeuo pipefail

MAILCOW_DIR="${1:-/opt/mailcow-dockerized}"
SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEST="$MAILCOW_DIR/data/web/css/themes/gsm"

[[ -f "$MAILCOW_DIR/mailcow.conf" ]] || { echo "not a mailcow directory: $MAILCOW_DIR" >&2; exit 2; }
[[ $EUID -eq 0 ]] || { echo "run as root (mailcow data/ is root-owned)" >&2; exit 2; }

install -d -m 0755 "$DEST"
install -m 0644 "$SRC/theme.css" "$SRC/dark.css" "$SRC/theme.json" "$DEST/"

# phpfpm/nginx run as non-root inside the container; the mount is read-only for nginx
chmod -R a+rX "$DEST"

echo "installed to $DEST"
echo
echo "Activate:  System > Configuration > Options > Customize > Theme = gsm"
echo "Or default for all users:  echo \"\$UI_THEME = 'gsm';\" >> $MAILCOW_DIR/data/web/inc/vars.local.inc.php"
echo "Then:  $MAILCOW_DIR/update.sh --skip-start  &&  (cd $MAILCOW_DIR && docker compose up -d)"
echo "       (a plain page reload is usually enough; the CSS is not cached by the app)"
