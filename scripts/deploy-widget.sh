#!/bin/sh
set -eu
widget=${1:?widget name required}
docker exec -i -u liferay "${LIFERAY_CONTAINER:-jovial_shirley}" sh -ec '
  cd /opt/liferay/osgi/client-extensions
  temp=$(mktemp .upload.XXXXXX)
  trap '\''rm -f "$temp"'\'' EXIT
  cat > "$temp"
  mv "$temp" "$1.zip"
' sh "$widget" < "dist/$widget.zip"
