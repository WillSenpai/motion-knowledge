#!/usr/bin/env node
// Rigenera la sezione «Tecniche» e «Ricette» del README dal index.json (0 token): con centinaia di tecniche la tabella a mano non regge.
//   node motion-knowledge/scripts/aggiorna-readme.mjs
// Sostituisce tutto ciò che sta fra i marcatori <!-- tecniche:inizio --> e <!-- tecniche:fine -->; il resto del README resta com'è.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const index = JSON.parse(fs.readFileSync(path.join(VAULT, 'index.json'), 'utf8'));
const sigla = {not_implemented: '—', discovered: 'disc.', analyzed: 'anal.', prototyped: 'proto', implemented: 'impl.', validated: 'valid.', production_ready: 'prod.', deprecated: 'dep.'};
const tecniche = index.voci.filter((v) => v.type === 'technique');
const perCat = {};
for (const v of tecniche) (perCat[v.category] ||= []).push(v);
const righe = [`${tecniche.length} tecniche in ${Object.keys(perCat).length} categorie. Stato: R = Remotion, H = HyperFrames (impl. = implementata, valid. = fogli guardati e motori a confronto, proto = approssimata o con divario aperto, — = non implementata, rif. = voce di riferimento).`, ''];
for (const [cat, vs] of Object.entries(perCat).sort((a, b) => b[1].length - a[1].length)) {
  righe.push(`### ${cat} (${vs.length})`);
  for (const v of vs.sort((a, b) => a.id.localeCompare(b.id))) righe.push(`- ${v.id} [[${v.slug}]] · R ${sigla[v.status_remotion] || '?'} · H ${sigla[v.status_hyperframes] || '?'}${v.reference_only ? ' · rif.' : ''}`);
  righe.push('');
}
const ricette = index.voci.filter((v) => v.type === 'recipe');
righe.push(`### Ricette (${ricette.length})`, ...ricette.map((v) => `- [[${v.slug}]] · R ${sigla[v.status_remotion] || '?'} · H ${sigla[v.status_hyperframes] || '?'}`));
const f = path.join(VAULT, 'README.md');
let s = fs.readFileSync(f, 'utf8');
const blocco = `<!-- tecniche:inizio -->\n${righe.join('\n')}\n<!-- tecniche:fine -->`;
if (s.includes('<!-- tecniche:inizio -->')) s = s.replace(/<!-- tecniche:inizio -->[\s\S]*<!-- tecniche:fine -->/, blocco);
else s = s.replace(/## Tecniche[\s\S]*?(?=\n## (?!Tecniche)|$)/, `## Tecniche\n${blocco}\n`);
fs.writeFileSync(f, s);
console.log(`README: ${tecniche.length} tecniche, ${ricette.length} ricette`);
