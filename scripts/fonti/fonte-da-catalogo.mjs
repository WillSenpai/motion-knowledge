#!/usr/bin/env node
// Crea library/techniques/<slug>/fonte.json dalla voce del catalogo di una fonte (0 token).
//   node motion-knowledge/scripts/fonti/fonte-da-catalogo.mjs fonti/bart-vfx <slug-catalogo> [<slug-tecnica>] [--guardato "…"]
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const [dirFonte, slugCat, slugTec = slugCat] = process.argv.slice(2).filter((a, i, arr) => !a.startsWith('--') && arr[i - 1] !== '--guardato');
const iG = process.argv.indexOf('--guardato');
const DIR = path.resolve(VAULT, dirFonte), FONTE = path.basename(DIR);
const v = JSON.parse(fs.readFileSync(path.join(DIR, 'catalogo.json'), 'utf8')).find((x) => x.slug === slugCat);
if (!v) { console.error(`voce ${slugCat} non trovata nel catalogo`); process.exit(1); }
const visti = new Set();
const video = v.fonti.filter((f) => !visti.has(f.video) && visti.add(f.video)).slice(0, 6)
  .map((f) => ({id: f.video, titolo: `${f.titolo} (${FONTE})`, url: f.url, minuti: f.minuti}));
const fonte = {
  tipo: 'tutorial-reconstruction',
  riferimento: `${FONTE}: ${v.frequenza} video (voce di catalogo «${v.slug}»)`,
  licenza: 'tecnica ricostruita da tutorial; nessun materiale dei video incluso',
  catalogo: {fonte: FONTE, voce: v.slug, esito: v.esito, rif: v.rif, frequenza: v.frequenza},
  video, principio: v.sintesi, passi_ae: v.passi_ae.slice(0, 10),
  keywords: [...new Set(`${v.nome} ${v.slug.replace(/-/g, ' ')}`.toLowerCase().split(/[^a-zà-ù0-9]+/).filter((w) => w.length > 2))],
  related: v.rif && !String(v.rif).startsWith('camera:') ? [v.rif] : [],
  difficolta: 'intermediate',
  ...(iG > 0 ? {guardato: process.argv[iG + 1]} : {}),
};
const dest = path.join(VAULT, 'library/techniques', slugTec);
fs.mkdirSync(dest, {recursive: true});
fs.writeFileSync(path.join(dest, 'fonte.json'), JSON.stringify(fonte, null, 1));
console.log(`fonte.json per ${slugTec} da «${v.slug}» (${v.frequenza} video)`);
