#!/usr/bin/env node
// Anteprime e confronto tra motori, SOLO immagini fisse (nessun render video: vedi AGENTS.md).
//   node motion-knowledge/scripts/anteprime.mjs <compId> [--frames 0,4,8,15,30]
// compId: <slug> | <slug>--<variante> | recipe--<slug>   (stessi id delle composizioni Remotion)
// Prerequisito: node motion-knowledge/scripts/build-hyperframes.mjs (genera i progetti HyperFrames).
// Uscita: previews/<compId>/ con remotion-fNNN.png, hyperframes-fNNN.png, foglio.jpg, confronto.json (SSIM per fotogramma).
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {risolviSpec} from '../runtimes/shared/motionspec.mjs';
import {caricaTutto} from './valida.mjs';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WS = path.resolve(VAULT, '..');
const id = process.argv[2];
if (!id) { console.error('uso: anteprime.mjs <compId> [--frames a,b,c]'); process.exit(2); }
const iF = process.argv.indexOf('--frames');

const {specs, ricette} = caricaTutto();
let fps, durata, dirHf, dirOut;
if (id.startsWith('recipe--')) {
  const r = [...ricette.values()].find((x) => x.ricetta.slug === id.slice(8))?.ricetta;
  if (!r) throw new Error(`ricetta ${id} inesistente`);
  fps = r.canvas.fps; durata = r.durationInFrames - 1;
  dirHf = path.join(VAULT, 'build/hyperframes', id);
  dirOut = path.join(VAULT, 'recipes/previews', r.slug);
} else {
  const [slug, variante] = id.split('--');
  const {spec, file} = specs.get(slug) || {};
  if (!spec) throw new Error(`tecnica ${slug} inesistente`);
  const params = variante ? JSON.parse(fs.readFileSync(path.join(path.dirname(file), 'tests', `${variante}.params.json`), 'utf8')) : {};
  const R = risolviSpec(spec, params);
  fps = R.fps; durata = R.durata - 1; // indice dell'ultimo fotogramma
  dirHf = variante ? path.join(VAULT, 'build/hyperframes', id) : path.join(path.dirname(file), 'hyperframes');
  dirOut = path.join(path.dirname(file), 'previews', variante || 'default');
}
const frames = iF > 0 ? process.argv[iF + 1].split(',').map(Number)
  : [...new Set([0, Math.round(durata * 0.15), Math.round(durata * 0.3), Math.round(durata * 0.5), durata])];
fs.mkdirSync(dirOut, {recursive: true});
const pad = (f) => String(f).padStart(3, '0');
const sh = (cmd, args) => execFileSync(cmd, args, {cwd: WS, stdio: ['ignore', 'pipe', 'pipe'], shell: process.platform === 'win32', maxBuffer: 1 << 26}).toString();
const q = (s) => (process.platform === 'win32' ? `"${s}"` : s);

// Remotion: un still per fotogramma (bundle in cache dopo il primo)
for (const f of frames) {
  sh('npx', ['remotion', 'still', 'motion-knowledge/runtimes/remotion/index.tsx', id, q(path.join(dirOut, `remotion-f${pad(f)}.png`)), `--frame=${f}`, '--log=error']);
}
// HyperFrames: snapshot agli istanti esatti f/fps
const tmp = path.join(dirOut, '.hf');
fs.rmSync(tmp, {recursive: true, force: true});
const tempi = frames.map((f) => +(f / fps).toFixed(6));
sh('npx', ['hyperframes', 'snapshot', q(dirHf), `--at=${tempi.join(',')}`, '--no-end', '--keep', '--browser-gpu', `--output=${q(tmp)}`]);
const prodotti = fs.readdirSync(tmp).filter((x) => /^at-.*\.png$/.test(x));
for (const [i, f] of frames.entries()) {
  const nome = `at-${String(tempi[i]).replace(/\.?0+$/, '') || '0'}s.png`;
  const trovato = prodotti.find((p) => p === nome) || prodotti.find((p) => Math.abs(parseFloat(p.slice(3)) - tempi[i]) < 1e-3);
  if (!trovato) throw new Error(`snapshot mancante per t=${tempi[i]} (trovati: ${prodotti.join(', ')})`);
  fs.copyFileSync(path.join(tmp, trovato), path.join(dirOut, `hyperframes-f${pad(f)}.png`));
}
fs.rmSync(tmp, {recursive: true, force: true});

// Confronto: SSIM per fotogramma (1 = identici) e foglio a due righe (sopra Remotion, sotto HyperFrames)
const confronto = {compId: id, fps, frames: [], creato: new Date().toISOString()};
{
  // ffmpeg scrive SSIM su stderr
  for (const f of frames) {
    const a = path.join(dirOut, `remotion-f${pad(f)}.png`), b = path.join(dirOut, `hyperframes-f${pad(f)}.png`);
    const s = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', a, '-i', b, '-lavfi', 'ssim', '-f', 'null', '-'], {encoding: 'utf8'});
    const m = s.stderr.match(/All:([\d.]+)/);
    confronto.frames.push({frame: f, secondi: +(f / fps).toFixed(4), ssim: m ? +m[1] : null});
  }
  const ingressi = frames.flatMap((f) => ['-i', path.join(dirOut, `remotion-f${pad(f)}.png`)])
    .concat(frames.flatMap((f) => ['-i', path.join(dirOut, `hyperframes-f${pad(f)}.png`)]));
  const n = frames.length;
  const scala = [...Array(2 * n).keys()].map((i) => `[${i}:v]scale=216:384[s${i}]`).join(';');
  const filtro = `${scala};${[...Array(2 * n).keys()].map((i) => `[s${i}]`).join('')}xstack=inputs=${2 * n}:layout=${[...Array(2 * n).keys()].map((i) => `${(i % n) * 216}_${Math.floor(i / n) * 384}`).join('|')}[o]`;
  spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...ingressi, '-filter_complex', filtro, '-map', '[o]', '-frames:v', '1', '-update', '1', path.join(dirOut, 'foglio.jpg')], {encoding: 'utf8'});
  const min = Math.min(...confronto.frames.map((x) => x.ssim ?? 0));
  confronto.ssimMinimo = min;
  fs.writeFileSync(path.join(dirOut, 'confronto.json'), JSON.stringify(confronto, null, 2));
  console.log(`${id}: ${n} fotogrammi per motore → ${path.relative(WS, dirOut)}`);
  for (const x of confronto.frames) console.log(`  f${pad(x.frame)} (${x.secondi}s)  SSIM ${x.ssim}`);
}
