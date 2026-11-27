#!/usr/bin/env node
// Validatore di MotionSpec e Motion Recipe, senza dipendenze esterne.
// Uso: node scripts/valida.mjs [file ...]   (senza argomenti: tutte le spec e le ricette del vault)
// Livelli: 1) JSON valido  2) schema (sottoinsieme di JSON Schema)  3) semantica  4) validation.checks risolti.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {risolviSpec, statoElemento} from '../runtimes/shared/motionspec.mjs';
import {easingValido, SCONSIGLIATI} from '../runtimes/shared/easing.mjs';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schema = JSON.parse(fs.readFileSync(path.join(VAULT, 'schema/motionspec.schema.json'), 'utf8'));

// --- sottoinsieme di JSON Schema ---
function controllaSchema(s, v, p, err) {
  if (!s || typeof s !== 'object') return;
  const tipo = Array.isArray(v) ? 'array' : v === null ? 'null' : Number.isInteger(v) ? 'integer' : typeof v;
  if (s.type && !(s.type === tipo || (s.type === 'number' && tipo === 'integer'))) return err.push(`${p}: atteso ${s.type}, trovato ${tipo}`);
  if ('const' in s && v !== s.const) err.push(`${p}: deve valere ${JSON.stringify(s.const)}`);
  if (s.enum && !s.enum.includes(v)) err.push(`${p}: "${v}" non è tra ${s.enum.join(', ')}`);
  if (s.pattern && typeof v === 'string' && !new RegExp(s.pattern).test(v)) err.push(`${p}: "${v}" non rispetta ${s.pattern}`);
  if (s.minimum !== undefined && typeof v === 'number' && v < s.minimum) err.push(`${p}: ${v} < ${s.minimum}`);
  if (s.maximum !== undefined && typeof v === 'number' && v > s.maximum) err.push(`${p}: ${v} > ${s.maximum}`);
  if (s.minItems !== undefined && Array.isArray(v) && v.length < s.minItems) err.push(`${p}: almeno ${s.minItems} elementi`);
  if (tipo === 'array' && s.items) v.forEach((x, i) => controllaSchema(s.items, x, `${p}[${i}]`, err));
  if (tipo === 'object') {
    for (const r of s.required || []) if (!(r in v)) err.push(`${p}: manca "${r}"`);
    for (const [k, x] of Object.entries(v)) {
      if (s.properties && k in s.properties) controllaSchema(s.properties[k], x, `${p}.${k}`, err);
      else if (s.additionalProperties === false) err.push(`${p}: proprietà non prevista "${k}"`);
      else if (typeof s.additionalProperties === 'object') controllaSchema(s.additionalProperties, x, `${p}.${k}`, err);
    }
  }
}

const uguale = (a, b) => (typeof a === 'string' || typeof b === 'string' ? a === b : Array.isArray(a) ? a.every((x, i) => Math.abs(x - b[i]) < 1e-6) : Math.abs(a - b) < 1e-6);
const refs = (o, out = []) => { if (o && typeof o === 'object') { if ('param' in o && typeof o.param === 'string') out.push(o.param); if (typeof o.template === 'string') for (const m of o.template.matchAll(/\{(\w+)(?:\|\w+)?\}/g)) out.push(m[1]); for (const x of Object.values(o)) refs(x, out); } return out; };

