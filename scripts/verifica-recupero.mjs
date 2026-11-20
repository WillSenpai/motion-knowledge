#!/usr/bin/env node
// Prova di recupero: una tecnica è archiviata solo se il sistema la ritrova.
// Per ogni domanda controlla che la voce attesa sia PRIMA nella ricerca combinata, che compaia tra i primi 5 anche nel solo
// canale Graphify e nel solo indice (soglia alzata da 3 a 5 il 20/11/2026: con le note dei principi di Bart_VFX un canale da solo
// può legittimamente mettere davanti una nota affine), e che i file elencati esistano. Esce con 1 se qualcosa fallisce.
//   node motion-knowledge/scripts/verifica-recupero.mjs
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {cerca} from './cerca.mjs';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CASI = JSON.parse(fs.readFileSync(path.join(VAULT, 'tests/recupero.json'), 'utf8'));

// Le domande con "parafrasi": true evitano apposta le parole delle note: misurano il limite della ricerca per parole
// (nessuna semantica senza LLM) e NON bloccano. La semantica la fornisce l'agente, riformulando (references/search.md).
const avvisiGraphify = [];
let falliti = 0, parafrasiOk = 0, parafrasiTot = 0, graphifyOk = 0, graphifyTot = 0;
for (const {domanda, atteso: att, parafrasi} of CASI) {
  // "atteso" può essere un elenco quando più voci sono risposte corrette (es. tecnica e ricetta che la usa)
  const validi = Array.isArray(att) ? att : [att];
  const atteso = validi.join(' o ');
  const ok = (r) => validi.includes(r?.slug);
  const tutti = cerca(domanda, {n: 5});
  const g = cerca(domanda, {n: 5, solo: 'graphify'});
  const i = cerca(domanda, {n: 5, solo: 'indice'});
  const primo = tutti.risultati[0];
  const problemi = [];
  if (!ok(primo)) problemi.push(`primo risultato ${primo?.slug ?? 'nessuno'} invece di ${atteso}`);
  if (!tutti.graphify.ok) problemi.push(`Graphify non disponibile: ${tutti.graphify.motivo}`);
  else if (!parafrasi) { // Graphify abbina solo titoli e simboli: è una misura riportata, non un requisito (il ripiego è l'indice)
    graphifyTot++;
    if (g.risultati.slice(0, 5).some(ok)) graphifyOk++; else avvisiGraphify.push(domanda);
  }
  if (!i.risultati.slice(0, 5).some(ok)) problemi.push("l'indice da solo non lo mette tra i primi 5");
  if (primo) {
    const percorsi = [primo.note, ...Object.values(primo.file || {}).flatMap((v) => (typeof v === 'string' ? [v] : Array.isArray(v) ? v : []))];
    for (const p of percorsi) if (!fs.existsSync(path.resolve(VAULT, p))) problemi.push(`file mancante: ${p}`);
  }
  if (parafrasi) {
    parafrasiTot++;
    if (ok(primo)) parafrasiOk++;
    console.log(`${ok(primo) ? 'ok     ' : 'mancata'} [parafrasi] «${domanda}» → ${primo?.slug ?? '—'} (atteso ${atteso})`);
    continue;
  }
  console.log(`${problemi.length ? 'FALLITO' : 'ok     '} «${domanda}» → ${primo?.slug ?? '—'}`);
  for (const p of problemi) console.log(`   ✗ ${p}`);
  if (problemi.length) falliti++;
}
const base = CASI.length - parafrasiTot;
if (graphifyTot) console.log('Graphify da solo tra i primi 5: ' + graphifyOk + '/' + graphifyTot + (avvisiGraphify.length ? ' (non trovate: ' + avvisiGraphify.map((d) => '«' + d + '»').join(', ') + ')' : '') + '. L indice da solo deve trovarle tutte.');
console.log(`\n${base - falliti}/${base} domande superate; parafrasi senza parole chiave: ${parafrasiOk}/${parafrasiTot} (misura, non bloccante)`);
process.exit(falliti ? 1 : 0);
