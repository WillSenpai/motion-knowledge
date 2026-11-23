#!/usr/bin/env node
// Indicizza con eyes tutti i video di un canale YouTube (fase 1 dell'apprendimento da una fonte).
//   node motion-knowledge/scripts/fonti/indicizza-canale.mjs <url-canale/videos> <cartella-fonte> [--paralleli 3] [--ocr]
//   es.: ... https://www.youtube.com/@Bart_VFX/videos fonti/bart-vfx
// Riprendibile: i video con esito "ok" in stato.json vengono saltati. Nessun token: solo processi locali.
// Senza --ocr usa --no-ocr (l'OCR su CPU è ~75% del tempo); l'OCR si aggiunge dopo, solo dove serve,
// rilanciando `eyes index <url> --ocr-engine rapidocr` (eyes ricostruisce solo quella traccia).
// I video restano nella cache di eyes (~/.cache/eyes), mai nel vault.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawn, spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const [canale, cartella] = process.argv.slice(2).filter((a, i, v) => !a.startsWith('--') && !/^\d+$/.test(a) && !(v[i - 1] === '--solo'));
if (!canale || !cartella) { console.error('uso: indicizza-canale.mjs <url-canale> <cartella-fonte> [--paralleli N] [--ocr]'); process.exit(2); }
const iP = process.argv.indexOf('--paralleli');
const PARALLELI = iP > 0 ? Number(process.argv[iP + 1]) : 3;
const OCR = process.argv.includes('--ocr');
const DIR = path.resolve(VAULT, cartella);
fs.mkdirSync(DIR, {recursive: true});
const F_ELENCO = path.join(DIR, 'elenco.json'), F_STATO = path.join(DIR, 'stato.json'), F_LOG = path.join(DIR, 'indicizzazione.log');

// whisper.cpp con CUDA (installato in ~/.local/whisper): eyes lo cerca nel PATH
const WHISPER = path.join(os.homedir(), '.local/whisper/cuda/Release');
const env = {...process.env, PATH: `${process.env.PATH}${path.delimiter}${WHISPER}`};
const GLOSSARIO = 'After Effects, keyframe, Easy Ease, Graph Editor, Speed Graph, Value Graph, Trim Paths, Null, Parent, Pre-compose, Track Matte, Alpha Matte, Luma Matte, Motion Blur, Expression, Wiggle, Posterize Time, Fast Box Blur, Directional Blur, Turbulent Displace, Bevel Alpha, Glow, Drop Shadow, Shape Layer, Repeater, Offset Paths, Merge Paths, Camera, Depth of Field, Element 3D, Motion Tile, Echo, Fill, Tint, CC Ball Action, Saber, Overshoot, Bounce, Anchor Point, Ease and Wizz, Flow, Motion 4, BartVFX';

const log = (m) => { const r = `${new Date().toISOString()} ${m}`; console.log(r); fs.appendFileSync(F_LOG, r + '\n'); };

// 1. elenco del canale (una volta; si rigenera cancellando elenco.json)
if (!fs.existsSync(F_ELENCO)) {
  const r = spawnSync('yt-dlp', ['--flat-playlist', '--print', '%(id)s\t%(duration)s\t%(title)s', canale], {encoding: 'utf8', maxBuffer: 1 << 26});
  const voci = r.stdout.trim().split('\n').filter(Boolean).map((l, i) => {
    const [id, durata, ...t] = l.split('\t');
    return {n: i + 1, id, durata: Number(durata) || null, titolo: t.join('\t'), url: `https://www.youtube.com/watch?v=${id}`};
  });
  fs.writeFileSync(F_ELENCO, JSON.stringify({canale, letto: new Date().toISOString(), voci}, null, 2));
  log(`elenco: ${voci.length} video`);
}
const {voci} = JSON.parse(fs.readFileSync(F_ELENCO, 'utf8'));
const stato = fs.existsSync(F_STATO) ? JSON.parse(fs.readFileSync(F_STATO, 'utf8')) : {};
// scrittura atomica: file temporaneo + rinomina (un'interruzione a metà non lascia stato.json troncato)
const salva = () => { fs.writeFileSync(F_STATO + '.tmp', JSON.stringify(stato, null, 2)); fs.renameSync(F_STATO + '.tmp', F_STATO); };

// 2. coda: dal più breve al più lungo, così i primi risultati arrivano presto
const iSolo = process.argv.indexOf('--solo'); // --solo id1,id2: indicizza solo questi video del canale
const SOLO = iSolo > 0 ? new Set(process.argv[iSolo + 1].split(',')) : null;
const coda = voci.filter((v) => !SOLO || SOLO.has(v.id)).filter((v) => !(stato[v.id]?.esito === 'ok' && stato[v.id]?.eyes_id)) // senza eyes_id: riprova.sort((a, b) => (a.durata || 0) - (b.durata || 0));
log(`da indicizzare: ${coda.length}/${voci.length}, ${PARALLELI} in parallelo, OCR ${OCR ? 'sì' : 'no'}`);

function indicizza(v) {
  return new Promise((risolvi) => {
    const t0 = Date.now();
    const args = ['index', v.url, '--quality', '1080', '--glossary', GLOSSARIO, '--json', ...(OCR ? ['--ocr-fast'] : ['--no-ocr'])];
    const p = spawn('eyes', args, {env, shell: false});
    let out = '', err = '';
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (err += d));
    const timer = setTimeout(() => p.kill(), 60 * 60 * 1000); // 1 h al massimo per video
    p.on('close', (code) => {
      clearTimeout(timer);
      const secondi = Math.round((Date.now() - t0) / 1000);
      try {
        const j = JSON.parse(out);
        if (!j.id) throw new Error(j.error || 'risposta senza id'); // eyes --json segnala gli errori come {"error": …}
        stato[v.id] = {esito: 'ok', eyes_id: j.id, titolo: v.titolo, durata: j.duration, trascrizione: j.transcript, ocr: OCR, secondi};
        log(`ok   ${v.id} (${secondi}s, ${j.transcript}) ${v.titolo}`);
      } catch {
        let jerr = ''; try { jerr = JSON.parse(out).error || ''; } catch {}
        const msg = (jerr || err.split('\n').filter((l) => l && !l.includes('RapidOCR')).slice(-3).join(' | ') || `uscita ${code}`).slice(0, 400);
        stato[v.id] = {esito: 'errore', titolo: v.titolo, errore: msg, secondi};
        log(`ERR  ${v.id} ${v.titolo}: ${msg}`);
      }
      salva();
      risolvi();
    });
  });
}

let i = 0;
const lavoratore = async () => { while (i < coda.length) await indicizza(coda[i++]); };
await Promise.all(Array.from({length: Math.min(PARALLELI, coda.length)}, lavoratore));
const ok = Object.values(stato).filter((s) => s.esito === 'ok').length;
log(`fine: ${ok}/${voci.length} indicizzati, ${voci.length - ok} da rivedere`);
