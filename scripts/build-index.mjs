#!/usr/bin/env node
// Costruisce motion-knowledge/index.json: l'indice strutturato supplementare.
// Contiene ciò che Graphify (modalità senza LLM) non estrae: frontmatter, stati per motore, relazioni TIPIZZATE,
// file collegati (spec, composizioni Remotion, progetti HyperFrames, test, anteprime). È anche la base della
// ricerca di riserva (scripts/cerca.mjs) quando Graphify non è disponibile.
//   node motion-knowledge/scripts/build-index.mjs
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {leggiFrontmatter, linkPerTitolo} from './frontmatter.mjs';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p) => path.relative(VAULT, p).split(path.sep).join('/');
const STATI = ['not_implemented', 'discovered', 'analyzed', 'prototyped', 'implemented', 'validated', 'production_ready', 'deprecated'];
const TIPI = {requires: 'REQUIRES', related: 'RELATED_TO', composable_with: 'COMPOSABLE_WITH', alternative_to: 'ALTERNATIVE_TO', derived_from: 'DERIVED_FROM', replaced_by: 'REPLACED_BY', techniques: 'COMPOSED_OF'};

const voci = [], avvisi = [];
for (const [cartella, tipo] of [['techniques', 'technique'], ['knowledge', 'knowledge'], ['knowledge/copy-voice', 'knowledge'], ['recipes', 'recipe']]) {
  const dir = path.join(VAULT, cartella);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md'))) {
    const testo = fs.readFileSync(path.join(dir, f), 'utf8');
    const fm = leggiFrontmatter(testo);
    const slug = fm.slug || f.replace(/\.md$/, '');
    if (slug !== f.replace(/\.md$/, '')) avvisi.push(`${cartella}/${f}: slug "${slug}" diverso dal nome del file (i [[link]] non si risolverebbero)`);
    const v = {
      id: fm.id, slug, name: fm.name || slug, type: fm.type || tipo, category: fm.category || '',
      status_remotion: fm.status_remotion || null, status_hyperframes: fm.status_hyperframes || null,
      reference_only: fm.reference_only === true, version: fm.version || null,
      keywords: fm.keywords || [], tags: fm.tags || [], note: `${cartella}/${f}`, updated: fm.updated || null,
      relazioni: {}, file: {},
    };
    for (const [k, t] of Object.entries(TIPI)) if (Array.isArray(fm[k]) && fm[k].length) v.relazioni[t] = fm[k];
    for (const s of ['status_remotion', 'status_hyperframes']) if (v[s] && !STATI.includes(v[s])) avvisi.push(`${v.note}: ${s} "${v[s]}" non è uno stato valido`);
    // coerenza frontmatter ↔ titoli ### TIPO con [[link]] (quelli letti da Graphify)
    const link = linkPerTitolo(testo);
    for (const [t, dest] of Object.entries(v.relazioni)) for (const d of dest) if (!(link[t] || []).includes(d)) avvisi.push(`${v.note}: ${t} → ${d} è nel frontmatter ma non sotto "### ${t}"`);
    // file collegati
    const lib = path.join(VAULT, 'library/techniques', slug);
    if (tipo === 'technique' && fs.existsSync(lib)) {
      const spec = path.join(lib, 'motion-spec.json');
      if (fs.existsSync(spec)) v.file.spec = rel(spec);
      const tests = path.join(lib, 'tests');
      const varianti = fs.existsSync(tests) ? fs.readdirSync(tests).filter((x) => x.endsWith('.params.json')).map((x) => x.replace('.params.json', '')) : [];
      v.file.remotion = {entry: 'runtimes/remotion/index.tsx', composizioni: [slug, ...varianti.map((x) => `${slug}--${x}`)]};
      if (fs.existsSync(path.join(lib, 'hyperframes/index.html'))) v.file.hyperframes = rel(path.join(lib, 'hyperframes'));
      v.file.test = varianti.map((x) => rel(path.join(tests, `${x}.params.json`)));
      const prev = path.join(lib, 'previews');
      if (fs.existsSync(prev)) v.file.anteprime = fs.readdirSync(prev).map((x) => rel(path.join(prev, x, 'foglio.jpg'))).filter((x) => fs.existsSync(path.join(VAULT, x)));
      v.relazioni.IMPLEMENTED_IN = [v.status_remotion && v.status_remotion !== 'not_implemented' && 'remotion', v.status_hyperframes && v.status_hyperframes !== 'not_implemented' && 'hyperframes'].filter(Boolean);
      v.relazioni.VALIDATED_BY = ['tests/libreria.test.mjs', ...(v.file.anteprime || []).map((a) => a.replace('foglio.jpg', 'confronto.json'))];
    }
    if (tipo === 'technique' && v.reference_only) {
      const m = testo.match(/produzione\/preset-motion\/([\w-]+)\//);
      if (m) v.file.preset = `../produzione/preset-motion/${m[1]}/`;
      v.relazioni.IMPLEMENTED_IN = ['hyperframes'];
    }
    if (tipo === 'recipe') {
      const j = path.join(dir, `${slug}.recipe.json`);
      if (fs.existsSync(j)) v.file.ricetta = rel(j);
      v.file.remotion = {entry: 'runtimes/remotion/index.tsx', composizioni: [`recipe--${slug}`]};
      v.file.hyperframes = `build/hyperframes/recipe--${slug}`;
      const a = path.join(VAULT, 'recipes/previews', slug, 'foglio.jpg');
      if (fs.existsSync(a)) v.file.anteprime = [rel(a)];
    }
    voci.push(v);
  }
}
// destinazioni delle relazioni esistenti?
const slugs = new Set(voci.map((v) => v.slug));
for (const v of voci) for (const [t, dest] of Object.entries(v.relazioni)) {
  if (['IMPLEMENTED_IN', 'VALIDATED_BY'].includes(t)) continue;
  for (const d of dest) if (!slugs.has(d)) avvisi.push(`${v.note}: ${t} → "${d}" non esiste nel vault`);
}
const ids = voci.map((v) => v.id).filter(Boolean);
for (const id of new Set(ids)) if (ids.filter((x) => x === id).length > 1) avvisi.push(`id duplicato: ${id}`);

const relazioni = voci.flatMap((v) => Object.entries(v.relazioni).flatMap(([t, dest]) => dest.map((d) => ({da: v.slug, tipo: t, a: d}))));
fs.writeFileSync(path.join(VAULT, 'index.json'), JSON.stringify({generato: new Date().toISOString(), schema: 'motion-knowledge-index/1', voci, relazioni}, null, 2));
console.log(`index.json: ${voci.length} voci, ${relazioni.length} relazioni`);
for (const a of avvisi) console.log(`  ! ${a}`);
process.exitCode = avvisi.length ? 1 : 0;
