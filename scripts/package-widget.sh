#!/bin/sh
set -eu
widget=${1:?widget name required}
build=${2:?frontend output required}
metadata=liferay/$widget
mkdir -p dist
stage=$(mktemp -d "$PWD/dist/.stage.XXXXXX")
trap 'rm -rf "$stage"' EXIT
cp -R "$build" "$stage/static"
cp -R liferay/WEB-INF "$stage/WEB-INF"
cp "$metadata/$widget.client-extension-config.json" "$stage/"
(cd "$stage" && zip -qr "$widget.zip" "$widget.client-extension-config.json" WEB-INF static)
mv "$stage/$widget.zip" "dist/$widget.zip"
