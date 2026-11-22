#!/usr/bin/env node
// Registra i preset esistenti di produzione/preset-motion come tecniche «di riferimento» nel vault.
// Non copia codice: la nota punta ai file del preset. Rieseguibile: riscrive solo le note generate
// (quelle con `generated_by: importa-preset`), non tocca le note scritte a mano.
//   node motion-knowledge/scripts/importa-preset.mjs
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PRESET = path.resolve(VAULT, '../produzione/preset-motion');
const EN = { // parole inglesi per la ricerca, per id di preset
  'smaterializzazione-logo-3d': ['logo', '3d', 'particles', 'dissolve', 'disintegration'],
  'testo-burst-pop': ['burst', 'rays', 'pop', 'emphasis', 'word'],
  'testo-casella-adattiva': ['text box', 'background box', 'label', 'adaptive'],
  'testo-particelle-wipe': ['text', 'particles', 'wipe', 'dissolve'],
  'testo-scorrimento-sfocatura': ['slide', 'transition', 'motion blur', 'push'],
};
const indice = JSON.parse(fs.readFileSync(path.join(PRESET, 'indice.json'), 'utf8'));
const chiavi = Object.fromEntries(indice.preset.map((p) => [p.id, p.parole_chiave || []]));
const rel = (p) => path.relative(path.join(VAULT, 'techniques'), p).split(path.sep).join('/');

// Mantiene gli ID esistenti se univoci; una nuova MotionSpec può occupare un vecchio ID di riferimento.
const perFile = new Map(fs.readdirSync(path.join(VAULT, 'techniques')).filter((f) => f.endsWith('.md'))
  .map((f) => [f, (fs.readFileSync(path.join(VAULT, 'techniques', f), 'utf8').match(/^id: (motion-\d+)/m) || [])[1]]));
const usati = new Set([...perFile.values()].filter(Boolean));
const nuovoId = () => { let k = 101; while (usati.has(`motion-${k}`)) k++; usati.add(`motion-${k}`); return k; };
for (const d of fs.readdirSync(PRESET).sort()) {
  const mf = path.join(PRESET, d, 'preset.json');
  if (!fs.existsSync(mf)) continue;
  const p = JSON.parse(fs.readFileSync(mf, 'utf8'));
  const dest = path.join(VAULT, 'techniques', `${p.id}.md`);
  const esistente = fs.existsSync(dest) ? fs.readFileSync(dest, 'utf8') : null;
  if (esistente && !esistente.includes('generated_by: importa-preset')) continue;
  const precedente = esistente?.match(/^id: motion-(\d+)/m)?.[1];
  const collisione = precedente && [...perFile].some(([file, id]) => file !== `${p.id}.md` && id === `motion-${precedente}`);
  const n = precedente && !collisione ? Number(precedente) : nuovoId();
  perFile.set(`${p.id}.md`, `motion-${n}`);
  if (collisione) console.log(`ID del riferimento ${p.id}: motion-${precedente} → motion-${n} (collisione risolta; slug invariato)`);
  const kw = [...new Set([...(chiavi[p.id] || []), ...(EN[p.id] || [])])];
  const origine = typeof p.origine === 'string' ? p.origine : `${p.origine.video} — ${p.origine.canale} (${p.origine.url}, ${p.origine.tempi_del_video}); studiato con ${p.origine.studiato_con}`;
  const verifiche = (p.verifiche?.eseguite || []).map((v) => `- ${v}`).join('\n') || '- (nessuna registrata nel manifest)';
  const nonFatte = (p.verifiche?.non_eseguite || p.verifiche?.non_verificato || []).map((v) => `- ${v}`).join('\n');
  const anteprime = fs.existsSync(path.join(PRESET, d, 'anteprima')) ? fs.readdirSync(path.join(PRESET, d, 'anteprima')).map((f) => `[${f}](${rel(path.join(PRESET, d, 'anteprima', f))})`).join(' · ') : '';
  const categoria = p.id.startsWith('testo') ? 'kinetic-typography' : 'logo-animation';
  const md = `---
id: motion-${n}
slug: ${p.id}
name: ${p.nome}
category: ${categoria}
difficulty: advanced
version: ${p.versione}
source_type: ${typeof p.origine === 'string' ? 'original' : 'tutorial-reconstruction'}
source_reference: ${JSON.stringify(origine)}
source_license: ${typeof p.origine === 'string' ? 'progetto' : 'tecnica ricostruita da tutorial; nessun materiale del video incluso'}
status_remotion: not_implemented
status_hyperframes: implemented
reference_only: true
requires: []
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ${JSON.stringify(kw)}
tags: [motion-design, after-effects-inspired, preset-esistente]
generated_by: importa-preset
updated: ${p.data || '2026-11-19'}
---
# ${p.nome}

## Ricerca · ${kw.join(' ')}

> Voce di **riferimento**: il preset esiste già in \`produzione/preset-motion/${d}/\` (HyperFrames) con modulo, esempio e anteprime.
> Non ha ancora una MotionSpec né un'implementazione Remotion. Per usarlo: leggere il README del preset.

## 1. Identità della tecnica
Preset \`${p.id}\` (${p.motore}).
## 2. Obiettivo visivo
${p.descrizione}
## 5. Riferimenti e provenienza
${origine}
## 8. Scomposizione temporale
${typeof p.tempi === 'string' ? p.tempi : Object.entries(p.tempi || {}).map(([k, v]) => `- ${k}: ${v}`).join('\n')}
## 12. Parametri modificabili
${(p.parametri || []).length} variabili HyperFrames, elencate in [preset.json](${rel(mf)}).
## 14. Implementazione Remotion
Non implementata.
## 15. Implementazione HyperFrames
- Modulo: [${p.file.modulo}](${rel(path.join(PRESET, d, p.file.modulo))})
- Esempio: [index.html](${rel(path.join(PRESET, d, p.file.esempio))})
- Documentazione: [README.md](${rel(path.join(PRESET, d, 'README.md'))})
## 18. Test e validazione
Verifiche registrate nel manifest del preset (non ripetute qui):
${verifiche}${nonFatte ? `\n\nNon eseguite secondo il manifest:\n${nonFatte}` : ''}

Anteprime: ${anteprime}
## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| ${p.versione} | ${p.data || '—'} | Registrata nel vault come voce di riferimento (2026-11-19) |
`;
  fs.writeFileSync(dest, md);
  console.log('nota', path.relative(VAULT, dest), `motion-${n}`);
}