export function validaSpec(spec, {slugNoti = null} = {}) {
  const err = [], avvisi = [];
  controllaSchema(schema, spec, 'spec', err);
  if (err.length) return {err, avvisi};
  const P = spec.parameters;
  // riferimenti a parametri esistenti
  for (const r of refs({d: spec.duration, e: spec.elements, t: spec.tracks, p: spec.playback})) if (!(r in P)) err.push(`riferimento a parametro inesistente "${r}"`);
  // ogni {param, map} deve riferirsi a un enum e coprirne tutte le opzioni
  const mappe = (o, out = []) => { if (o && typeof o === 'object') { if (o.map && typeof o.param === 'string') out.push(o); for (const x of Object.values(o)) mappe(x, out); } return out; };
  for (const m of mappe({e: spec.elements, t: spec.tracks})) {
    const p = P[m.param];
    if (p?.type !== 'enum') err.push(`map su "${m.param}": il parametro deve essere enum`);
    else for (const o of p.options) if (!(o in m.map)) err.push(`map su "${m.param}": manca l'opzione "${o}"`);
  }
  if (typeof spec.duration === 'number' && !Number.isInteger(spec.duration)) err.push('duration: deve essere un intero di fotogrammi');
  if (spec.duration?.param && P[spec.duration.param]?.type !== 'integer') err.push('duration: il parametro deve essere integer');
  for (const [id, p] of Object.entries(P)) {
    if (p.type === 'enum' && !p.options?.includes(p.default)) err.push(`${id}: default fuori da options`);
    if (p.type === 'easing') for (const e of [p.default, ...(p.suggested || [])]) if (!easingValido(e)) err.push(`${id}: easing non valido "${e}"`);
    if (p.type === 'easing' && SCONSIGLIATI.includes(p.default)) avvisi.push(`${id}: easing ${p.default} sconsigliato da motion-doctrine`);
  }
  // scena Three.js: niente elementi oltre al frame né tracce (l'animazione sta in scene, funzione del tempo)
  if (spec.engine === 'three') {
    if (!spec.scene) err.push('engine three: manca "scene" (modulo della scena accanto alla spec)');
    if (spec.tracks.length || spec.elements.some((e) => e.type !== 'frame')) err.push('engine three: elements solo {frame}, tracks vuoto');
  } else if (spec.scene) err.push('"scene" vale solo con engine three');
  const ids = new Set(spec.elements.map((e) => e.id));
  if (ids.size !== spec.elements.length) err.push('elements: id duplicati');
  for (const e of spec.elements) if (e.parent && !ids.has(e.parent)) err.push(`elemento ${e.id}: parent "${e.parent}" inesistente`);
  for (const e of spec.elements) if (e.type === 'svg-text' && spec.elements.find((x) => x.id === e.parent)?.type !== 'svg') err.push(`svg-text ${e.id}: deve stare dentro un elemento svg`);
  for (const e of spec.elements) if (e.type === 'repeater') {
    if (e.count === undefined) err.push(`repeater ${e.id}: manca count`);
    if (spec.elements.some((x) => x.parent === e.id)) err.push(`repeater ${e.id}: non può avere elementi figli (la copia è descritta da style)`);
  }
  for (const e of spec.elements) if (e.type === 'filter' && !['directional-blur', 'displace', 'grain', 'chromatic', 'posterize', 'threshold', 'pixelate'].includes(e.attrs?.tipo)) err.push(`filtro ${e.id}: attrs.tipo deve essere directional-blur, displace, grain, chromatic, posterize, threshold o pixelate`);
  for (const [i, tr] of spec.tracks.entries()) {
    if (!ids.has(tr.element)) err.push(`tracks[${i}]: elemento "${tr.element}" inesistente`);
    if (tr.enabledBy && P[tr.enabledBy]?.type !== 'boolean') err.push(`tracks[${i}]: enabledBy deve puntare a un boolean`);
    const tipoEl = spec.elements.find((e) => e.id === tr.element)?.type;
    // GSAP applica le trasformazioni agli elementi SVG interni in modo diverso dal CSS del browser: i movimenti vanno sull'<svg>
    const vettori = {translate: 2, trim: 2, clip: 4, shadow: 4, bgPos: 2, clipCircle: 3, stdDeviation: 2, mask: 5, maskInv: 5};
    if (['stdDeviation', 'displaceScale', 'baseFrequency', 'seed', 'shift'].includes(tr.property) && tipoEl !== 'filter') err.push(`tracks[${i}]: ${tr.property} si applica solo a un elemento filter`);
    if (['chars', 'counter'].includes(tr.property) && !['text'].includes(tipoEl)) err.push(`tracks[${i}]: ${tr.property} si applica solo a un elemento text`);
    for (const k of tr.keyframes) if (Array.isArray(k.value) && vettori[tr.property] && k.value.length !== vettori[tr.property]) err.push(`tracks[${i}]: ${tr.property} vuole ${vettori[tr.property]} valori`);
    if (tr.property === 'maskPath') {
      // maschera a forma libera: tutti i keyframe sono tracciati SVG con la stessa struttura (stessi comandi, stesso numero di punti)
      const vals = tr.keyframes.map((k) => (typeof k.value === 'string' ? k.value : (k.value?.param ? P[k.value.param]?.default : null)));
      if (vals.some((v) => typeof v !== 'string' || !/^\s*[Mm]/.test(v))) err.push(`tracks[${i}]: maskPath vuole tracciati SVG (stringhe che iniziano con M)`);
      else { const forma = (v) => v.replace(/-?\d*\.?\d+(?:e-?\d+)?/gi, '#').replace(/\s+/g, ''); if (new Set(vals.map(forma)).size > 1) err.push(`tracks[${i}]: i tracciati di maskPath devono avere la stessa struttura per interpolare`); }
    }
    if (tr.step !== undefined && !['repeater', 'text-split'].includes(tipoEl)) err.push(`tracks[${i}]: step si applica solo a un repeater o a un text-split`);
    if (tr.property === 'wiggle') for (const k of tr.keyframes) if (Array.isArray(k.value) && ![3, 4].includes(k.value.length)) err.push(`tracks[${i}]: wiggle vuole [ampX px, ampY px, Hz] o [ampX, ampY, Hz, rotazione °]`);
    if (tr.property === 'shadow' && !tr.shadowColor) err.push(`tracks[${i}]: shadow richiede shadowColor`);
    if (tipoEl === 'path' && !['trim', 'opacity', 'd'].includes(tr.property)) err.push(`tracks[${i}]: su un path sono ammessi solo trim e opacity (sposta il movimento sull'elemento svg)`);
    if (tr.property === 'trim' && tipoEl !== 'path') err.push(`tracks[${i}]: trim si applica solo a elementi path`);
    if (tipoEl === 'svg-text' && !['opacity', 'startOffset', 'dash'].includes(tr.property)) err.push(`tracks[${i}]: su un svg-text sono ammessi solo opacity, startOffset e dash (i movimenti vanno sull'elemento svg)`);
    if (['startOffset', 'dash'].includes(tr.property) && tipoEl !== 'svg-text') err.push(`tracks[${i}]: ${tr.property} si applica solo a un elemento svg-text`);
    if (tr.property === 'startOffset' && !spec.elements.find((e) => e.id === tr.element)?.attrs?.percorso) err.push(`tracks[${i}]: startOffset richiede attrs.percorso (il tracciato del testo)`);
    if (tr.property === 'trim') {
      // il tratteggio riparte a ogni sotto-tracciato: con più "M" i pezzi si disegnerebbero insieme, non in sequenza
      const d = spec.elements.find((e) => e.id === tr.element)?.attrs?.d;
      const tutti = typeof d === 'string' ? [d] : d?.map ? Object.values(d.map) : [];
      for (const x of tutti) if ((String(x).match(/[Mm]/g) || []).length > 1) err.push(`tracks[${i}]: il path animato con trim deve avere un solo sotto-tracciato (un solo M): "${String(x).slice(0, 40)}…"`);
    }
    if (tr.property === 'trim') for (const k of tr.keyframes) if (Array.isArray(k.value) && !(k.value.length === 2 && k.value.every((x) => x >= 0 && x <= 1) && k.value[0] <= k.value[1])) err.push(`tracks[${i}]: trim vuole [inizio, fine] in 0..1 con inizio ≤ fine`);
    const ts = tr.keyframes.map((k) => (typeof k.t === 'number' ? k.t : P[k.t?.param]?.default));
    if (ts.some((t) => !(t >= 0 && t <= 1))) err.push(`tracks[${i}]: t dei keyframe deve stare in [0,1]`);
    if (ts.some((t, j) => j && t < ts[j - 1])) err.push(`tracks[${i}]: keyframe non ordinati`);
    for (const k of tr.keyframes) if (typeof k.easing === 'string' && !easingValido(k.easing)) err.push(`tracks[${i}]: easing "${k.easing}" non valido`);
  }
  if (slugNoti) for (const r of spec.requires || []) if (!slugNoti.has(r)) err.push(`requires: "${r}" non esiste nell'indice`);
  // risoluzione con i default e i checks dichiarati
  if (!err.length) {
    try { eseguiChecks(spec, {}, err); } catch (e) { err.push(`risoluzione: ${e.message}`); }
  }
  return {err, avvisi};
}

