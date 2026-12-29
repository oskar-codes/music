#!/bin/bash

shopt -s globstar

start_time=`date +%s%N`

rm -rf ./out
mkdir -p ./out/music

# Split the template around the content placeholder
template=$(<template/template.html)
header="${template%%'{{CONTENT}}'*}"
footer="${template#*'{{CONTENT}}'}"

# Recursively compile markdown files, keeping the same structure
for f in src/**/*.md; do
  rel="${f#src/}"                     # relative path under src
  out="out/music/${rel%.md}.html"     # change .md -> .html
  dir="${out%/*}"
  [ -d "$dir" ] || mkdir -p "$dir"

  echo "-> $f"

  {
    printf '%s\n' "$header" &&
    cmark-gfm "$f" -e footnotes -e table -e strikethrough -e autolink -e tagfilter -e tasklist --unsafe &&
    printf '%s\n' "$footer"
  } > "$out" || { echo "Failed to build $f. Stopping." >&2; exit 1; }
done

# Copy all files of template/ to out/, except for template.html
echo "-> Copying template files."
cp -r template/. out/music/ && rm out/music/template.html || exit 1

# Number the chapters, generate the table of contents and navigation, check links
echo "-> Linking pages."
node processing/link-pages.js || exit 1

end_time=`date +%s%N`
echo "Build finished in $(( (end_time - start_time) / 1000000 ))ms."
