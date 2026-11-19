// Interprete della MotionSpec, indipendente dal motore. Usato da:
//  - runtimes/remotion (campiona a ogni fotogramma con useCurrentFrame)
//  - runtimes/hyperframes/gsap-adapter.mjs (traduce i segmenti in tween GSAP)
// Unità: tempo in fotogrammi interi; translate in % del box dell'elemento (o px se unit = "px").
import {easing, easingValido} from './easing.mjs';

const DIREZIONI = {up: [0, 1], down: [0, -1], left: [1, 0], right: [-1, 0]}; // da dove parte: "up" = sale dal basso

const isRef = (v) => v && typeof v === 'object' && !Array.isArray(v) && 'param' in v;

/** Unisce default e override, controlla i tipi. Restituisce {valori, errori}. */
export function risolviParametri(spec, override = {}) {
  const valori = {}, errori = [];
  for (const [id, p] of Object.entries(spec.parameters || {})) {
    let v = id in override && override[id] !== undefined && override[id] !== '' ? override[id] : p.default;
    switch (p.type) {
      case 'integer': case 'number':
        v = Number(v);
        if (!Number.isFinite(v)) errori.push(`${id}: non è un numero`);
        if (p.type === 'integer' && !Number.isInteger(v)) errori.push(`${id}: deve essere intero (fotogrammi)`);
        if (p.min !== undefined && v < p.min) errori.push(`${id}: ${v} < min ${p.min}`);
        if (p.max !== undefined && v > p.max) errori.push(`${id}: ${v} > max ${p.max}`);
        break;
      case 'boolean': v = v === true || v === 'true'; break;
      case 'enum': if (!p.options.includes(v)) errori.push(`${id}: "${v}" non è tra ${p.options.join(', ')}`); break;
      case 'easing': if (!easingValido(v)) errori.push(`${id}: easing "${v}" non valido`); break;
      case 'color': if (!/^(#[0-9a-fA-F]{3,8}|transparent|rgba?\(.+\))$/.test(String(v))) errori.push(`${id}: colore "${v}" non valido`); break;
      default: v = String(v);
    }
    valori[id] = v;
  }
  for (const id of Object.keys(override)) if (!(id in (spec.parameters || {}))) errori.push(`${id}: parametro inesistente`);
  return {valori, errori};
}

/** Risolve un valore: numero, array, {param, scale?, direction?, unit?, map?} o stringa. */
export function risolviValore(v, P) {
  if (!isRef(v)) return v;
  let x = P[v.param];
  if (v.map) return v.map[x]; // es. {"param": "forma", "map": {"cerchio": "M…", "spunta": "M…"}}
  if (v.scale !== undefined) x = x * v.scale;
  if (v.direction) { const d = DIREZIONI[P[v.direction]] || [0, 0]; return [d[0] * x, d[1] * x]; }
  if (v.unit) return `${x}${v.unit}`;
  return x;
}

const specchia = (nome) => { const f = easing(nome); return (t) => 1 - f(1 - t); };

/**
 * Restituisce la spec risolta: durata in fotogrammi, elementi, tracce con keyframe in fotogrammi interi
 * ed easing già trasformati in funzioni. `override` = valori dei parametri.
 */
export function risolviSpec(spec, override = {}) {
  const {valori: P, errori} = risolviParametri(spec, override);
  if (errori.length) throw new Error(`Parametri non validi per ${spec.slug}:\n - ${errori.join('\n - ')}`);
  const durata = Math.round(risolviValore(spec.duration, P));
  const fps = spec.canvas.fps;
  const inverti = spec.playback?.reverseWhen ? P[spec.playback.reverseWhen.param] === spec.playback.reverseWhen.equals : false;
  const easingInverso = inverti && spec.playback.reverseEasing ? risolviValore(spec.playback.reverseEasing, P) : null;

  const elementi = spec.elements.map((e) => {
    const stile = Object.fromEntries(Object.entries(e.style || {}).map(([k, v]) => [k, risolviValore(v, P)]));
    const testo = e.text !== undefined ? String(risolviValore(e.text, P)) : undefined;
    const figli = e.type === 'text-split' ? [...testo] : null; // un figlio per carattere
    // attributi SVG (d, viewBox, stroke, strokeWidth, fill, strokeLinecap…): valori o riferimenti a parametri
    const attributi = Object.fromEntries(Object.entries(e.attrs || {}).map(([k, v]) => [k, risolviValore(v, P)]));
    return {...e, stile, testo, figli, attributi};
  });

  const tracce = [];
  for (const tr of spec.tracks) {
    if (tr.enabledBy && !P[tr.enabledBy]) continue;
    const el = elementi.find((e) => e.id === tr.element);
    const n = el.figli ? el.figli.length : 1;
    const stagger = tr.stagger ? Math.round(risolviValore(tr.stagger, P)) : 0;
    // Convenzione After Effects: una durata di D fotogrammi occupa i fotogrammi 0..D-1, quindi t = 1 cade su D-1.
    // Con lo stagger ogni figlio ha una finestra di durataFiglio fotogrammi e l'ultimo finisce su D-1.
    const durataFiglio = durata - stagger * (n - 1);
    if (durataFiglio < 2) throw new Error(`${spec.slug}: stagger ${stagger} × ${n - 1} lascia meno di 2 fotogrammi per figlio (durata ${durata})`);
    let kf = tr.keyframes.map((k) => ({
      t: Number(risolviValore(k.t, P)),
      valore: risolviValore(k.value, P),
      nomeEasing: k.easing !== undefined ? risolviValore(k.easing, P) : 'linear',
    }));
    let fn = kf.map((k) => easing(k.nomeEasing));
    if (inverti) {
      // tempo invertito: t -> 1-t; il segmento (i -> i+1) diventa (i+1 -> i) con easing specchiato o quello di uscita
      const rev = kf.map((k) => ({...k, t: 1 - k.t})).reverse();
      const fnRev = [easing('linear')];
      const nomiRev = ['linear'];
      for (let i = 1; i < rev.length; i++) {
        const orig = kf[kf.length - i]; // keyframe d'arrivo del segmento originale corrispondente
        fnRev.push(easingInverso ? easing(easingInverso) : specchia(orig.nomeEasing));
        nomiRev.push(easingInverso || `mirror(${orig.nomeEasing})`);
      }
      kf = rev.map((k, i) => ({...k, nomeEasing: nomiRev[i]}));
      fn = fnRev;
    }
    const keyframes = kf.map((k, i) => ({frame: Math.round(k.t * (durataFiglio - 1)), valore: k.valore, easing: fn[i], nomeEasing: k.nomeEasing}));
    tracce.push({elemento: tr.element, proprieta: tr.property, unita: tr.unit || '', stagger, figli: n, keyframes});
  }
  return {slug: spec.slug, id: spec.id, fps, durata, larghezza: spec.canvas.width, altezza: spec.canvas.height, parametri: P, invertita: inverti, elementi, tracce};
}

const lerp = (a, b, u) => (Array.isArray(a) ? a.map((x, i) => x + (b[i] - x) * u) : a + (b - a) * u);

/** Valore di una traccia al fotogramma `f` (per il figlio `i` se la traccia ha stagger). */
export function campiona(traccia, f, i = 0) {
  const k = traccia.keyframes;
  const x = f - i * traccia.stagger;
  if (x <= k[0].frame) return k[0].valore;
  for (let j = 1; j < k.length; j++) {
    if (x <= k[j].frame) {
      const span = k[j].frame - k[j - 1].frame;
      const u = span <= 0 ? 1 : (x - k[j - 1].frame) / span;
      return lerp(k[j - 1].valore, k[j].valore, k[j].easing(u));
    }
  }
  return k[k.length - 1].valore;
}

/** Stato completo di un elemento al fotogramma f: {opacity, translate, scale, rotate, blur}. */
export function statoElemento(risolta, idElemento, f, i = 0) {
  const s = {};
  for (const tr of risolta.tracce) if (tr.elemento === idElemento) s[tr.proprieta] = {valore: campiona(tr, f, i), unita: tr.unita};
  return s;
}

/** Converte lo stato in stile CSS (usato da Remotion; HyperFrames usa le proprietà GSAP equivalenti). */
export function statoInCss(s) {
  const css = {};
  const tf = [];
  if (s.translate) { const [x, y] = s.translate.valore; const u = s.translate.unita || '%'; tf.push(`translate(${x}${u}, ${y}${u})`); }
  if (s.scale) tf.push(`scale(${s.scale.valore})`);
  if (s.rotate) tf.push(`rotate(${s.rotate.valore}deg)`);
  if (tf.length) css.transform = tf.join(' ');
  if (s.opacity) css.opacity = s.opacity.valore;
  if (s.blur) css.filter = `blur(${s.blur.valore}px)`;
  if (s.trim) Object.assign(css, trimInCss(s.trim.valore));
  return css;
}

/**
 * Trim Paths di After Effects su un <path pathLength="1">: [inizio, fine] in 0..1.
 * Tratteggio "(fine-inizio) 2" con offset -inizio: il trattino copre esattamente [inizio, fine], il vuoto (2) il resto.
 * Entrambi i valori sono lineari in inizio e fine, quindi GSAP che interpola queste stringhe con lo stesso easing
 * della traccia dà lo stesso risultato del campionamento di Remotion.
 */
export function trimInCss([inizio, fine]) {
  const lung = Math.max(0, fine - inizio);
  return {strokeDasharray: `${lung} 2`, strokeDashoffset: `${-inizio}`};
}

/** Stile di base per tipo di elemento (identico nei due motori). */
export function stileBase(el) {
  const base = {
    frame: {position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'},
    mask: {overflow: 'hidden', display: 'inline-block', lineHeight: 1.1},
    text: {display: 'inline-block', whiteSpace: 'pre', lineHeight: 1.1},
    'text-split': {display: 'inline-block', whiteSpace: 'pre', lineHeight: 1.1},
    shape: {display: 'block', flexShrink: 0},
    svg: {display: 'block', overflow: 'visible', flexShrink: 0},
    path: {},
  }[el.type] || {};
  return {...base, ...el.stile};
}

/** Variabili del pannello HyperFrames generate dai parametri della spec. */
export function variabiliHyperframes(spec) {
  return Object.entries(spec.parameters).map(([id, p]) => {
    const v = {id, label: p.label || id, default: p.default};
    if (p.type === 'integer' || p.type === 'number') Object.assign(v, {type: 'number', min: p.min, max: p.max, step: p.type === 'integer' ? 1 : p.step ?? 0.01});
    else if (p.type === 'enum') Object.assign(v, {type: 'enum', options: p.options.map((o) => ({value: o, label: o}))});
    else if (p.type === 'easing') Object.assign(v, {type: 'enum', options: (p.suggested || [p.default]).map((o) => ({value: o, label: o}))});
    else if (p.type === 'color') v.type = 'color';
    else if (p.type === 'boolean') v.type = 'boolean';
    else v.type = 'string';
    return v;
  });
}
