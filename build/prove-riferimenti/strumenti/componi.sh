#!/bin/bash
# uso: componi.sh <id> <titolo> <durata> <asset...>   (corpo in sorgenti/<id>.html con <script> costruisci(tl))
cd "$(dirname "$0")/.."
id=$1; tit=$2; dur=$3; shift 3
mkdir -p "$id/lib" "$id/a"; cp lib/gsap.min.js "$id/lib/"
for a in "$@"; do cp "assets/livelli/$a" "$id/a/" 2>/dev/null || cp "assets/$a" "$id/a/"; done
{ sed -e "s/__TITOLO__/$tit/" -e "s/__DUR__/$dur/g" strumenti/testa.html; cat "sorgenti/$id.html"; cat strumenti/coda.html; } > "$id/index.html"
echo "$id pronto"
