#!/usr/bin/env node
// Fase 2: digest testuale compatto di ogni video indicizzato (0 token), unico materiale letto dagli estrattori.
//   node motion-knowledge/scripts/fonti/digest.mjs fonti/bart-vfx
// Per video: titolo, URL, durata, capitoli dalla descrizione, trascrizione in blocchi da ~20 s con minuto,
// testi a schermo dall'OCR (se presente) deduplicati. I digest derivano dalle trascrizioni: restano fuori da git.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const DIR = path.resolve(VAULT, process.argv[2] || 'fonti/bart-vfx');
const CACHE = process.env.EYES_HOME || path.join(os.homedir(), '.cache/eyes');
const OUT = path.join(DIR, 'digest');
fs.mkdirSync(OUT, {recursive: true});
const stato = JSON.parse(fs.readFileSync(path.join(DIR, 'stato.json'), 'utf8'));
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const leggi = (f) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null);

let n = 0, parole = 0;
for (const [yt, s] of Object.entries(stato)) {
  if (s.esito !== 'ok' || !s.eyes_id) continue; // senza eyes_id l'indicizzazione non è davvero riuscita
  const d = path.join(CACHE, s.eyes_id);
  const src = leggi(path.join(d, 'source.json')) || {};
  const tr = leggi(path.join(d, 'transcript.json'));
  const ocr = leggi(path.join(d, 'ocr.json'));
  const righe = [`# ${s.titolo}`, '', `- id: ${yt} · eyes: ${s.eyes_id}`, `- url: https://www.youtube.com/watch?v=${yt}`,
    `- durata: ${mmss(s.durata)} · trascrizione: ${s.trascrizione}`];
  // capitoli: solo le righe della descrizione che iniziano con un minuto (niente link o promozioni)
  const capitoli = (src.description || '').split('\n').map((l) => l.trim()).filter((l) => /^\(?\d{1,2}:\d{2}/.test(l));
  if (capitoli.length) righe.push('', '## Capitoli (descrizione)', ...capitoli.map((c) => `- ${c}`));
  righe.push('', '## Parlato (blocchi da ~20 s)');
  let blocco = null;
  for (const seg of tr?.segments || []) {
    if (!blocco || seg.start - blocco.t >= 20) { if (blocco) righe.push(`[${mmss(blocco.t)}] ${blocco.testo.join(' ')}`); blocco = {t: seg.start, testo: []}; }
    blocco.testo.push(seg.text.trim());
  }
  if (blocco) righe.push(`[${mmss(blocco.t)}] ${blocco.testo.join(' ')}`);
  if (ocr?.spans?.length) {
    // testo a schermo: almeno 2 rilevamenti, almeno 3 caratteri, prima comparsa, senza doppioni
    const visti = new Set(), testi = [];
    for (const sp of ocr.spans) {
      const t = sp.text.trim(), k = t.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (sp.hits < 2 || k.length < 3 || visti.has(k)) continue;
      visti.add(k); testi.push(`[${mmss(sp.start)}] ${t}`);
    }
    if (testi.length) righe.push('', '## Testo a schermo (OCR)', ...testi.slice(0, 120));
  }
  const testo = righe.join('\n') + '\n';
  parole += testo.split(/\s+/).length;
  fs.writeFileSync(path.join(OUT, `${yt}.md`), testo);
  n++;
}
console.log(`${n} digest in ${path.relative(VAULT, OUT)} · ~${parole} parole (~${Math.round(parole * 1.35 / 1000)}k token)`);
