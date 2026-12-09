#!/bin/bash
# uso: componi3d.sh <id> <titolo> <durata> <asset...>   (sorgenti/<id>.html = overlay 2D + costruisci(tl); sorgenti/<id>.mjs = scena 3D)
cd "$(dirname "$0")/.."
id=$1; tit=$2; dur=$3; shift 3
mkdir -p "$id/lib" "$id/a"; cp lib/gsap.min.js lib3d/kit3d.mjs lib3d/easing.mjs "$id/lib/"; [ -d "$id/lib/three" ] || cp -r lib3d/three "$id/lib/"
for a in "$@"; do cp "assets/livelli/$a" "$id/a/" 2>/dev/null || cp "assets/$a" "$id/a/"; done
cp "sorgenti/$id.mjs" "$id/scena.mjs"
{ sed -e "s/__TITOLO__/$tit/" -e "s/__DUR__/$dur/g" strumenti/testa3d.html; cat "sorgenti/$id.html"; sed "s/__DUR__/$dur/g" strumenti/coda3d.html; } > "$id/index.html"
echo "$id pronto"
