#!/bin/sh
# Bun minifies the CSS and puts a hash of the content in the file names, so that browsers can keep
# them for 1 year (see src/_headers).
# The font stays external, because Bun puts small url() files inside the CSS
# (https://github.com/oven-sh/bun/issues/50175). It keeps its name: if you change the font file,
# give it a new name.
set -e
cd "$(dirname "$0")"
rm -rf dist .stage
# The page links its files by name, so the code and the assets go side by side before the build.
mkdir .stage
cp -r src/. assets/. .stage/
bun build .stage/index.html --minify --outdir=dist --external '*.woff2'
# The page has no script file of its own, but Bun adds an empty one. Remove it.
for script in dist/*.js; do
  if [ ! -s "$script" ]; then
    sed "s|<script type=\"module\" crossorigin src=\"./${script#dist/}\"></script>||" dist/index.html >dist/index.html.new
    mv dist/index.html.new dist/index.html
    rm "$script"
  fi
done
# These keep their names, because other sites ask for them. The font is external.
cp -r .stage/fonts .stage/robots.txt .stage/sitemap.xml .stage/_headers .stage/preview.png .stage/favicon.ico .stage/favicon.png .stage/avatar.webp dist/
rm -rf .stage
