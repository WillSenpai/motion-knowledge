#!/usr/bin/env node
// Fase 4b: elenco compatto delle tecniche per la deduplicazione semantica (0 token).
//   node motion-knowledge/scripts/fonti/compatta.mjs fonti/bart-vfx
// Assegna a ogni tecnica un id stabile T0001… (ordine: video, poi posizione nella scheda) → tecniche.json
// e scrive un file per famiglia in compatto/<famiglia>.txt: "T0001 | nome | principio | 2 passi".
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const DIR = path.resolve(VAULT, process.argv[2] || 'fonti/bart-vfx');
export const FAMIGLIE = {
  effetti: ['effetto'],
  camera3d: ['camera', '3d'],
  testo_forme_ui: ['testo', 'forma', 'ui', 'grafico'],
  transizioni_principi: ['transizione', 'hook', 'principio', 'flusso-di-lavoro'],
};
const tecniche = [];
for (const f of fs.readdirSync(path.join(DIR, 'schede')).sort()) {
  const s = JSON.parse(fs.readFileSync(path.join(DIR, 'schede', f), 'utf8'));
  (s.tecniche || []).forEach((t, i) => tecniche.push({id: `T${String(tecniche.length + 1).padStart(4, '0')}`, video: s.video, titolo: s.titolo, indice: i, ...t}));
}
fs.writeFileSync(path.join(DIR, 'tecniche.json'), JSON.stringify(tecniche, null, 1));
const OUT = path.join(DIR, 'compatto');
fs.mkdirSync(OUT, {recursive: true});
const corto = (s, n) => String(s || '').replace(/\s+/g, ' ').slice(0, n);
for (const [fam, cats] of Object.entries(FAMIGLIE)) {
  const righe = tecniche.filter((t) => cats.includes(t.categoria))
    .map((t) => `${t.id} | ${corto(t.nome, 60)} | ${corto(t.principio, 170)} | ${(t.passi_ae || []).slice(0, 2).map((p) => corto(p, 60)).join('; ')}`);
  fs.writeFileSync(path.join(OUT, `${fam}.txt`), righe.join('\n') + '\n');
  console.log(`${fam}: ${righe.length} tecniche, ~${Math.round(righe.join(' ').split(/\s+/).length * 1.4 / 1000)}k token`);
}
