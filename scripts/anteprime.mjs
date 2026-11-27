#!/usr/bin/env node
// Anteprime e controllo di determinismo, SOLO immagini fisse (nessun render video: vedi AGENTS.md).
// Dal 27/11/2026 il motore è solo HyperFrames (William): i fotogrammi si disegnano due volte, la seconda in ordine inverso,
// e il confronto misura che le due passate coincidano (ogni fotogramma deve dipendere solo dal tempo). MK_REMOTION=1 riattiva
// il vecchio confronto con Remotion per le tecniche esistenti.
//   node motion-knowledge/scripts/anteprime.mjs <compId> [--frames 0,4,8,15,30]
// compId: <slug> | <slug>--<variante> | recipe--<slug>   (stessi id delle composizioni Remotion)
// Prerequisito: node motion-knowledge/scripts/build-hyperframes.mjs (genera i progetti HyperFrames).
// Uscita: previews/<compId>/ con hyperframes-fNNN.png, bis-fNNN.png (seconda passata), foglio.jpg, confronto.json.
import {fotogrammaUguale} from './confronto.mjs';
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
let R = null; // spec risolta (nulla per le ricette: i fotogrammi restano quelli a frazioni fisse)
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
  R = risolviSpec(spec, params);
  fps = R.fps; durata = R.durata - 1; // indice dell'ultimo fotogramma
  dirHf = variante ? path.join(VAULT, 'build/hyperframes', id) : path.join(path.dirname(file), 'hyperframes');
  dirOut = path.join(path.dirname(file), 'previews', variante || 'default');
}
const frames = iF > 0 ? process.argv[iF + 1].split(',').map(Number) : fotogrammiDefault();
// Cinque fotogrammi a frazioni fisse, più (fino a 3) i fotogrammi interni dei keyframe delle tracce: un effetto di un solo
// fotogramma (flash, taglio) cade sul keyframe e altrimenti non comparirebbe in nessuna anteprima (flash-invert-colori).
function fotogrammiDefault() {
  const base = [0, Math.round(durata * 0.15), Math.round(durata * 0.3), Math.round(durata * 0.5), durata];
  const interni = [...new Set((R?.tracce || []).flatMap((t) => t.keyframes.map((k) => k.frame)))].filter((x) => x > 0 && x < durata).sort((a, b) => a - b);
  const lontani = interni.filter((x) => !base.includes(x));
  // i più lontani dai fotogrammi già scelti, mantenendo l'ordine temporale
  const scelti = lontani.map((x) => ({x, d: Math.min(...base.map((b) => Math.abs(b - x)))})).sort((a, b) => b.d - a.d).slice(0, 3).map((o) => o.x);
  return [...new Set([...base, ...scelti])].sort((a, b) => a - b);
}
fs.mkdirSync(dirOut, {recursive: true});
const pad = (f) => String(f).padStart(3, '0');
const sh = (cmd, args) => execFileSync(cmd, args, {cwd: WS, stdio: ['ignore', 'pipe', 'pipe'], shell: process.platform === 'win32', maxBuffer: 1 << 26}).toString();
const q = (s) => (process.platform === 'win32' ? `"${s}"` : s);

const REMOTION = process.env.MK_REMOTION === '1';
// Remotion (solo con MK_REMOTION=1): un still per fotogramma (bundle in cache dopo il primo)
if (REMOTION) for (const f of frames) {
  // MK_REMOTION_ENTRY: una cartella creata da `npx remotion bundle` (evita la cache dei bundle, che può servire
  // composizioni vecchie quando la libreria è in un worktree o in un'altra copia)
  sh('npx', ['remotion', 'still', process.env.MK_REMOTION_ENTRY ? q(process.env.MK_REMOTION_ENTRY) : 'motion-knowledge/runtimes/remotion/index.tsx', id, q(path.join(dirOut, `remotion-f${pad(f)}.png`)), `--frame=${f}`, '--log=error']);
}
// HyperFrames: snapshot agli istanti esatti f/fps; senza Remotion una seconda passata in ordine inverso (determinismo)
const tempi = frames.map((f) => +(f / fps).toFixed(6));
function passata(ordine, prefisso) {
  const tmp = path.join(dirOut, '.hf');
  fs.rmSync(tmp, {recursive: true, force: true});
  const t = ordine.map((i) => tempi[i]);
  sh('npx', ['hyperframes', 'snapshot', q(dirHf), `--at=${t.join(',')}`, '--no-end', '--keep', '--browser-gpu', `--output=${q(tmp)}`]);
  const prodotti = fs.readdirSync(tmp).filter((x) => /^at-.*\.png$/.test(x));
  for (const [i, f] of frames.entries()) {
    const nome = `at-${String(tempi[i]).replace(/\.?0+$/, '') || '0'}s.png`;
    const trovato = prodotti.find((p) => p === nome) || prodotti.find((p) => Math.abs(parseFloat(p.slice(3)) - tempi[i]) < 1e-3);
    if (!trovato) throw new Error(`snapshot mancante per t=${tempi[i]} (trovati: ${prodotti.join(', ')})`);
    fs.copyFileSync(path.join(tmp, trovato), path.join(dirOut, `${prefisso}-f${pad(f)}.png`));
  }
  fs.rmSync(tmp, {recursive: true, force: true});
}
const indici = frames.map((_, i) => i);
passata(indici, 'hyperframes');
if (!REMOTION) passata([...indici].reverse(), 'bis');
const A = REMOTION ? 'remotion' : 'hyperframes', Bp = REMOTION ? 'hyperframes' : 'bis';

