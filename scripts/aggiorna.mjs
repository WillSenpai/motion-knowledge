#!/usr/bin/env node
// Un solo comando dopo ogni modifica alla libreria (note, spec, ricette, codice):
//   node motion-knowledge/scripts/aggiorna.mjs            → preset, indice, validazione, test, grafo, prova di recupero
//   node motion-knowledge/scripts/aggiorna.mjs --hf       → in più rigenera i progetti HyperFrames
// Le anteprime (immagini) restano un passo esplicito: scripts/anteprime.mjs <compId>.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PY = process.env.GRAPHIFY_PY || path.join(process.env.APPDATA || path.join(os.homedir(), 'AppData/Roaming'), 'uv/tools/graphifyy/Scripts/python.exe');
const node = process.execPath;
const TSC = path.resolve(VAULT, '../node_modules/.bin', process.platform === 'win32' ? 'tsc.cmd' : 'tsc');
/** @type {{nome: string, cmd: string, args: string[], shell?: boolean}[]} */
const passi = [
  {nome: 'Preset esistenti → note', cmd: node, args: ['scripts/importa-preset.mjs']},
  {nome: 'Indice strutturato', cmd: node, args: ['scripts/build-index.mjs']},
  {nome: 'Validazione spec e ricette', cmd: node, args: ['scripts/valida.mjs']},
  {nome: 'Test', cmd: node, args: ['--test', 'tests/libreria.test.mjs']},
  // tipi strict dell'adapter Remotion (tsconfig.json del vault); typescript è devDependency del workspace
  {nome: 'Controllo TypeScript', cmd: `"${TSC}"`, args: ['-p', 'tsconfig.json'], shell: true},
  ...(process.argv.includes('--hf') ? [{nome: 'Progetti HyperFrames', cmd: node, args: ['scripts/build-hyperframes.mjs']}] : []),
  // aggiornamento incrementale (solo AST, nessun costo); --force perché il grafo può legittimamente rimpicciolire
  {nome: 'Grafo Graphify', cmd: PY, args: ['-m', 'graphify', 'update', '.', '--force']},
  {nome: 'Prova di recupero', cmd: node, args: ['scripts/verifica-recupero.mjs']},
];
const esiti = [];
// la skill si modifica in .claude/skills (sorgente); .agents/skills ne è la copia per Codex e Paperclip
try {
  const ws = path.resolve(VAULT, '..');
  fs.cpSync(path.join(ws, '.claude/skills/motion-knowledge-system'), path.join(ws, '.agents/skills/motion-knowledge-system'), {recursive: true});
  esiti.push(['Copia della skill per Codex', 'ok']);
} catch (e) { esiti.push(['Copia della skill per Codex', `errore: ${e.message}`]); }
for (const {nome, cmd, args, shell = false} of passi) {
  console.log(`\n== ${nome}`);
  const r = spawnSync(cmd, args, {cwd: VAULT, stdio: 'inherit', shell});
  esiti.push([nome, r.status === 0 ? 'ok' : r.error ? `errore: ${r.error.message}` : `uscita ${r.status}`]);
}
console.log('\n== Riepilogo');
for (const [n, e] of esiti) console.log(`  ${e === 'ok' ? '✓' : '✗'} ${n}: ${e}`);
process.exit(esiti.every(([, e]) => e === 'ok') ? 0 : 1);
