#!/usr/bin/env node
// Pipeline di un lotto già scritto dagli agenti (0 token): collega le fonti, genera i progetti HyperFrames,
// esegue le anteprime di ogni caso nei due motori e riassume gli SSIM, segnalando ciò che richiede uno sguardo.
//   node motion-knowledge/scripts/fonti/pipeline-lotto.mjs fonti/bart-vfx <NN>   (NN = numero del lotto, es. 01)
// Uscita: fonti/<fonte>/lotti/pipeline-lotto-NN.json e riepilogo a video. Da lanciare dalla radice del workspace.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {casoUguale} from '../confronto.mjs';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const WS = path.resolve(VAULT, '..');
const args = process.argv.slice(2).filter((a) => !a.startsWith('--solo'));
const [dirFonte, nn] = args;
const iSolo = process.argv.findIndex((a) => a === '--solo');
const SOLO = iSolo > 0 ? process.argv[iSolo + 1].split(',') : null;
const DIR = path.resolve(VAULT, dirFonte);
const lotto = JSON.parse(fs.readFileSync(path.join(DIR, 'lotti', `lotto-${nn}.json`), 'utf8'));
const esitoAgente = fs.existsSync(path.join(DIR, 'lotti', `esito-lotto-${nn}.json`)) ? JSON.parse(fs.readFileSync(path.join(DIR, 'lotti', `esito-lotto-${nn}.json`), 'utf8')) : [];
const SOGLIA = 0.995;
// senza shell: i percorsi contengono spazi (Program Files, William Casotto) e una shell li spezzava
const run = (cmd, args) => spawnSync(cmd, args, {cwd: WS, encoding: 'utf8', maxBuffer: 1 << 26});
const node = process.execPath;
const q = (s) => s;
const risultati = [];

for (const v of lotto) {
  if (SOLO && !SOLO.includes(v.slug)) continue;
  const dir = path.join(VAULT, 'library/techniques', v.slug);
  const specF = path.join(dir, 'motion-spec.json');
  if (!fs.existsSync(specF)) { risultati.push({slug: v.slug, stato: 'non-scritta', motivo: esitoAgente.find((e) => e.slug === v.slug)?.motivo || 'nessuna spec'}); continue; }
  run(node, [q(path.join(VAULT, 'scripts/fonti/fonte-da-catalogo.mjs')), dirFonte, v.slug]);
  const b = run(node, [q(path.join(VAULT, 'scripts/build-hyperframes.mjs')), v.slug]);
  const tests = fs.existsSync(path.join(dir, 'tests')) ? fs.readdirSync(path.join(dir, 'tests')).filter((f) => f.endsWith('.params.json')).map((f) => f.replace('.params.json', '')) : [];
  const casi = [v.slug, ...tests.map((t) => `${v.slug}--${t}`)];
  fs.rmSync(path.join(dir, 'previews'), {recursive: true, force: true});
  const esiti = [];
  for (const c of casi) {
    let r = run(node, [q(path.join(VAULT, 'scripts/anteprime.mjs')), c]);
    if (r.status !== 0) r = run(node, [q(path.join(VAULT, 'scripts/anteprime.mjs')), c]); // errori transitori sul primo caso: un secondo tentativo
    const nome = c.includes('--') ? c.split('--')[1] : 'default';
    const cf = path.join(dir, 'previews', nome, 'confronto.json');
    if (r.status !== 0 || !fs.existsSync(cf)) { esiti.push({caso: c, errore: (r.stderr || r.stdout || '').split('\n').filter(Boolean).slice(-2).join(' | ').slice(0, 300)}); continue; }
    const j = JSON.parse(fs.readFileSync(cf, 'utf8'));
    const min = Math.min(...j.frames.map((x) => x.ssim));
    // YMIN/YMAX (non YLOW/YHIGH: sono percentili e un testo sotto il 10% dei pixel sembrerebbe uniforme). Fogli vuoti o fermi: SSIM 1 con due motori che non disegnano niente (lotto 1: due spec con lo sfondo sopra il testo)
    const statoQuadro = (f) => { const o = run('ffmpeg', ['-hide_banner', '-i', f, '-vf', 'signalstats,metadata=print', '-f', 'null', '-']); const t = `${o.stdout}${o.stderr}`; return {lo: +(t.match(/YMIN=([0-9.]+)/) || [])[1], hi: +(t.match(/YMAX=([0-9.]+)/) || [])[1], md: t.match(/YAVG=([0-9.]+)/)?.[1]}; };
    const fr = j.frames.map((x) => path.join(dir, 'previews', nome, `remotion-f${String(x.frame).padStart(3, '0')}.png`)).filter((p) => fs.existsSync(p));
    const ultimo = statoQuadro(fr[fr.length - 1]), medie = new Set(fr.map((p) => statoQuadro(p).md));
    const problemi = [];
    if (ultimo.hi - ultimo.lo < 12) problemi.push('ultimo fotogramma uniforme (vuoto?)');
    if (medie.size === 1) problemi.push('nessun cambiamento tra i fotogrammi (fermo?)');
    esiti.push({caso: c, ...(problemi.length ? {sospetto: problemi.join('; ')} : {}), ssimMinimo: +min.toFixed(4), uguale: casoUguale(j), foglio: path.relative(VAULT, path.join(dir, 'previews', nome, 'foglio.jpg')).split(path.sep).join('/')});
  }
  const g = run(node, [q(path.join(VAULT, 'scripts/genera-note.mjs')), v.slug]);
  const guardare = esiti.filter((e) => e.errore || e.sospetto || !e.uguale); // SOGLIA resta per i messaggi; la regola è casoUguale (SSIM o PSNR)
  risultati.push({slug: v.slug, stato: guardare.length ? 'da-guardare' : 'automatico-ok', buildOk: b.status === 0, esiti, guardare: guardare.map((e) => e.caso)});
  console.log(`${v.slug}: ${esiti.map((e) => e.errore ? 'ERRORE' : e.sospetto ? `${e.ssimMinimo}!${e.sospetto}` : e.ssimMinimo).join(' · ')}`);
}
fs.writeFileSync(path.join(DIR, 'lotti', `pipeline-lotto-${nn}.json`), JSON.stringify(risultati, null, 1));
const n = (s) => risultati.filter((r) => r.stato === s).length;
console.log(`\nlotto ${nn}: ${n('automatico-ok')} ok automatico, ${n('da-guardare')} da guardare, ${n('non-scritta')} non scritte`);
