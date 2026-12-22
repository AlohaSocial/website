#!/bin/sh
# SPDX-License-Identifier: AGPL-3.0-or-later
#
# Build the site for aloha.social's web server (Apache with Ubuntu's defaults).
# Hugo writes about.html, privacy.html…; Apache only maps folders to index.html,
# so every page is moved to <name>/index.html and /about keeps working without
# rewrite rules. Then copy the contents of the output folder into the server's
# document root.
#
#   tools/build-server.sh [output-folder]     (default: public)
set -eu
out="${1:-public}"
hugo --gc --minify --panicOnWarning --noBuildLock -d "$out"
list=$(mktemp)
# Every language's 404.html stays a file: the web server serves it for pages that
# don't exist (ErrorDocument 404 /404.html, /de/404.html …).
find "$out" -type f -name '*.html' ! -name index.html ! -name 404.html > "$list"
while IFS= read -r f; do
  dir="${f%.html}"
  mkdir -p "$dir"
  mv "$f" "$dir/index.html"
done < "$list"
rm -f "$list"
echo "Built $out for a plain web server: $(find "$out" -name index.html | wc -l | tr -d ' ') pages."
