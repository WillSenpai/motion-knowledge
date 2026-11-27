#!/usr/bin/env node
// Genera la nota Obsidian di ogni tecnica a partire da motion-spec.json + fonte.json (0 token).
//   node motion-knowledge/scripts/genera-note.mjs            → tutte le tecniche con fonte.json
//   node motion-knowledge/scripts/genera-note.mjs <slug>     → una sola
// Riscrive solo le note con `generated_by: genera-note` (o assenti): le note scritte a mano non vengono toccate.
// fonte.json (accanto alla spec): {tipo, riferimento, licenza, video:[{id,titolo,url,minuti}], principio, passi_ae:[],
//   keywords:[], requires:[], related:[], composable_with:[], alternative_to:[], derived_from:[], difficolta, stato?:{remotion, hyperframes}}
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {fotogrammaUguale} from './confronto.mjs';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIB = path.join(VAULT, 'library/techniques');
const solo = process.argv[2];
const yaml = (v) => (Array.isArray(v) ? (v.length ? '\n' + v.map((x) => `  - ${x}`).join('\n') : ' []') : ` ${typeof v === 'string' && /[:#"']/.test(v) ? JSON.stringify(v) : v ?? ''}`);
const val = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? (v.param ? `\`${v.param}\`${v.map ? ' (per opzione)' : ''}` : JSON.stringify(v)) : Array.isArray(v) ? `[${v.map(val).join(', ')}]` : `\`${v}\``);

let n = 0;
for (const slug of fs.readdirSync(LIB)) {
  if (solo && solo !== slug) continue;
  const fFonte = path.join(LIB, slug, 'fonte.json'), fSpec = path.join(LIB, slug, 'motion-spec.json');
  if (!fs.existsSync(fFonte) || !fs.existsSync(fSpec)) continue;
  const dest = path.join(VAULT, 'techniques', `${slug}.md`);
  if (fs.existsSync(dest) && !fs.readFileSync(dest, 'utf8').includes('generated_by: genera-note')) { console.log(`salto ${slug}: nota scritta a mano`); continue; }
  const spec = JSON.parse(fs.readFileSync(fSpec, 'utf8')), F = JSON.parse(fs.readFileSync(fFonte, 'utf8'));
  const P = spec.parameters;
  // anteprime e confronto
  const prev = path.join(LIB, slug, 'previews');
  const casi = fs.existsSync(prev) ? fs.readdirSync(prev).filter((c) => fs.existsSync(path.join(prev, c, 'confronto.json'))) : [];
  const fotogrammi = casi.flatMap((c) => JSON.parse(fs.readFileSync(path.join(prev, c, 'confronto.json'), 'utf8')).frames);
  const ssimMin = fotogrammi.length ? Math.min(...fotogrammi.map((x) => x.ssim)) : null;
  const uguali = fotogrammi.every((x) => fotogrammaUguale(x)), nonUguali = fotogrammi.filter((x) => !fotogrammaUguale(x)).length;
  const tests = fs.existsSync(path.join(LIB, slug, 'tests')) ? fs.readdirSync(path.join(LIB, slug, 'tests')).filter((f) => f.endsWith('.params.json')) : [];
  // Regola (qa.md): ogni fotogramma uguale nei due motori (SSIM ≥ 0,995 o PSNR ≥ 45 dB, scripts/confronto.mjs) →
  // implemented; con i fogli guardati (F.guardato) → validated; altrimenti prototyped.
  const base = !casi.length ? 'prototyped' : uguali ? (F.guardato ? 'validated' : 'implemented') : 'prototyped';
  // engine three (WebGL, dal 27/11/2026 solo HyperFrames): niente Remotion; il confronto è di determinismo (due passate)
  const tre = spec.engine === 'three';
  const stato = F.stato || {remotion: tre ? 'not_implemented' : base, hyperframes: base};
  const rel = (k) => F[k] || [];
  const durata = spec.duration?.param ? P[spec.duration.param].default : spec.duration;
  const kw = [...new Set([...(F.keywords || []), ...slug.split('-')])];
  const campionatore = spec.posterizeFps !== undefined || spec.tracks.some((t) => t.property === 'wiggle');
  const md = `---
id: ${spec.id}
slug: ${slug}
name: ${spec.name}
category: ${spec.category}
difficulty: ${F.difficolta || 'intermediate'}
version: ${spec.version}
source_type:${yaml(F.tipo || 'original')}
source_reference:${yaml(F.riferimento || '')}
source_license:${yaml(F.licenza || 'tecnica ricostruita; nessun materiale della fonte incluso')}
status_remotion: ${stato.remotion}
status_hyperframes: ${stato.hyperframes}
requires:${yaml(spec.requires || rel('requires'))}
related:${yaml(rel('related'))}
composable_with:${yaml(rel('composable_with'))}
alternative_to:${yaml(rel('alternative_to'))}
derived_from:${yaml(rel('derived_from'))}
replaced_by: []
keywords: ${JSON.stringify(kw)}
tags: [motion-design, after-effects-inspired, ${spec.category}]
generated_by: genera-note
updated: ${new Date().toISOString().slice(0, 10)}
---
# ${spec.name}

## Ricerca · ${kw.join(' ')}

> Nota generata da \`scripts/genera-note.mjs\` (spec + fonte.json). Per scriverla a mano, togli \`generated_by\` dal frontmatter.

## 1. Identità della tecnica
\`${spec.id}\`, categoria ${spec.category}. ${spec.description}

## 2. Obiettivo visivo
${F.principio || spec.description}

## 3. Contesto di utilizzo
${F.contesto || 'Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).'}

## 4. Risultato atteso
- Inizio: ${spec.states?.initial || '—'}
- Fine: ${spec.states?.final || '—'}

## 5. Riferimenti e provenienza
${(F.video || []).map((v) => `- ${v.titolo} — ${v.url}${v.minuti ? ` (${v.minuti.join('–')})` : ''}`).join('\n') || F.riferimento || 'Originale.'}
${F.passi_ae?.length ? `\nIn After Effects (dalla fonte):\n${F.passi_ae.map((p) => `- ${p}`).join('\n')}` : ''}

## 6. Elementi grafici coinvolti
${tre ? `Scena Three.js ([${spec.scene}](../library/techniques/${slug}/${spec.scene})) costruita con il kit 3D: geometrie, materiali, luci e camera sono descritti nel modulo.` : spec.elements.map((e) => `- \`${e.id}\` (${e.type}${e.parent ? `, dentro \`${e.parent}\`` : ''})`).join('\n')}

## 7. Principio di animazione
${F.principio || spec.description}

## 8. Scomposizione temporale
Default: ${durata} fotogrammi a ${spec.canvas.fps} fps (0-${durata - 1})${spec.posterizeFps !== undefined ? '; movimento a scatti con `posterizeFps`' : ''}.

## 9. Keyframe e trasformazioni
${tre ? 'Funzione del tempo `aggiorna(t)` nel modulo della scena (curve GSAP via `kit.fase`/`kit.chiavi`).' : spec.tracks.map((t) => `- \`${t.element}.${t.property}\`${t.stagger ? ' (stagger)' : ''}: ${t.keyframes.map((k) => `t=${val(k.t)} → ${val(k.value)}${k.easing ? ` (${val(k.easing)})` : ''}`).join('; ')}`).join('\n')}

