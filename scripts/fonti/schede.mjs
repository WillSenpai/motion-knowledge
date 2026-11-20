#!/usr/bin/env node
// Fase 3: schema e validazione delle schede-tecnica estratte dai digest (una scheda JSON per video).
//   node motion-knowledge/scripts/fonti/schede.mjs fonti/bart-vfx            → valida tutte le schede, elenca i video mancanti
//   node motion-knowledge/scripts/fonti/schede.mjs fonti/bart-vfx --lotti 10  → stampa i lotti di id ancora senza scheda
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const CATEGORIE = ['testo', 'ui', '3d', 'camera', 'transizione', 'hook', 'effetto', 'forma', 'grafico', 'flusso-di-lavoro', 'principio'];

/** Formato di una scheda: fonti/<fonte>/schede/<id-video>.json */
export const ESEMPIO = {
  video: 'dRN7OxPXjVE',
  titolo: 'That Text Animation Will Get You Views',
  tecniche: [{
    nome: 'Wiggly letters',
    categoria: 'testo',
    principio: 'Ogni lettera oscilla in posizione Y e rotazione con un rumore indipendente; in modalità add le lettere saltellano.',
    passi_ae: ['Text > Animate > Position', 'Add > Property > Rotation', 'Add > Selector > Wiggly', 'Wiggles/Second 2', 'Mode: Add per lettere saltellanti', 'Based On: Words per muovere parole intere'],
    valori: {wiggles_per_second: 2},
    minuti: ['0:00', '1:30'],
    osservato_o_stimato: 'detto nel parlato',
    serve_verifica_visiva: false,
  }],
  note: 'Video brevissimo, una sola tecnica.',
};

export function validaScheda(s, id) {
  const e = [];
  if (s.video !== id) e.push(`video "${s.video}" ≠ nome del file ${id}`);
  if (!Array.isArray(s.tecniche)) return [...e, 'tecniche deve essere un array (anche vuoto)'];
  s.tecniche.forEach((t, i) => {
    for (const k of ['nome', 'categoria', 'principio', 'passi_ae', 'minuti']) if (!(k in t)) e.push(`tecniche[${i}]: manca ${k}`);
    if (t.categoria && !CATEGORIE.includes(t.categoria)) e.push(`tecniche[${i}]: categoria "${t.categoria}" non è tra ${CATEGORIE.join(', ')}`);
    if (t.minuti && !(Array.isArray(t.minuti) && t.minuti.length === 2 && t.minuti.every((m) => /^\d{1,2}:\d{2}$/.test(m)))) e.push(`tecniche[${i}]: minuti ["m:ss","m:ss"]`);
    if (t.passi_ae && !Array.isArray(t.passi_ae)) e.push(`tecniche[${i}]: passi_ae deve essere un array`);
  });
  return e;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const DIR = path.resolve(VAULT, process.argv[2] || 'fonti/bart-vfx');
  const digest = fs.readdirSync(path.join(DIR, 'digest')).map((f) => f.replace(/\.md$/, ''));
  const SD = path.join(DIR, 'schede');
  fs.mkdirSync(SD, {recursive: true});
  const mancanti = digest.filter((id) => !fs.existsSync(path.join(SD, `${id}.json`)));
  const iL = process.argv.indexOf('--lotti');
  if (iL > 0) {
    const n = Number(process.argv[iL + 1]);
    for (let i = 0; i < mancanti.length; i += n) console.log(mancanti.slice(i, i + n).join(' '));
    process.exit(0);
  }
  // --correggi: normalizza i minuti scritti come elenco di istanti (["0:30","1:00",…] o ["2:13"]) in [primo, ultimo]
  const correggi = process.argv.includes('--correggi');
  const sec = (m) => m.split(':').reduce((a, x) => a * 60 + Number(x), 0);
  let errori = 0, tecniche = 0;
  for (const f of fs.readdirSync(SD).filter((x) => x.endsWith('.json'))) {
    const id = f.replace(/\.json$/, '');
    let e;
    try {
      const s = JSON.parse(fs.readFileSync(path.join(SD, f), 'utf8'));
      if (correggi) {
        let mod = false;
        const ALIAS = {efecto: 'effetto', effect: 'effetto', effects: 'effetto', text: 'testo', transition: 'transizione', shape: 'forma', graph: 'grafico', chart: 'grafico', workflow: 'flusso-di-lavoro', principle: 'principio'};
        for (const t of s.tecniche || []) {
          if (ALIAS[t.categoria]) { t.categoria = ALIAS[t.categoria]; mod = true; }
          const m = (Array.isArray(t.minuti) ? t.minuti : [t.minuti]).filter((x) => typeof x === 'string' && /^\d{1,2}:\d{2}$/.test(x));
          if (m.length && !(t.minuti.length === 2 && m.length === 2)) { m.sort((a, b) => sec(a) - sec(b)); t.minuti = [m[0], m[m.length - 1]]; mod = true; }
        }
        if (mod) fs.writeFileSync(path.join(SD, f), JSON.stringify(s, null, 1));
      }
      e = validaScheda(s, id); tecniche += s.tecniche?.length || 0; }
    catch (x) { e = [`JSON non valido: ${x.message}`]; }
    if (e.length) { errori++; console.log(`✗ ${f}\n   ${e.join('\n   ')}`); }
  }
  console.log(`schede: ${digest.length - mancanti.length}/${digest.length}, con errori: ${errori}, tecniche: ${tecniche}, senza scheda: ${mancanti.length}`);
  process.exit(errori ? 1 : 0);
}