/** Esegue validation.checks della spec con un insieme di parametri; restituisce il numero di checks applicati. */
export function eseguiChecks(spec, override, err) {
  const R = risolviSpec(spec, override);
  let n = 0;
  for (const c of spec.validation?.checks || []) {
    if (c.when && Object.entries(c.when).some(([k, v]) => R.parametri[k] !== v)) continue;
    const el = R.elementi.find((e) => e.id === c.element);
    const figlio = c.child === 'last' ? (el.figli?.length || 1) - 1 : c.child || 0;
    const f = c.frame === 'end' ? R.durata - 1 : c.frame; // ultimo fotogramma = D-1
    const s = statoElemento(R, c.element, f, figlio);
    const v = s[c.property]?.valore;
    n++;
    if (v === undefined || !uguale(v, c.equals)) err.push(`check ${c.element}.${c.property}@${c.frame}: atteso ${JSON.stringify(c.equals)}, ottenuto ${JSON.stringify(v)} (parametri ${JSON.stringify(override)})`);
  }
  return n;
}

export function validaRicetta(r, specPerSlug) {
  const err = [];
  for (const k of ['id', 'name', 'canvas', 'durationInFrames', 'layers']) if (!(k in r)) err.push(`ricetta: manca "${k}"`);
  if (err.length) return {err, avvisi: []};
  if (!Number.isInteger(r.durationInFrames)) err.push('durationInFrames: intero');
  for (const [i, l] of r.layers.entries()) {
    // i segmenti di un livello agiscono sullo stesso DOM: stessa tecnica e stesso testo
    if (new Set(l.segments.map((s) => s.technique)).size > 1) err.push(`layers[${i}]: segmenti con tecniche diverse sullo stesso livello`);
    if (new Set(l.segments.map((s) => s.params?.text)).size > 1) err.push(`layers[${i}]: segmenti con testo diverso sullo stesso livello`);
    for (const [j, seg] of l.segments.entries()) {
      const spec = specPerSlug.get(seg.technique);
      if (!spec) { err.push(`layers[${i}].segments[${j}]: tecnica "${seg.technique}" inesistente`); continue; }
      try {
        const R = risolviSpec(spec, seg.params || {});
        if (R.fps !== r.canvas.fps) err.push(`layers[${i}]: fps ${R.fps} della tecnica ≠ ${r.canvas.fps} della ricetta`);
        if (seg.start + R.durata > r.durationInFrames) err.push(`layers[${i}].segments[${j}]: finisce a ${seg.start + R.durata} oltre ${r.durationInFrames}`);
        const prossimo = l.segments[j + 1];
        if (prossimo && prossimo.start < seg.start + R.durata) err.push(`layers[${i}]: il segmento ${j + 1} parte prima della fine del segmento ${j} (sovrapposizione sullo stesso elemento)`);
      } catch (e) { err.push(`layers[${i}].segments[${j}]: ${e.message}`); }
    }
  }
  return {err, avvisi: []};
}

