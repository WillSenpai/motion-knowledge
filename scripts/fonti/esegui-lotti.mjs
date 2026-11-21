#!/usr/bin/env node
// Esecutore in background dei lotti di implementazione: per ogni lotto lancia un agente `claude -p` (Sonnet),
// poi la pipeline automatica, e scrive un riassunto di poche righe. Riprende da dove si è fermato
// (salta i lotti con esito-lotto-NN.json e pipeline-lotto-NN.json).
//   node motion-knowledge/scripts/fonti/esegui-lotti.mjs fonti/bart-vfx 09-11 [--paralleli 3] [--modello sonnet]
// Da lanciare dalla radice del workspace. Riassunto in fonti/<fonte>/lotti/riassunto-esecuzione.md.
import fs from 'node:fs';
import path from 'node:path';
import {spawn, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const WS = path.resolve(VAULT, '..');
const a = process.argv.slice(2);
const opt = (n, d) => { const i = a.indexOf(n); return i >= 0 ? a[i + 1] : d; };
const [dirFonte, intervallo] = a;
const PAR = +opt('--paralleli', 3), MODELLO = opt('--modello', 'sonnet');
const [da, al] = (intervallo || '').split('-').map(Number);
if (!dirFonte || !da) { console.error('uso: esegui-lotti.mjs fonti/bart-vfx 09-11 [--paralleli 3] [--modello sonnet]'); process.exit(2); }
const LOTTI = path.join(VAULT, dirFonte, 'lotti');
// Permessi minimi per gli agenti: leggere, scrivere solo spec e esiti, eseguire solo validatore e test (niente `node` arbitrario).
const PERMESSI = ['Read', 'Glob', 'Grep', 'Write(motion-knowledge/library/techniques/**)', 'Edit(motion-knowledge/library/techniques/**)', 'Write(motion-knowledge/fonti/bart-vfx/lotti/esito-lotto-*.json)', 'Bash(node motion-knowledge/scripts/valida.mjs)', 'Bash(node --test motion-knowledge/tests/libreria.test.mjs)'];
const nn = (n) => String(n).padStart(2, '0');
const riassunto = path.join(LOTTI, 'riassunto-esecuzione.md');
const log = (s) => { fs.appendFileSync(riassunto, s + '\n'); console.log(s); };

function agente(n) {
  return new Promise((res) => {
    const esito = path.join(LOTTI, `esito-lotto-${nn(n)}.json`);
    if (fs.existsSync(esito)) return res('esito già presente');
    const prompt = `Sei l'agente del lotto ${nn(n)}. Leggi motion-knowledge/fonti/bart-vfx/lotti/ISTRUZIONI-AGENTE.md e segui alla lettera le istruzioni per il lotto ${nn(n)}. Rispondi con UNA riga.`;
    const p = spawn('claude', ['-p', prompt, '--model', MODELLO, '--allowedTools', PERMESSI.join(','), '--permission-mode', 'acceptEdits'], {cwd: WS});
    let out = '';
    p.stdout.on('data', (d) => (out += d)); p.stderr.on('data', (d) => (out += d));
    p.on('close', (c) => res(`${c === 0 ? 'ok' : 'codice ' + c}: ${out.trim().split('\n').pop().slice(0, 200)}`));
  });
}

let coda_pipeline = Promise.resolve(); // le pipeline (Remotion, Chrome) una alla volta
const inSerie = (f) => (coda_pipeline = coda_pipeline.then(f));
function pipeline(n) {
  const r = spawnSync(process.execPath, [path.join(VAULT, 'scripts/fonti/pipeline-lotto.mjs'), dirFonte, nn(n)], {cwd: WS, encoding: 'utf8', maxBuffer: 1 << 26});
  const f = path.join(LOTTI, `pipeline-lotto-${nn(n)}.json`);
  if (!fs.existsSync(f)) return `pipeline senza esito (codice ${r.status})`;
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const c = (s) => j.filter((v) => v.stato === s).length;
  const guardare = j.filter((v) => v.stato === 'da-guardare').map((v) => v.slug);
  return `automatico-ok ${c('automatico-ok')}, da guardare ${guardare.length}${guardare.length ? ` (${guardare.join(', ')})` : ''}, non scritte ${c('non-scritta')}`;
}

const coda = []; for (let n = da; n <= (al || da); n++) if (fs.existsSync(path.join(LOTTI, `lotto-${nn(n)}.json`))) coda.push(n);
log(`\n## Esecuzione ${new Date().toISOString().slice(0, 16)} · lotti ${intervallo} · ${MODELLO} · ${PAR} in parallelo`);
async function lavoratore() {
  while (coda.length) {
    const n = coda.shift();
    const e = await agente(n);
    const p = fs.existsSync(path.join(LOTTI, `pipeline-lotto-${nn(n)}.json`)) && e === 'esito già presente' ? 'pipeline già presente' : await inSerie(() => pipeline(n));
    log(`- lotto ${nn(n)}: agente ${e} · ${p}`);
  }
}
await Promise.all(Array.from({length: PAR}, lavoratore));
log('fine');
