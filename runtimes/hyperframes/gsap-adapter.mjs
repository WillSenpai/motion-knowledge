// Adapter HyperFrames: costruisce il DOM di una MotionSpec risolta e la traduce in tween GSAP
// su una timeline in pausa (seek deterministico, come richiede HyperFrames).
// Gli easing sono funzioni del motore condiviso: GSAP accetta `ease: (t) => ...`, quindi la curva è identica a Remotion.
// Nei progetti generati questo file sta in lib/ accanto a motionspec.mjs ed easing.mjs (import riscritti dal builder).
import {risolviSpec, stileBase, trimInCss} from '../shared/motionspec.mjs';

const SVG_NS = 'http://www.w3.org/2000/svg';

const kebab = (k) => k.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
const applicaStile = (el, stile) => {
  for (const [k, v] of Object.entries(stile)) el.style.setProperty(kebab(k), typeof v === 'number' && !['opacity', 'lineHeight', 'zIndex'].includes(k) ? `${v}px` : String(v));
};

/** Crea gli elementi della spec dentro `contenitore`; restituisce {id: elemento | [span...]}. */
export function costruisciDom(R, contenitore) {
  const nodi = {};
  const crea = (parentId, host) => {
    for (const e of R.elementi.filter((x) => x.parent === parentId)) {
      const svg = e.type === 'svg' || e.type === 'path';
      const el = svg ? document.createElementNS(SVG_NS, e.type) : document.createElement('div');
      el.setAttribute('data-elemento', e.id);
      applicaStile(el, stileBase(e));
      if (svg) {
        // viewBox è sensibile alle maiuscole; gli altri attributi SVG sono in kebab-case (strokeWidth → stroke-width)
        for (const [k, v] of Object.entries(e.attributi || {})) el.setAttribute(k === 'viewBox' ? k : kebab(k), String(v));
        if (e.type === 'path') el.setAttribute('pathLength', '1');
      }
      if (e.type === 'text-split') {
        el.style.display = 'inline-flex';
        nodi[e.id] = e.figli.map((c) => {
          const s = document.createElement('span');
          s.textContent = c;
          s.style.display = 'inline-block';
          s.style.whiteSpace = 'pre';
          el.appendChild(s);
          return s;
        });
      } else {
        if (e.testo !== undefined) el.textContent = e.testo;
        nodi[e.id] = el;
      }
      host.appendChild(el);
      crea(e.id, el);
    }
  };
  crea(undefined, contenitore);
  return nodi;
}

/** Proprietà GSAP per un valore di traccia. */
function propsGsap(proprieta, unita, v) {
  switch (proprieta) {
    case 'translate': return unita === 'px' ? {x: v[0], y: v[1]} : {xPercent: v[0], yPercent: v[1]};
    case 'opacity': return {opacity: v};
    case 'scale': return {scale: v};
    case 'rotate': return {rotation: v};
    case 'blur': return {filter: `blur(${v}px)`};
    case 'trim': {
      // Attributi SVG (plugin attr del core GSAP), non proprietà CSS: con strokeDashoffset come CSS GSAP non applicava
      // l'offset negativo e il tratto si accorciava dalla fine invece che dall'inizio (trovato con trim-path-draw--cancella).
      const c = trimInCss(v);
      return {attr: {'stroke-dasharray': c.strokeDasharray, 'stroke-dashoffset': Number(c.strokeDashoffset)}};
    }
    default: throw new Error(`proprietà non supportata: ${proprieta}`);
  }
}

/** Aggiunge alla timeline i tween di una spec risolta a partire da `inizio` (secondi). */
export function aggiungiTween(tl, R, nodi, inizio = 0, {statoInizialeA = inizio} = {}) {
  const fps = R.fps;
  for (const tr of R.tracce) {
    const bersagli = Array.isArray(nodi[tr.elemento]) ? nodi[tr.elemento] : [nodi[tr.elemento]];
    bersagli.forEach((el, i) => {
      const k = tr.keyframes;
      const ritardo = i * tr.stagger;
      tl.set(el, propsGsap(tr.proprieta, tr.unita, k[0].valore), statoInizialeA);
      for (let j = 1; j < k.length; j++) {
        const da = k[j - 1].frame + ritardo;
        const dur = (k[j].frame - k[j - 1].frame) / fps;
        tl.to(el, {...propsGsap(tr.proprieta, tr.unita, k[j].valore), duration: dur, ease: k[j].easing, immediateRender: false}, inizio + da / fps);
      }
    });
  }
}

/** Parametri della spec presi dalle variabili HyperFrames (solo quelli che la spec dichiara). */
export function parametriDaVariabili(spec, V = {}) {
  const out = {};
  for (const id of Object.keys(spec.parameters)) if (V[id] !== undefined) out[id] = V[id];
  return out;
}

/** Monta una singola tecnica nel clip `clip`, che ne determina l'inizio sulla timeline. */
export async function montaTecnica(tl, spec, V, clip) {
  const R = risolviSpec(spec, parametriDaVariabili(spec, V));
  const nodi = costruisciDom(R, clip);
  await document.fonts.ready;
  aggiungiTween(tl, R, nodi, parseFloat(clip.dataset.start || '0'));
  return R;
}

/**
 * Monta una Motion Recipe: un clip per livello; i segmenti del livello agiscono sullo stesso DOM.
 * Spostare il clip nella timeline di HyperFrames sposta tutti i suoi segmenti (si legge data-start).
 */
export async function montaRicetta(tl, ricetta, specs, radice) {
  const fps = ricetta.canvas.fps;
  for (const l of ricetta.layers) {
    const clip = radice.querySelector(`[data-livello="${l.id}"]`);
    const spostamento = parseFloat(clip.dataset.start) - l.segments[0].start / fps;
    const segmenti = l.segments.map((s) => ({...s, R: risolviSpec(specs[s.technique], s.params || {})}));
    const nodi = costruisciDom(segmenti[0].R, clip);
    segmenti.forEach((s, j) => {
      const inizio = s.start / fps + spostamento;
      // il primo segmento fissa il suo stato iniziale già da t = 0 (elemento nascosto prima dell'entrata)
      aggiungiTween(tl, s.R, nodi, inizio, {statoInizialeA: j === 0 ? 0 : inizio});
    });
  }
  await document.fonts.ready;
}
