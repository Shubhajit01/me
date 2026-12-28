#!/bin/sh
# Copies src/ and assets/ side by side into dist/, and gives the cached files a hash of their content in the name,
# so that browsers can keep them for 1 year (see src/_headers).
set -e
cd "$(dirname "$0")"
rm -rf dist
mkdir dist
cp -r src/. assets/. dist/

# $1 is the file to copy, $2 is the file that links to it.
# The first name stays too, because other sites can ask for it.
hash_name() {
  hash=$(shasum -a 256 "dist/$1" | cut -c1-8)
  hashed="${1%.*}-$hash.${1##*.}"
  cp "dist/$1" "dist/$hashed"
  sed "s|\"$1\"|\"$hashed\"|g" "dist/$2" >"dist/$2.new"
  mv "dist/$2.new" "dist/$2"
}

# The font keeps its name: if you change the font file, give it a new name.
hash_name styles.css index.html
hash_name favicon.svg index.html
hash_name avatar.avif index.html
hash_name avatar.webp index.html
hash_name avatar.png index.html
