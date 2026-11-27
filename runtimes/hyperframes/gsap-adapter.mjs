// Adapter HyperFrames: costruisce il DOM di una MotionSpec risolta e la traduce in tween GSAP
// su una timeline in pausa (seek deterministico, come richiede HyperFrames).
// Gli easing sono funzioni del motore condiviso: GSAP accetta `ease: (t) => ...`, quindi la curva è identica a Remotion.
// Nei progetti generati questo file sta in lib/ accanto a motionspec.mjs ed easing.mjs (import riscritti dal builder).
import {risolviSpec, conPasso, stileBase, trimInCss, statoElemento, statoInCss, clipInCss, ombraInCss, maskInCss, primitiveFiltro, statoFiltro, testoCampionato, rangoStagger} from '../shared/motionspec.mjs';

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
      if (e.type === 'filter') {
        const svgF = document.createElementNS(SVG_NS, 'svg');
        svgF.setAttribute('width', '0'); svgF.setAttribute('height', '0'); svgF.style.position = 'absolute';
        const fl = document.createElementNS(SVG_NS, 'filter');
        for (const [k, v] of Object.entries({id: e.id, x: '-20%', y: '-20%', width: '140%', height: '140%', 'color-interpolation-filters': 'sRGB'})) fl.setAttribute(k, v);
        const prim = primitiveFiltro(e.attributi.tipo, {...e.attributi, ...statoFiltro(R, e.id, 0)}).map(([nome, a, figli]) => {
          const p = document.createElementNS(SVG_NS, nome);
          for (const [k, v] of Object.entries(a)) p.setAttribute(k, String(v));
          for (const [n2, a2] of figli || []) { // primitive annidate (feFuncR… dentro feComponentTransfer)
            const c = document.createElementNS(SVG_NS, n2);
            for (const [k, v] of Object.entries(a2)) c.setAttribute(k, String(v));
            p.appendChild(c);
          }
          fl.appendChild(p); return p;
        });
        svgF.appendChild(fl); host.appendChild(svgF);
        nodi[e.id] = {filtro: true, prim, tipo: e.attributi.tipo, attributi: e.attributi};
        continue;
      }
      if (e.type === 'svg-text') {
        // testo SVG; con attrs.percorso il testo scorre lungo quel tracciato (<textPath>, startOffset in %)
        const {percorso, ...attr} = e.attributi || {};
        const g = document.createElementNS(SVG_NS, 'g');
        const t = document.createElementNS(SVG_NS, 'text');
        t.setAttribute('data-elemento', e.id);
        for (const [k, v] of Object.entries(attr)) t.setAttribute(kebab(k), String(v));
        if (percorso) {
          const defs = document.createElementNS(SVG_NS, 'defs'), p = document.createElementNS(SVG_NS, 'path');
          p.setAttribute('id', `${e.id}-percorso`); p.setAttribute('d', percorso); defs.appendChild(p); g.appendChild(defs);
          const tp = document.createElementNS(SVG_NS, 'textPath');
          tp.setAttribute('href', `#${e.id}-percorso`); tp.textContent = e.testo ?? ''; t.appendChild(tp); t._percorso = tp;
        } else t.textContent = e.testo ?? '';
        g.appendChild(t); host.appendChild(g);
        nodi[e.id] = t;
        continue;
      }
      const svg = e.type === 'svg' || e.type === 'path';
      const el = svg ? document.createElementNS(SVG_NS, e.type) : document.createElement('div');
      el.setAttribute('data-elemento', e.id);
      applicaStile(el, stileBase(e));
      if (svg) {
        // viewBox è sensibile alle maiuscole; gli altri attributi SVG sono in kebab-case (strokeWidth → stroke-width)
        for (const [k, v] of Object.entries(e.attributi || {})) el.setAttribute(k === 'viewBox' ? k : kebab(k), String(v));
        if (e.type === 'path') el.setAttribute('pathLength', '1');
      }
      if (e.type === 'repeater') {
        nodi[e.id] = e.figli.map(() => {
          const c = document.createElement('div');
          applicaStile(c, {position: 'absolute', inset: 0, margin: 'auto', ...e.stileFiglio});
          if (e.testo !== undefined) c.textContent = e.testo; // ogni copia può portare un testo (banner che si ripete)
          el.appendChild(c);
          return c;
        });
      } else if (e.type === 'text-split') {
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
function propsGsap(proprieta, unita, v, tr = {}) {
  switch (proprieta) {
    case 'translateZ': return {z: v};
    case 'mask': return {maskImage: maskInCss(v, false), webkitMaskImage: maskInCss(v, false)};
    case 'maskInv': return {maskImage: maskInCss(v, true), webkitMaskImage: maskInCss(v, true)};
    case 'width': return {width: v};
    case 'height': return {height: v};
    case 'radius': return {borderRadius: v};
    case 'bgPos': return {backgroundPosition: `${v[0]}% ${v[1]}%`};
    case 'clipCircle': return {clipPath: `circle(${v[0]}% at ${v[1]}% ${v[2]}%)`};
    case 'rotateX': return {rotationX: v};
    case 'rotateY': return {rotationY: v};
    case 'scaleX': return {scaleX: v};
    case 'scaleY': return {scaleY: v};
    case 'clip': return {clipPath: clipInCss(v)};
    case 'color': return {color: v};
    case 'background': return {backgroundColor: v};
    case 'shadow': return {filter: ombraInCss(v, tr.coloreOmbra || '#000000')};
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
      const ritardo = rangoStagger(tr, i) * tr.stagger;
      const c = i - (tr.centroPasso || 0);
      const props = (kk) => propsGsap(tr.proprieta, tr.unita, conPasso(conPasso(kk.valore, kk.passo, c), tr.passo, c), tr);
      tl.set(el, props(k[0]), statoInizialeA);
      for (let j = 1; j < k.length; j++) {
        const da = k[j - 1].frame + ritardo;
        const dur = (k[j].frame - k[j - 1].frame) / fps;
        // fromTo, non to: il valore di partenza è quello del keyframe precedente, non quello letto al primo render
        // (con seek fuori ordine un `to` registrava un punto di partenza sbagliato: random-flicker-reveal restava semitrasparente)
        tl.fromTo(el, props(k[j - 1]), {...props(k[j]), duration: dur, ease: k[j].easing, immediateRender: false}, inizio + da / fps - (dur === 0 ? 1e-4 : 0));
        // scatto (durata zero): anticipato di 0,1 ms così al seek esatto del fotogramma è già applicato, come in Remotion (vince l'ultimo keyframe)
      }
    });
  }
}

