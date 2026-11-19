#!/usr/bin/env node
// Fase 4a: raggruppa le tecniche simili di tutte le schede (0 token) → fonti/<fonte>/gruppi.json
//   node motion-knowledge/scripts/fonti/unisci-schede.mjs fonti/bart-vfx
// Somiglianza: Jaccard sulle parole significative di nome + principio, solo dentro la stessa categoria.
// Il risultato è una proposta: un passaggio di revisione unisce o separa i gruppi ambigui e scrive catalogo.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const DIR = path.resolve(VAULT, process.argv[2] || 'fonti/bart-vfx');
const SOGLIA = 0.34;
const VUOTE = new Set('a an the and or of to in on for with by from into it its is are be this that these those your you my we our how create make use using after effects effect animation animate animated style edit editing video simple easy cool nice smooth premium viral un una il lo la i gli le di da del della con per che e o si nel sul come effetto animazione testo'.split(' '));
const parole = (s) => [...new Set(String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/)
  .filter((w) => w.length > 2 && !VUOTE.has(w)).map((w) => w.replace(/(ing|ed|es|s)$/, '')))];
const jaccard = (a, b) => { const A = new Set(a), B = new Set(b); let n = 0; for (const x of A) if (B.has(x)) n++; return n / (A.size + B.size - n || 1); };

const voci = [];
for (const f of fs.readdirSync(path.join(DIR, 'schede')).filter((x) => x.endsWith('.json'))) {
  const s = JSON.parse(fs.readFileSync(path.join(DIR, 'schede', f), 'utf8'));
  for (const t of s.tecniche || []) voci.push({...t, video: s.video, titolo: s.titolo, chiave: parole(`${t.nome} ${t.nome} ${t.principio}`)});
}
// raggruppamento greedy: ogni voce va nel gruppo più simile della sua categoria, se supera la soglia
const gruppi = [];
for (const v of voci.sort((a, b) => a.categoria.localeCompare(b.categoria))) {
  let meglio = null, sm = 0;
  for (const g of gruppi) if (g.categoria === v.categoria) { const s = jaccard(v.chiave, g.chiave); if (s > sm) { sm = s; meglio = g; } }
  if (meglio && sm >= SOGLIA) { meglio.membri.push(v); meglio.chiave = [...new Set([...meglio.chiave, ...v.chiave])].slice(0, 40); }
  else gruppi.push({categoria: v.categoria, chiave: v.chiave, membri: [v]});
}
const out = gruppi.sort((a, b) => b.membri.length - a.membri.length).map((g, i) => ({
  gruppo: i + 1, categoria: g.categoria, frequenza: new Set(g.membri.map((m) => m.video)).size,
  nomi: [...new Set(g.membri.map((m) => m.nome))],
  principio: g.membri[0].principio,
  passi_ae: [...new Set(g.membri.flatMap((m) => m.passi_ae || []))].slice(0, 15),
  valori: Object.assign({}, ...g.membri.map((m) => m.valori || {})),
  fonti: g.membri.map((m) => ({video: m.video, minuti: m.minuti, verifica: !!m.serve_verifica_visiva})),
}));
fs.writeFileSync(path.join(DIR, 'gruppi.json'), JSON.stringify(out, null, 1));
const perCat = {};
for (const g of out) perCat[g.categoria] = (perCat[g.categoria] || 0) + 1;
console.log(`${voci.length} tecniche → ${out.length} gruppi`, perCat);
