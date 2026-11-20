#!/usr/bin/env node
// Fase 4c: unisce i cataloghi per famiglia (catalogo-*.json) in catalogo.json, con controlli (0 token).
//   node motion-knowledge/scripts/fonti/unisci-catalogo.mjs fonti/bart-vfx
// Controlla: ogni tecnica Txxxx assegnata a una e una sola voce, slug unici (le voci con lo stesso slug in famiglie
// diverse vengono fuse). Aggrega per voce: video sorgente con minuti, passi AE, valori, frequenza nel canale.
// Scrive anche la nota Obsidian fonti/<fonte>.md (mappa video → voci) e il fabbisogno di capacità del motore.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const VAULT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const DIR = path.resolve(VAULT, process.argv[2] || 'fonti/bart-vfx');
const NOME_FONTE = path.basename(DIR);
const tecniche = JSON.parse(fs.readFileSync(path.join(DIR, 'tecniche.json'), 'utf8'));
const perId = new Map(tecniche.map((t) => [t.id, t]));
const ESITI = ['nuova', 'variante', 'esistente', 'principio', 'non-implementabile'];

const voci = new Map(), assegnate = new Map(), problemi = [];
for (const f of fs.readdirSync(DIR).filter((x) => /^catalogo-.+\.json$/.test(x))) {
  let arr;
  try { arr = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); } catch (e) { problemi.push(`${f}: JSON non valido (${e.message})`); continue; }
  for (const v of arr) {
    if (!ESITI.includes(v.esito)) problemi.push(`${f}: ${v.slug} esito "${v.esito}" non valido`);
    for (const id of v.membri || []) {
      if (!perId.has(id)) { problemi.push(`${f}: ${v.slug} contiene ${id} inesistente`); continue; }
      if (assegnate.has(id)) { problemi.push(`${id} in due voci: ${assegnate.get(id)} e ${v.slug} (tengo la prima)`); continue; }
      assegnate.set(id, v.slug);
    }
    const membri = (v.membri || []).filter((id) => assegnate.get(id) === v.slug);
    if (voci.has(v.slug)) { // stesso slug da due famiglie: fondi
      const w = voci.get(v.slug);
      w.membri.push(...membri); w.capacita = [...new Set([...w.capacita, ...(v.capacita || [])])];
    } else voci.set(v.slug, {...v, capacita: v.capacita || [], membri});
  }
}
const mancanti = tecniche.filter((t) => !assegnate.has(t.id));
if (mancanti.length) problemi.push(`${mancanti.length} tecniche non assegnate: ${mancanti.slice(0, 15).map((t) => t.id).join(', ')}${mancanti.length > 15 ? '…' : ''}`);

// aggregazione per voce
const sec = (m) => String(m || '0:00').split(':').reduce((a, x) => a * 60 + Number(x), 0);
const catalogo = [...voci.values()].filter((v) => v.membri.length).map((v) => {
  const ms = v.membri.map((id) => perId.get(id));
  const videos = [...new Set(ms.map((m) => m.video))];
  return {
    slug: v.slug, nome: v.nome, categoria: v.categoria, esito: v.esito, rif: v.rif || null, motivo: v.motivo || null,
    capacita: v.capacita, sintesi: v.sintesi, frequenza: videos.length, tecniche: v.membri.length,
    fonti: ms.map((m) => ({id: m.id, video: m.video, titolo: m.titolo, minuti: m.minuti, url: `https://www.youtube.com/watch?v=${m.video}&t=${sec(m.minuti?.[0])}s`, verifica: !!m.serve_verifica_visiva})),
    passi_ae: [...new Set(ms.flatMap((m) => m.passi_ae || []))].slice(0, 25),
    valori: Object.assign({}, ...ms.map((m) => m.valori || {})),
  };
}).sort((a, b) => b.frequenza - a.frequenza || b.tecniche - a.tecniche);
fs.writeFileSync(path.join(DIR, 'catalogo.json'), JSON.stringify(catalogo, null, 1));

// riepilogo
const perEsito = {};
for (const v of catalogo) perEsito[v.esito] = (perEsito[v.esito] || 0) + 1;
const fabbisogno = {};
for (const v of catalogo.filter((x) => ['nuova', 'variante'].includes(x.esito))) for (const c of v.capacita) fabbisogno[c] = (fabbisogno[c] || 0) + v.frequenza;
console.log(`catalogo: ${catalogo.length} voci da ${tecniche.length} tecniche`, perEsito);
console.log('capacità richieste (nuove + varianti, pesate per numero di video):', Object.entries(fabbisogno).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(', '));
for (const p of problemi.slice(0, 20)) console.log(`  ! ${p}`);
if (problemi.length > 20) console.log(`  ! … altri ${problemi.length - 20}`);

// nota Obsidian della fonte: mappa video → voci
const perVideo = {};
for (const v of catalogo) for (const f of v.fonti) (perVideo[f.video] ||= {titolo: f.titolo, voci: new Set()}).voci.add(v.slug);
const libreria = new Set(fs.readdirSync(path.join(VAULT, 'techniques')).map((f) => f.replace(/\.md$/, '')));
const link = (s) => (libreria.has(s) ? `[[${s}]]` : `\`${s}\``);
const md = [`---\ntype: fonte\nslug: ${NOME_FONTE}\nupdated: ${new Date().toISOString().slice(0, 10)}\n---`, `# Fonte: ${NOME_FONTE}`, '',
  `## Ricerca · fonte canale tutorial ${NOME_FONTE} after effects`, '',
  `${Object.keys(perVideo).length} video, ${tecniche.length} tecniche estratte, ${catalogo.length} voci nel catalogo (${Object.entries(perEsito).map(([k, n]) => `${k} ${n}`).join(', ')}).`,
  'Le voci già in libreria sono collegate con [[link]]; le altre sono in `catalogo.json`, con fonti e minuti.', '',
  '## Voci più frequenti', ...catalogo.slice(0, 40).map((v) => `- ${link(v.slug)} (${v.esito}, ${v.frequenza} video): ${v.sintesi || ''}`), '',
  '## Video → voci', ...Object.entries(perVideo).map(([id, x]) => `- [${x.titolo}](https://www.youtube.com/watch?v=${id}): ${[...x.voci].map(link).join(', ')}`)].join('\n');
fs.writeFileSync(path.join(VAULT, 'fonti', `${NOME_FONTE}.md`), md + '\n');
process.exitCode = problemi.length ? 1 : 0;
