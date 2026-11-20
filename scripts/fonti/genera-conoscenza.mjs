#!/usr/bin/env node
// Note knowledge/ per le voci «principio» del catalogo di una fonte (0 token).
//   node motion-knowledge/scripts/fonti/genera-conoscenza.mjs fonti/bart-vfx
// Riscrive solo le note con `generated_by: genera-conoscenza`; le note scritte a mano non vengono toccate.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const DIR = path.resolve(VAULT, process.argv[2] || 'fonti/bart-vfx');
const FONTE = path.basename(DIR);
const catalogo = JSON.parse(fs.readFileSync(path.join(DIR, 'catalogo.json'), 'utf8'));
const KD = path.join(VAULT, 'knowledge');
let n = 0;
for (const v of catalogo.filter((x) => x.esito === 'principio')) {
  const dest = path.join(KD, `${v.slug}.md`);
  if (fs.existsSync(dest) && !fs.readFileSync(dest, 'utf8').includes('generated_by: genera-conoscenza')) continue;
  const parole = [...new Set(`${v.nome} ${v.slug.replace(/-/g, ' ')}`.toLowerCase().split(/[^a-zà-ù0-9]+/).filter((w) => w.length > 2))];
  const md = `---
id: knowledge-${v.slug}
slug: ${v.slug}
name: ${JSON.stringify(v.nome)}
category: knowledge
type: knowledge
keywords: ${JSON.stringify(parole)}
fonte: ${FONTE}
frequenza: ${v.frequenza}
generated_by: genera-conoscenza
updated: ${new Date().toISOString().slice(0, 10)}
---
# ${v.nome}

## Ricerca · ${parole.join(' ')} principio regola

> Principio ricavato da ${v.frequenza} video di ${FONTE} (${v.tecniche} passaggi in cui compare). Nota generata da \`scripts/fonti/genera-conoscenza.mjs\` a partire da \`fonti/${FONTE}/catalogo.json\`.

## Regola
${v.sintesi}

## Come si fa in After Effects (dalla fonte)
${v.passi_ae.slice(0, 12).map((p) => `- ${p}`).join('\n') || '- —'}
${Object.keys(v.valori).length ? `\nValori citati: ${Object.entries(v.valori).map(([k, x]) => `${k} = ${x}`).join(' · ')}\n` : ''}
## Fonti
${v.fonti.slice(0, 12).map((f) => `- [${f.titolo}](${f.url}) ${f.minuti ? `(${f.minuti.join('–')})` : ''}`).join('\n')}${v.fonti.length > 12 ? `\n- … altre ${v.fonti.length - 12} in \`fonti/${FONTE}/catalogo.json\`` : ''}

## Collegamenti
- [[${FONTE}]]
- [[easing-curves]]
`;
  fs.writeFileSync(dest, md);
  n++;
}
console.log(`${n} note di principio in knowledge/`);
