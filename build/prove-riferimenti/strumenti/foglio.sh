#!/bin/bash
# uso: foglio.sh <id> <tempi separati da virgola>  → <id>/fotogrammi/*.png e fogli/<id>.jpg
cd "$(dirname "$0")/.."
id=$1; at=$2; out="$id/fotogrammi"; rm -rf "$out"; mkdir -p "$out" fogli
npx hyperframes snapshot "$id" --at="$at" --no-end --browser-gpu --output="$out" > "$out/log.txt" 2>&1 || { tail -20 "$out/log.txt"; exit 1; }
files=$(ls "$out"/*.png | sort -V)
args=(); i=0; IFS=',' read -ra T <<< "$at"
for f in $files; do magick "$f" -resize 270x480 -gravity south -background "#111" -splice 0x30 -fill white -pointsize 20 -annotate +0+4 "${T[$i]} s" "$f.l.jpg"; args+=("$f.l.jpg"); i=$((i+1)); done
magick montage "${args[@]}" -tile ${#args[@]}x -geometry +3+3 -background "#111" "fogli/$id.jpg"; rm -f "$out"/*.l.jpg; echo "fogli/$id.jpg"
