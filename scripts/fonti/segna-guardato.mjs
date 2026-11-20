#!/usr/bin/env node
// Registra in fonte.json che i fogli di una o più tecniche sono stati guardati (con cosa si è visto) e rigenera le note.
//   node motion-knowledge/scripts/fonti/segna-guardato.mjs slug1,slug2 "cosa si è visto"
// Regola degli stati (references/qa.md): un'implementazione con SSIM ≥ 0,995 e fogli guardati diventa `validated`.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const [lista, testo] = process.argv.slice(2);
if (!lista || !testo) { console.error('uso: segna-guardato.mjs slug1,slug2 "cosa si è visto"'); process.exit(2); }
for (const slug of lista.split(',')) {
  const f = path.join(VAULT, 'library/techniques', slug, 'fonte.json');
  if (!fs.existsSync(f)) { console.log(`salto ${slug}: manca fonte.json`); continue; }
  const d = JSON.parse(fs.readFileSync(f, 'utf8'));
  d.guardato = testo;
  fs.writeFileSync(f, JSON.stringify(d, null, 1));
  spawnSync(process.execPath, [path.join(VAULT, 'scripts/genera-note.mjs'), slug], {encoding: 'utf8'});
  console.log(`guardato: ${slug}`);
}