## 10. Curve di easing
${Object.entries(P).filter(([, p]) => p.type === 'easing').map(([id, p]) => `- \`${id}\`: ${p.default}${p.suggested ? ` (alternative: ${p.suggested.filter((x) => x !== p.default).join(', ')})` : ''}`).join('\n') || '- Fissi nella spec (sezione 9).'} Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria${campionatore ? '; in HyperFrames usa il campionatore (hf-seek)' : ''}.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
${Object.entries(P).map(([id, p]) => `| \`${id}\` | ${p.type} | ${JSON.stringify(p.default)} | ${p.label || ''} |`).join('\n')}

## 13. Limitazioni tecniche
${(spec.constraints || []).map((c) => `- ${c}`).join('\n') || '- Nessuna nota.'}

## 14. Implementazione Remotion
${tre ? 'Non prevista: le tecniche 3D WebGL esistono solo in HyperFrames (scelta di William, 27/11/2026).' : `[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni \`${slug}\`${tests.map((t) => `, \`${slug}--${t.replace('.params.json', '')}\``).join('')}.`}

## 15. Implementazione HyperFrames
${tre ? '[kit3d.mjs](../runtimes/hyperframes/three/kit3d.mjs) (Three.js r187, protocollo hf-seek)' : '[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs)'}${campionatore ? ' (campionatore)' : ''}, progetto in \`library/techniques/${slug}/hyperframes/\`. Specifica: [motion-spec.json](../library/techniques/${slug}/motion-spec.json).

## 16. Relazioni
${[['REQUIRES', spec.requires || rel('requires')], ['RELATED_TO', rel('related')], ['COMPOSABLE_WITH', rel('composable_with')], ['ALTERNATIVE_TO', rel('alternative_to')], ['DERIVED_FROM', rel('derived_from')]]
    .filter(([, l]) => l.length).map(([t, l]) => `### ${t}\n${l.map((x) => `- [[${x}]]`).join('\n')}`).join('\n')}
### IMPLEMENTED_IN
- ${tre ? 'HyperFrames' : 'Remotion, HyperFrames'}
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
${casi.map((c) => `- [confronto ${c}](../library/techniques/${slug}/previews/${c}/confronto.json)`).join('\n')}

## 17. Esempi di composizione
${F.composizione || 'Nessuna ricetta ancora.'}

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, ${tests.length} casi di prova | vedi \`aggiorna.mjs\` |
| Fotogrammi | ${casi.length} casi × 5 fotogrammi ${tre ? 'disegnati due volte in ordine diverso (determinismo)' : 'per motore'} | ${ssimMin === null ? 'non eseguito' : `SSIM minimo ${ssimMin.toFixed(4)}${nonUguali ? ` · ${nonUguali} fotogrammi diversi` : ' · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB)'}`} |
| Estetica | fogli guardati | ${F.guardato ? `sì (${F.guardato})` : 'no (solo controlli automatici)'} |
| Video | render | non eseguito (serve approvazione) |

Anteprime: ${casi.map((c) => `[${c}](../library/techniques/${slug}/previews/${c}/foglio.jpg)`).join(' · ') || '—'}

## 19. Problemi noti
${(F.problemi || []).map((p) => `- ${p}`).join('\n') || '- Nessuno rilevato.'}

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| ${spec.version} | ${new Date().toISOString().slice(0, 10)} | ${F.cronologia || 'Prima versione'} |
`;
  fs.writeFileSync(dest, md);
  n++;
}
console.log(`${n} note generate`);