export function caricaTutto() {
  const specs = new Map();
  const dir = path.join(VAULT, 'library/techniques');
  for (const d of fs.readdirSync(dir)) {
    const f = path.join(dir, d, 'motion-spec.json');
    if (fs.existsSync(f)) specs.set(d, {file: f, spec: JSON.parse(fs.readFileSync(f, 'utf8'))});
  }
  const ricette = new Map();
  const rdir = path.join(VAULT, 'recipes');
  if (fs.existsSync(rdir)) for (const f of fs.readdirSync(rdir).filter((x) => x.endsWith('.recipe.json'))) {
    const r = JSON.parse(fs.readFileSync(path.join(rdir, f), 'utf8'));
    ricette.set(r.id, {file: path.join(rdir, f), ricetta: r});
  }
  return {specs, ricette};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const {specs, ricette} = caricaTutto();
  const indice = path.join(VAULT, 'index.json');
  const slugNoti = fs.existsSync(indice) ? new Set(JSON.parse(fs.readFileSync(indice, 'utf8')).voci.map((v) => v.slug)) : null;
  const specPerSlug = new Map([...specs].map(([k, v]) => [k, v.spec]));
  let falliti = 0;
  const report = (nome, {err, avvisi}) => {
    console.log(`${err.length ? 'FALLITO' : 'ok     '} ${nome}`);
    for (const e of err) console.log(`   ✗ ${e}`);
    for (const a of avvisi) console.log(`   ! ${a}`);
    if (err.length) falliti++;
  };
  for (const [slug, {spec}] of specs) report(`spec ${slug}`, validaSpec(spec, {slugNoti}));
  for (const [id, {ricetta}] of ricette) report(`ricetta ${id}`, validaRicetta(ricetta, specPerSlug));
  if (!slugNoti) console.log('(index.json assente: requires non verificati; esegui scripts/build-index.mjs)');
  process.exit(falliti ? 1 : 0);
}
