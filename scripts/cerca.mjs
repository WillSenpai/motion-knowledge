#!/usr/bin/env node
// Ricerca nella libreria (modalità SEARCH): Graphify + indice strutturato di riserva.
//   node motion-knowledge/scripts/cerca.mjs "testo con maschera e easing in uscita" [--motore remotion|hyperframes] [--json] [--n 5]
//   opzioni di diagnosi: --solo-graphify | --solo-indice
// Canale 1, Graphify: `graphify query --no-doc-demotion` sul grafo del vault. I nodi iniziali (Start) vengono
//   ricondotti alla voce tramite il file sorgente; i titoli «Ricerca · …» pesano di più.
//   Nota: senza --no-doc-demotion Graphify declassa .md e .json a 0,3 e preferisce il codice.
// Canale 2, indice: parole della domanda confrontate con keywords, nome, categoria e tag di index.json.
// Se Graphify non è disponibile la ricerca continua con il solo indice (e lo dice).
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PY = process.env.GRAPHIFY_PY || path.join(process.env.APPDATA || path.join(os.homedir(), 'AppData/Roaming'), 'uv/tools/graphifyy/Scripts/python.exe');
const STOP = new Set('a ad al alla allo ai agli alle con come da dal dalla dei del della delle di e ed gli i il in la le lo nel nella o per su sul sulla tra fra un una uno che chi cosa trova trovami cerca mostra mostrami voglio vorrei serve servono animazione animazioni effetto tecnica tecniche utilizza usa usando the of and with for an to'.split(' '));

const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const parole = (s) => norm(s).split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w));
// confronto tollerante: radice comune di almeno 5 lettere (maschera/maschere, uscita/uscite, lettere/lettera)
const simile = (a, b) => a === b || (a.length >= 5 && b.length >= 5 && a.slice(0, Math.min(a.length, b.length) - 1) === b.slice(0, Math.min(a.length, b.length) - 1));

function coperturaDomanda(domanda, voce) {
  const termini = [...new Set(parole(domanda))];
  if (!termini.length) return 0;
  const contenuto = parole([voce.name, voce.slug, voce.category, ...voce.keywords, ...voce.tags].join(' '));
  return termini.filter((termine) => contenuto.some((parola) => simile(termine, parola))).length / termini.length;
}

function caricaIndice() {
  const f = path.join(VAULT, 'index.json');
  if (!fs.existsSync(f)) throw new Error('index.json assente: esegui node motion-knowledge/scripts/build-index.mjs');
  return JSON.parse(fs.readFileSync(f, 'utf8'));
}

function voceDaFile(src, voci) {
  const p = src.replace(/\\/g, '/');
  return voci.find((v) => p === v.note || p.startsWith(`library/techniques/${v.slug}/`) || p === `recipes/${v.slug}.recipe.json`);
}

