#!/usr/bin/env node
// Genera progetti HyperFrames dalla MotionSpec (adapter "compilato"):
//   node scripts/build-hyperframes.mjs                → tutto: tecniche (default), varianti dei test, ricette
//   node scripts/build-hyperframes.mjs <slug>         → solo quella tecnica (+ sue varianti)
// Uscite:
//   library/techniques/<slug>/hyperframes/            progetto canonico (parametri = variabili del pannello HyperFrames)
//   build/hyperframes/<slug>--<nome>/                 varianti dei test (stessa spec, default delle variabili diversi)
//   build/hyperframes/recipe--<slug>/                 ricette
// Ogni progetto contiene lib/ con gsap.min.js e i moduli condivisi copiati (non modificarli lì: rigenerare).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {risolviSpec, variabiliHyperframes} from '../runtimes/shared/motionspec.mjs';
import {caricaTutto} from './valida.mjs';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const WORKSPACE = path.resolve(VAULT, '..');
const GSAP = path.join(WORKSPACE, 'node_modules/gsap/dist/gsap.min.js');

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
// Secondi per data-duration/data-start: troncati (non arrotondati) a 6 decimali, appena SOTTO il valore esatto.
// HyperFrames arrotonda per eccesso i fotogrammi: 2.6667 s × 30 = 80,001 → 81 fotogrammi (errore trovato nel
// render della revisione v1); 2.666666 × 30 = 79,99998 → 80.
const sec = (frames, fps) => Math.floor((frames / fps) * 1e6) / 1e6;
const jsonScript = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

function copiaLib(dest) {
  const lib = path.join(dest, 'lib');
  fs.mkdirSync(lib, {recursive: true});
  fs.copyFileSync(GSAP, path.join(lib, 'gsap.min.js'));
  for (const f of ['easing.mjs', 'motionspec.mjs']) fs.copyFileSync(path.join(VAULT, 'runtimes/shared', f), path.join(lib, f));
  const ad = fs.readFileSync(path.join(VAULT, 'runtimes/hyperframes/gsap-adapter.mjs'), 'utf8').replaceAll("'../shared/motionspec.mjs'", "'./motionspec.mjs'");
  fs.writeFileSync(path.join(lib, 'gsap-adapter.mjs'), ad);
}

function pagina({titolo, variabili, w, h, fps, durataSec, corpo, script}) {
  return `<!doctype html>
<!-- GENERATO da motion-knowledge/scripts/build-hyperframes.mjs: modificare la MotionSpec e rigenerare. -->
<html lang="it"${variabili ? ` data-composition-variables="${attr(JSON.stringify(variabili))}"` : ''}>
<head>
<meta charset="utf-8">
<title>${titolo}</title>
<style>
  html, body { margin: 0; background: #000; }
  #root { position: relative; width: ${w}px; height: ${h}px; overflow: hidden; }
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${durataSec}" data-width="${w}" data-height="${h}" data-fps="${fps}">
${corpo}
</div>
<script src="lib/gsap.min.js"></script>
${script}
</body>
</html>
`;
}

export function buildTecnica(spec, dest, params = {}) {
  // le variabili del pannello partono dai parametri della variante
  const variabili = variabiliHyperframes(spec).map((v) => (v.id in params ? {...v, default: params[v.id]} : v));
  const R = risolviSpec(spec, params);
  const durataSec = sec(R.durata, R.fps); // D fotogrammi = D/fps secondi (fotogrammi 0..D-1)
  const corpo = `  <div id="L0" class="clip" data-timeline-label="${attr(spec.name)}" data-start="0" data-duration="${durataSec}" data-track-index="1" style="position:absolute;left:0;top:0;width:${R.larghezza}px;height:${R.altezza}px"></div>`;
  const script = `<script type="application/json" id="motion-spec">${jsonScript(spec)}</script>
<script type="module">
  import {montaTecnica} from './lib/gsap-adapter.mjs';
  const spec = JSON.parse(document.getElementById('motion-spec').textContent);
  const V = (window.__hyperframes && window.__hyperframes.getVariables && window.__hyperframes.getVariables()) || ${jsonScript(params)};
  const tl = gsap.timeline({paused: true});
  await montaTecnica(tl, spec, V, document.getElementById('L0'));
  window.__timelines = window.__timelines || {};
  window.__timelines['main'] = tl;
</script>`;
  fs.mkdirSync(dest, {recursive: true});
  fs.writeFileSync(path.join(dest, 'index.html'), pagina({titolo: spec.name, variabili, w: R.larghezza, h: R.altezza, fps: R.fps, durataSec, corpo, script}));
  copiaLib(dest);
  return dest;
}

