# Riprende la rigenerazione delle anteprime dopo la modifica fromTo dell'adapter HyperFrames (26/11/2026).
# Uso (dalla radice del workspace): bash motion-knowledge/fonti/smertimba-testi/verifica-adapter/riprendi.sh
D=motion-knowledge/fonti/smertimba-testi/verifica-adapter
while read c; do c=${c%$'
'}
  node motion-knowledge/scripts/anteprime.mjs "$c" > /dev/null 2>&1 < /dev/null || echo "ERRORE $c"
done < $D/da-rifare.txt
echo fine
