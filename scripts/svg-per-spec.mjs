#!/usr/bin/env node
// Prepara un'icona di theSVG (produzione/risorse/svg/thesvg, MIT) come valori di parametro per le spec 3D:
// - silhouette: data URI dell'icona in stile "fill", da usare come mask-image (estrusione, ombre)
// - faccia: data URI dell'icona in uno stile illuminato ("depth", "glass"…) colorata, da usare come background-image
//   node motion-knowledge/scripts/svg-per-spec.mjs <icona> [stileFaccia=depth] [colore=#e8743b]   → JSON {silhouette, faccia}
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../produzione/risorse/svg/thesvg/ui-looks');
const stile = (s) => JSON.parse(fs.readFileSync(path.join(DIR, `${s}.json`), 'utf8'));
// data URI SVG leggibile e sicuro dentro url("…"): si codificano solo i caratteri che lo rompono
export const dataUri = (svg) => 'url("data:image/svg+xml;utf8,' + svg.replace(/"/g, "'").replace(/%/g, '%25').replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E').replace(/\s+/g, ' ') + '")';
export function iconaPerSpec(nome, stileFaccia = 'depth', colore = '#e8743b') {
  const pieno = stile('fill')[nome], faccia = stile(stileFaccia)[nome];
  if (!pieno || !faccia) throw new Error(`icona sconosciuta: ${nome}`);
  // id unici: due icone uguali nella stessa pagina condividerebbero gradienti e maschere
  const unico = (svg, suff) => svg.replace(/id="([^"]+)"/g, `id="$1-${suff}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${suff})`);
  return {silhouette: dataUri(pieno.replaceAll('currentColor', '#000')), faccia: dataUri(unico(faccia.replaceAll('currentColor', colore), 'f'))};
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [nome, s = 'depth', c = '#e8743b'] = process.argv.slice(2);
  if (!nome) { console.error('uso: svg-per-spec.mjs <icona> [stileFaccia] [colore]'); process.exit(2); }
  console.log(JSON.stringify(iconaPerSpec(nome, s, c)));
}
