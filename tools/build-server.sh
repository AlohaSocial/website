#!/bin/sh
# SPDX-License-Identifier: AGPL-3.0-or-later
#
# Build the site for aloha.social's web server (Apache with Ubuntu's defaults) and
# check its links. Files left over from an earlier build are removed from the output
# folder. Then copy its contents into the server's document root, deleting what is
# no longer there (rsync --delete).
#
#   tools/build-server.sh [output-folder]     (default: public)
set -eu
out="${1:-public}"
hugo --gc --minify --panicOnWarning --noBuildLock --cleanDestinationDir -d "$out"
# The server answers a page address without the slash at the end with a redirect.
bad=$(grep -rhoE --include='*.html' "href=[\"']?/[^\"' >]*" "$out" \
  | sed -E "s/^href=[\"']?//; s/[#?].*//" | grep -vE '/$|\.[a-z0-9]+$' | sort -u || true)
if [ -n "$bad" ]; then
  echo "These internal links need a slash at the end:" >&2
  echo "$bad" >&2
  exit 1
fi
echo "Built $out: $(find "$out" -name index.html | wc -l | tr -d ' ') pages."