// Confronto: SSIM per fotogramma (1 = identici) e foglio a due righe (sopra Remotion, sotto HyperFrames)
const confronto = {compId: id, fps, frames: [], creato: new Date().toISOString(), confronto: REMOTION ? 'remotion-hyperframes' : 'determinismo-hyperframes'};
{
  // ffmpeg scrive SSIM su stderr
  for (const f of frames) {
    const a = path.join(dirOut, `${A}-f${pad(f)}.png`), b = path.join(dirOut, `${Bp}-f${pad(f)}.png`);
    // SSIM (struttura) e PSNR (errore medio): su fotogrammi quasi uniformi (un fondo nero, un colore pieno) lo SSIM
    // oscilla per differenze di un livello di colore; il PSNR no. Vedi `fotogrammaUguale` (references/qa.md).
    const s = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', a, '-i', b, '-lavfi', '[0:v]split[a1][a2];[1:v]split[b1][b2];[a1][b1]ssim;[a2][b2]psnr', '-f', 'null', '-'], {encoding: 'utf8'});
    const m = s.stderr.match(/All:([\d.]+)/), p = s.stderr.match(/average:(inf|[\d.]+)/);
    const x = {frame: f, secondi: +(f / fps).toFixed(4), ssim: m ? +m[1] : null, psnr: p ? (p[1] === 'inf' ? 99 : +(+p[1]).toFixed(2)) : null};
    x.uguale = fotogrammaUguale(x);
    confronto.frames.push(x);
  }
  const righe = REMOTION ? ['remotion', 'hyperframes'] : ['hyperframes'];
  const ingressi = righe.flatMap((r) => frames.flatMap((f) => ['-i', path.join(dirOut, `${r}-f${pad(f)}.png`)]));
  const n = frames.length, m = righe.length * n;
  const scala = [...Array(m).keys()].map((i) => `[${i}:v]scale=216:384[s${i}]`).join(';');
  const filtro = `${scala};${[...Array(m).keys()].map((i) => `[s${i}]`).join('')}xstack=inputs=${m}:layout=${[...Array(m).keys()].map((i) => `${(i % n) * 216}_${Math.floor(i / n) * 384}`).join('|')}[o]`;
  spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...ingressi, '-filter_complex', filtro, '-map', '[o]', '-frames:v', '1', '-update', '1', path.join(dirOut, 'foglio.jpg')], {encoding: 'utf8'});
  const min = Math.min(...confronto.frames.map((x) => x.ssim ?? 0));
  confronto.ssimMinimo = min;
  confronto.psnrMinimo = Math.min(...confronto.frames.map((x) => x.psnr ?? 0));
  confronto.uguale = confronto.frames.every((x) => x.uguale);
  fs.writeFileSync(path.join(dirOut, 'confronto.json'), JSON.stringify(confronto, null, 2));
  console.log(`${id}: ${n} fotogrammi per motore → ${path.relative(WS, dirOut)}`);
  for (const x of confronto.frames) console.log(`  f${pad(x.frame)} (${x.secondi}s)  SSIM ${x.ssim}  PSNR ${x.psnr} dB${x.uguale ? '' : '  ✗'}`);
}
