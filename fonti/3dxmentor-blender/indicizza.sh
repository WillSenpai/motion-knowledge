#!/bin/bash
# Indicizza con eyes le lezioni scelte della playlist 3DXMentor (luci, materiali, animazione). Senza cookie.
# Uso: bash indicizza.sh  (scrive indicizza.log; salta le lezioni già indicizzate grazie alla cache di eyes)
cd "$(dirname "$0")"
tr -d '\r' < elenco.txt | while IFS='|' read -r n id area titolo; do
  [ -z "$id" ] && continue
  echo "== $n $id $titolo"
  eyes index "https://www.youtube.com/watch?v=$id" --lang hi --quality 1080 --transcriber captions < /dev/null 2>&1 | tail -2
done
echo fine