export function buildRicetta(ricetta, specs, dest) {
  const {width: w, height: h, fps} = ricetta.canvas;
  const durataSec = sec(ricetta.durationInFrames, fps);
  const corpo = [`  <div id="sfondo" class="clip" data-timeline-label="Sfondo" data-start="0" data-duration="${durataSec}" data-track-index="0" style="position:absolute;inset:0;background:${ricetta.background}"></div>`,
    ...ricetta.layers.map((l, i) => {
      const f0 = l.segments[0].start;
      const ultimo = l.segments[l.segments.length - 1];
      const f1 = Math.min(ultimo.start + risolviSpec(specs[ultimo.technique], ultimo.params || {}).durata, ricetta.durationInFrames);
      return `  <div id="${l.id}" data-livello="${l.id}" class="clip" data-timeline-label="${attr(l.label || l.id)}" data-start="${sec(f0, fps)}" data-duration="${sec(f1 - f0, fps)}" data-track-index="${i + 1}" style="position:absolute;left:0;top:${l.offsetY || 0}px;width:${w}px;height:${h}px"></div>`;
    })].join('\n');
  const usate = Object.fromEntries([...new Set(ricetta.layers.flatMap((l) => l.segments.map((s) => s.technique)))].map((s) => [s, specs[s]]));
  const script = `<script type="application/json" id="motion-recipe">${jsonScript({ricetta, specs: usate})}</script>
<script type="module">
  import {montaRicetta} from './lib/gsap-adapter.mjs';
  const {ricetta, specs} = JSON.parse(document.getElementById('motion-recipe').textContent);
  const tl = gsap.timeline({paused: true});
  await montaRicetta(tl, ricetta, specs, document.getElementById('root'));
  window.__timelines = window.__timelines || {};
  window.__timelines['main'] = tl;
</script>`;
  fs.mkdirSync(dest, {recursive: true});
  fs.writeFileSync(path.join(dest, 'index.html'), pagina({titolo: ricetta.name, variabili: null, w, h, fps, durataSec, corpo, script}));
  copiaLib(dest);
  return dest;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const solo = process.argv[2];
  const {specs, ricette} = caricaTutto();
  const specPerSlug = Object.fromEntries([...specs].map(([k, v]) => [k, v.spec]));
  for (const [slug, {spec, file}] of specs) {
    if (solo && solo !== slug) continue;
    console.log('tecnica  ', path.relative(VAULT, buildTecnica(spec, path.join(path.dirname(file), 'hyperframes'))));
    const tests = path.join(path.dirname(file), 'tests');
    if (fs.existsSync(tests)) for (const f of fs.readdirSync(tests).filter((x) => x.endsWith('.params.json'))) {
      const nome = f.replace('.params.json', '');
      const params = JSON.parse(fs.readFileSync(path.join(tests, f), 'utf8'));
      console.log('variante ', path.relative(VAULT, buildTecnica(spec, path.join(VAULT, 'build/hyperframes', `${slug}--${nome}`), params)));
    }
  }
  if (!solo) for (const [, {ricetta}] of ricette) console.log('ricetta  ', path.relative(VAULT, buildRicetta(ricetta, specPerSlug, path.join(VAULT, 'build/hyperframes', `recipe--${ricetta.slug}`))));
}