/**
 * Modalità campionatore: per le spec che GSAP non sa esprimere come tween (wiggle, posterize, morph, blur+ombra),
 * a ogni seek di HyperFrames (evento hf-seek, tempo in secondi) si calcola lo stato con lo stesso codice di Remotion.
 * `segmenti`: [{R, inizio (s)}] sullo stesso DOM; vale l'ultimo iniziato, prima del primo il suo fotogramma 0.
 */
export function campionatore(segmenti, nodi) {
  const disegna = (t) => {
    const attivi = segmenti.filter((s) => s.inizio <= t + 1e-9);
    const seg = attivi.length ? attivi[attivi.length - 1] : segmenti[0];
    const f = Math.max(0, (t - seg.inizio) * seg.R.fps);
    for (const e of seg.R.elementi) {
      const n = nodi[e.id];
      if (Array.isArray(n)) n.forEach((x, i) => Object.assign(x.style, statoInCss(statoElemento(seg.R, e.id, f, i))));
      else if (n?.filtro) {
        // filtro SVG: riscrive gli attributi delle primitive con i valori del fotogramma (stesso codice di Remotion)
        primitiveFiltro(n.tipo, {...n.attributi, ...statoFiltro(seg.R, e.id, f)}).forEach(([, a], j) => {
          for (const [k, v] of Object.entries(a)) n.prim[j].setAttribute(k, String(v));
        });
      } else if (n) {
        const st = statoElemento(seg.R, e.id, f);
        Object.assign(n.style, statoInCss(st));
        if (st.chars || st.counter) n.textContent = testoCampionato(e, st, (st.chars || st.counter).formato);
        if (st.d) n.setAttribute('d', st.d.valore); // morph: valore già interpolato dal motore condiviso
        if (st.startOffset && n._percorso) n._percorso.setAttribute('startOffset', `${st.startOffset.valore}%`); // testo lungo un tracciato
      }
    }
  };
  window.addEventListener('hf-seek', (ev) => disegna(ev.detail.time));
  disegna(0);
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
  const inizio = parseFloat(clip.dataset.start || '0');
  if (R.campionatore) { campionatore([{R, inizio}], nodi); tl.to({}, {duration: R.durata / R.fps}, inizio); }
  else aggiungiTween(tl, R, nodi, inizio);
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
    if (segmenti.some((s) => s.R.campionatore)) {
      campionatore(segmenti.map((s) => ({R: s.R, inizio: s.start / fps + spostamento})), nodi);
      continue;
    }
    segmenti.forEach((s, j) => {
      const inizio = s.start / fps + spostamento;
      // il primo segmento fissa il suo stato iniziale già da t = 0 (elemento nascosto prima dell'entrata)
      aggiungiTween(tl, s.R, nodi, inizio, {statoInizialeA: j === 0 ? 0 : inizio});
    });
  }
  tl.to({}, {duration: ricetta.durationInFrames / fps}, 0); // la timeline copre tutta la ricetta anche se un livello è campionato
  await document.fonts.ready;
}
