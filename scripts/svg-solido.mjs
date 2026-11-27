#!/usr/bin/env node
// Silhouette piena di un SVG, pronta per l'estrusione 3D (kit3d.svg3d). Le icone di theSVG sono fatte di tratti e
// maschere, che l'SVGLoader di three non estrude: qui l'SVG si rasterizza (sharp/librsvg applica tratti e maschere),
// si soglia l'alfa e si ritraccia in tracciati pieni con imagetracerjs (Unlicense). Risultato: un SVG con un solo
// colore e i buchi come sotto-tracciati.
//   node motion-knowledge/scripts/svg-solido.mjs <icona-thesvg> [stile=fill]   → stampa l'SVG
//   node motion-knowledge/scripts/svg-solido.mjs --file <icona.svg>
//   import {svgSolido} from './svg-solido.mjs'   → Promise<string>
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const require = createRequire(import.meta.url);
const WS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const sharp = require(path.join(WS, 'node_modules/sharp'));
const ImageTracer = require(path.join(WS, 'node_modules/imagetracerjs/imagetracer_v1.2.6.js'));

export function svgTheSvg(nome, stile = 'fill') {
  return execFileSync('node', [path.join(WS, 'strumenti/thesvg.mjs'), 'estrai', nome, stile, '#000000'], {encoding: 'utf8'});
}

export async function svgSolido(svg, {lato = 1024, soglia = 128, sfocatura = 2.2} = {}) {
  // margine: le icone di theSVG hanno overflow visibile (tratti oltre il viewBox)
  const vb = (svg.match(/viewBox="([^"]+)"/) || [, '0 0 24 24'])[1].split(/[\s,]+/).map(Number);
  const m = Math.max(vb[2], vb[3]) * 0.12;
  const svgM = svg.replace(/viewBox="[^"]+"/, `viewBox="${vb[0] - m} ${vb[1] - m} ${vb[2] + 2 * m} ${vb[3] + 2 * m}"`).replace(/width="[^"]+"/, `width="${lato}"`).replace(/height="[^"]+"/, `height="${lato}"`);
  // sfocatura prima della soglia: il bordo diventa una curva liscia invece di una scala di pixel
  const {data, info} = await sharp(Buffer.from(svgM)).ensureAlpha().blur(sfocatura).raw().toBuffer({resolveWithObject: true});
  const px = new Uint8ClampedArray(info.width * info.height * 4);
  for (let i = 0; i < info.width * info.height; i++) {
    const pieno = data[i * 4 + 3] > soglia;
    px.set(pieno ? [0, 0, 0, 255] : [255, 255, 255, 255], i * 4);
  }
  const out = ImageTracer.imagedataToSVG({width: info.width, height: info.height, data: px},
    {ltres: 1.5, qtres: 1.5, pathomit: 24, rightangleenhance: false, colorsampling: 0, numberofcolors: 2, mincolorratio: 0, colorquantcycles: 1,
      pal: [{r: 0, g: 0, b: 0, a: 255}, {r: 255, g: 255, b: 255, a: 255}], scale: 1, roundcoords: 1, viewbox: true, desc: false});
  // solo i tracciati neri (il pieno); i bianchi sono lo sfondo e i buchi, già inclusi come sotto-tracciati
  const neri = [...out.matchAll(/<path[^>]*fill="rgb\(0,0,0\)"[^>]*d="([^"]+)"[^>]*\/>|<path[^>]*d="([^"]+)"[^>]*fill="rgb\(0,0,0\)"[^>]*\/>/g)].map((x) => x[1] || x[2]);
  if (!neri.length) throw new Error('nessun tracciato pieno trovato');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${info.width} ${info.height}">${neri.map((d) => `<path fill="#000" fill-rule="evenodd" d="${d}"/>`).join('')}</svg>`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2);
  const sorgente = a[0] === '--file' ? fs.readFileSync(a[1], 'utf8') : svgTheSvg(a[0], a[1] || 'fill');
  process.stdout.write(await svgSolido(sorgente));
}
