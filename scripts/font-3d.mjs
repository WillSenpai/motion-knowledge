#!/usr/bin/env node
// Converte un TTF/OTF nel formato typeface JSON di three.js (FontLoader → TextGeometry), una volta sola, così il
// browser non deve caricare opentype.js. Logica del TTFLoader di three (r187), solo glifi Latin + simboli usati.
//   node motion-knowledge/scripts/font-3d.mjs <font.ttf> <uscita.typeface.json>
import fs from 'node:fs';
import opentype from 'opentype.js';

const [, , src, out] = process.argv;
if (!src || !out) { console.error('uso: font-3d.mjs <font.ttf> <uscita.typeface.json>'); process.exit(2); }
const buf = fs.readFileSync(src);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
const r = Math.round, scale = 100000 / ((font.unitsPerEm || 2048) * 72);
const glyphs = {};
for (let i = 0; i < font.glyphs.length; i++) {
  const g = font.glyphs.get(i);
  const unicodes = g.unicodes?.length ? g.unicodes : g.unicode !== undefined ? [g.unicode] : [];
  if (!unicodes.length) continue;
  let o = '';
  for (const c of g.path.commands) {
    const t = c.type.toLowerCase() === 'c' ? 'b' : c.type.toLowerCase();
    o += t + ' ';
    if (c.x !== undefined) o += `${r(c.x * scale)} ${r(c.y * scale)} `;
    if (c.x1 !== undefined) o += `${r(c.x1 * scale)} ${r(c.y1 * scale)} `;
    if (c.x2 !== undefined) o += `${r(c.x2 * scale)} ${r(c.y2 * scale)} `;
  }
  const tok = {ha: r(g.advanceWidth * scale), x_min: r((g.xMin ?? 0) * scale), x_max: r((g.xMax ?? 0) * scale), o};
  for (const u of unicodes) glyphs[String.fromCodePoint(u)] = tok;
}
const json = {glyphs, familyName: font.getEnglishName('fullName'), ascender: r(font.ascender * scale), descender: r(font.descender * scale),
  underlinePosition: font.tables.post.underlinePosition, underlineThickness: font.tables.post.underlineThickness,
  boundingBox: {xMin: font.tables.head.xMin, xMax: font.tables.head.xMax, yMin: font.tables.head.yMin, yMax: font.tables.head.yMax}, resolution: 1000};
fs.writeFileSync(out, JSON.stringify(json));
console.log(`${Object.keys(glyphs).length} glifi → ${out}`);
