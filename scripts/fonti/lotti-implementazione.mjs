#!/usr/bin/env node
// Fase C: prepara i lotti di implementazione dal catalogo (0 token) → fonti/<fonte>/lotti/lotto-NN.json
//   node motion-knowledge/scripts/fonti/lotti-implementazione.mjs fonti/bart-vfx [--dimensione 6]
// Ogni lotto contiene SOLO ciò che serve all'agente: per ogni voce id e slug già assegnati, sintesi, passi, valori,
// capacità, fonti con minuti e (per le varianti) la tecnica di libreria a cui appartengono.
// Ordine: frequenza nel canale; voci con capacità non ancora coperte dal motore vanno in lotti/bloccate.json.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const DIR = path.resolve(VAULT, process.argv[2] || 'fonti/bart-vfx');
const iD = process.argv.indexOf('--dimensione');
const N = iD > 0 ? Number(process.argv[iD + 1]) : 6;
// capacità già implementate nei due adapter (aggiornare quando si estende il motore)
const DISPONIBILI = new Set(['translate', 'opacity', 'scale', 'rotate', 'blur', 'color', 'shadow', 'clip', 'wiggle', 'posterize', 'text-split', 'text-split-words',
  '3d', 'perspective', 'trim-path', 'glow', 'gradient', 'directional-blur', 'rounded-rect', 'displacement', 'grain', 'camera', 'null-parent', 'noise-texture',
  // 20/11/2026: mask-shape (solo maschere ellittiche sfumate: l'agente segnala le altre «non-esprimibile»), chromatic-aberration, morph,
  // image (con gradiente di ripiego), expression-bounce (approssimato con spring/back), cursor/shake/zoom (sono scala, posizione, wiggle),
  // light-leak (gradiente radiale in fusione screen), typewriter e counter (proprietà chars e counter)
  'mask-shape', 'chromatic-aberration', 'morph', 'image', 'expression-bounce', 'cursor', 'shake', 'zoom', 'light-leak', 'typewriter', 'counter',
  // 23/11: repeater, clip; 26/11 (Smertimba): ordine dello stagger (staggerOrder), step centrato e per keyframe (tracking), scaleX/scaleY,
  // testo che ritaglia un'immagine (backgroundClip: text, come text-gradient-fill)
  'repeater', 'clip', 'stagger-order', 'step-center', 'scale-xy', 'text-clip',
  // 27/11: svg-text con textPath (startOffset) e tratteggio dei contorni delle lettere (dash)
  'text-path', 'text-outline-path']);
const catalogo = JSON.parse(fs.readFileSync(path.join(DIR, 'catalogo.json'), 'utf8'));
const esistenti = new Set(fs.readdirSync(path.join(VAULT, 'library/techniques')));
const idUsati = new Set(fs.readdirSync(path.join(VAULT, 'library/techniques')).map((s) => {
  const f = path.join(VAULT, 'library/techniques', s, 'motion-spec.json');
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).id : null;
}).filter(Boolean));
let prossimo = Math.max(11, ...[...idUsati].map((i) => Number(i.split('-')[1]))) + 1;

// voci già implementate con un altro slug: lo dice fonte.json (catalogo.voce)
const giaCollegate = new Set(fs.readdirSync(path.join(VAULT, 'library/techniques')).map((s) => {
  const f = path.join(VAULT, 'library/techniques', s, 'fonte.json');
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).catalogo?.voce : null;
}).filter(Boolean));
const daFare = catalogo.filter((v) => v.esito === 'nuova' && !esistenti.has(v.slug) && !giaCollegate.has(v.slug));
const pronte = daFare.filter((v) => v.capacita.every((c) => DISPONIBILI.has(c)));
const bloccate = daFare.filter((v) => !pronte.includes(v)).map((v) => ({slug: v.slug, frequenza: v.frequenza, manca: v.capacita.filter((c) => !DISPONIBILI.has(c))}));
const varianti = catalogo.filter((v) => v.esito === 'variante' && v.rif && !String(v.rif).startsWith('camera:'));

// conserva i lotti già eseguiti (hanno pipeline-lotto-NN.json), le istruzioni e gli esiti; rigenera solo quelli non ancora lavorati
fs.mkdirSync(path.join(DIR, 'lotti'), {recursive: true});
const eseguiti = fs.readdirSync(path.join(DIR, 'lotti')).filter((f) => /^pipeline-lotto-\d+\.json$/.test(f)).map((f) => Number(f.match(/\d+/)[0]));
for (const f of fs.readdirSync(path.join(DIR, 'lotti'))) {
  const m = f.match(/^lotto-(\d+)\.json$/);
  if (m && !eseguiti.includes(Number(m[1]))) fs.rmSync(path.join(DIR, 'lotti', f));
}
const primoNuovo = Math.max(0, ...eseguiti) + 1;
const voce = (v) => ({id: `motion-${String(prossimo++).padStart(3, '0')}`, slug: v.slug, nome: v.nome, categoria: v.categoria, frequenza: v.frequenza,
  sintesi: v.sintesi, capacita: v.capacita, passi_ae: v.passi_ae.slice(0, 12), valori: v.valori,
  fonti: v.fonti.slice(0, 4).map((f) => ({video: f.video, minuti: f.minuti, verifica: f.verifica}))});
const lotti = [];
for (let i = 0; i < pronte.length; i += N) lotti.push(pronte.slice(i, i + N).map(voce));
lotti.forEach((l, i) => fs.writeFileSync(path.join(DIR, 'lotti', `lotto-${String(primoNuovo + i).padStart(2, '0')}.json`), JSON.stringify(l, null, 1)));
fs.writeFileSync(path.join(DIR, 'lotti', 'bloccate.json'), JSON.stringify(bloccate.sort((a, b) => b.frequenza - a.frequenza), null, 1));
fs.writeFileSync(path.join(DIR, 'lotti', 'varianti.json'), JSON.stringify(varianti.map((v) => ({slug: v.slug, rif: v.rif, frequenza: v.frequenza, sintesi: v.sintesi, valori: v.valori})), null, 1));
const perCap = {};
for (const b of bloccate) for (const c of b.manca) perCap[c] = (perCap[c] || 0) + 1;
console.log(`${pronte.length} voci pronte in ${lotti.length} lotti da ${N}; ${bloccate.length} bloccate`, perCap, `; ${varianti.length} varianti di tecniche in libreria`);