export function cercaGraphify(domanda, voci) {
  const grafo = path.join(VAULT, 'graphify-out/graph.json');
  if (!fs.existsSync(grafo)) return {ok: false, motivo: 'graph.json assente (esegui scripts/aggiorna.mjs)', punteggi: {}};
  if (!fs.existsSync(PY)) return {ok: false, motivo: `Python di Graphify non trovato: ${PY}`, punteggi: {}};
  const r = spawnSync(PY, ['-m', 'graphify', 'query', domanda, '--graph', grafo, '--no-doc-demotion', '--budget', '1500'], {cwd: VAULT, encoding: 'utf8'});
  if (r.error || (r.status !== 0 && r.status !== 4)) return {ok: false, motivo: `graphify non eseguibile: ${r.error?.message || r.stderr?.slice(0, 200)}`, punteggi: {}};
  const m = r.stdout.match(/Start: \[(.*?)\] \|/);
  if (!m) return {ok: true, semi: [], punteggi: {}, nota: 'nessun nodo corrispondente'};
  const semi = [...m[1].matchAll(/'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"/g)].map((x) => x[1] ?? x[2]);
  const g = JSON.parse(fs.readFileSync(grafo, 'utf8'));
  const perEtichetta = new Map();
  for (const n of g.nodes) if (!perEtichetta.has(n.label)) perEtichetta.set(n.label, n.source_file || '');
  const punteggi = {};
  semi.forEach((s, i) => {
    const v = voceDaFile(perEtichetta.get(s) || '', voci);
    if (!v) return;
    const peso = (s.startsWith('Ricerca ·') ? 3 : 1) * (1 / (1 + i * 0.25));
    punteggi[v.slug] = (punteggi[v.slug] || 0) + peso;
  });
  return {ok: true, semi, punteggi};
}

export function cercaIndice(domanda, voci) {
  const q = parole(domanda);
  const punteggi = {};
  for (const v of voci) {
    let s = 0;
    const kw = v.keywords.flatMap(parole), nome = parole(v.name), altri = [...parole(v.category), ...v.tags.flatMap(parole), ...parole(v.slug)];
    for (const w of q) {
      if (kw.some((k) => simile(k, w))) s += 2;
      if (nome.some((k) => simile(k, w))) s += 2;
      if (altri.some((k) => simile(k, w))) s += 1;
    }
    // frasi chiave intere presenti nella domanda (es. "easing in uscita")
    for (const k of v.keywords) if (k.includes(' ') && norm(domanda).includes(norm(k))) s += 3;
    if (s) punteggi[v.slug] = s;
  }
  return {ok: true, punteggi};
}

export function cerca(domanda, {motore = null, n = 5, solo = null} = {}) {
  const {voci} = caricaIndice();
  const g = solo === 'indice' ? {ok: false, motivo: 'escluso', punteggi: {}} : cercaGraphify(domanda, voci);
  const i = solo === 'graphify' ? {ok: false, punteggi: {}} : cercaIndice(domanda, voci);
  const max = (o) => Math.max(1e-9, ...Object.values(o));
  const tot = {};
  // L'indice pesa più di Graphify (0,6 contro 0,4): confronta tutti i termini con le parole chiave curate, mentre Graphify
  // abbina solo titoli e simboli e, normalizzato al suo massimo, esaltava un singolo termine in comune (es. «transizione»).
  const PESO_GRAPHIFY = solo === 'graphify' ? 1 : 0.4, PESO_INDICE = solo === 'indice' ? 1 : 0.6;
  for (const [k, v] of Object.entries(g.punteggi)) tot[k] = (tot[k] || 0) + PESO_GRAPHIFY * v / max(g.punteggi);
  for (const [k, v] of Object.entries(i.punteggi)) tot[k] = (tot[k] || 0) + PESO_INDICE * v / max(i.punteggi);
  let risultati = Object.entries(tot).map(([slug, s]) => {
    const voce = voci.find((v) => v.slug === slug);
    return {...voce, copertura: coperturaDomanda(domanda, voce), punteggio: +s.toFixed(3), graphify: +(g.punteggi[slug] || 0).toFixed(3), indice: i.punteggi[slug] || 0};
  });
  if (motore) risultati = risultati.filter((r) => r.type !== 'technique' || (r[`status_${motore}`] && r[`status_${motore}`] !== 'not_implemented'));
  // Un titolo generico molto connesso non deve superare una voce che copre più intenti della domanda.
  risultati.sort((a, b) => b.copertura - a.copertura || b.punteggio - a.punteggio);
  return {domanda, graphify: {ok: g.ok, motivo: g.motivo, semi: g.semi}, risultati: risultati.slice(0, n)};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  const opt = (k) => { const j = a.indexOf(k); return j >= 0 ? a.splice(j, 2)[1] : null; };
  const flag = (k) => { const j = a.indexOf(k); if (j >= 0) a.splice(j, 1); return j >= 0; };
  const motore = opt('--motore'), n = Number(opt('--n') || 5), json = flag('--json');
  const solo = flag('--solo-graphify') ? 'graphify' : flag('--solo-indice') ? 'indice' : null;
  const domanda = a.join(' ');
  if (!domanda) { console.error('uso: cerca.mjs "domanda" [--motore remotion|hyperframes] [--json] [--n 5]'); process.exit(2); }
  const r = cerca(domanda, {motore, n, solo});
  if (json) { console.log(JSON.stringify(r, null, 2)); process.exit(0); }
  console.log(`Domanda: ${domanda}`);
  console.log(r.graphify.ok ? `Graphify: ok (${(r.graphify.semi || []).length} nodi iniziali)` : `Graphify: NON usato (${r.graphify.motivo}) → solo indice`);
  if (!r.risultati.length) console.log('Nessun risultato.');
  for (const x of r.risultati) {
    console.log(`\n${x.id || ''}  ${x.name}  [${x.type}${x.reference_only ? ', riferimento' : ''}]  copertura ${Math.round(x.copertura * 100)}% · punteggio ${x.punteggio} (graphify ${x.graphify}, indice ${x.indice})`);
    if (x.type !== 'knowledge') console.log(`  stato: remotion=${x.status_remotion} · hyperframes=${x.status_hyperframes}`);
    console.log(`  nota: motion-knowledge/${x.note}`);
    for (const [k, v] of Object.entries(x.file || {})) console.log(`  ${k}: ${typeof v === 'string' ? v : Array.isArray(v) ? v.join(', ') : JSON.stringify(v)}`);
  }
}
