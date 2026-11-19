// Lettore minimo del frontmatter YAML usato nelle note del vault (nessuna dipendenza).
// Supporta: `chiave: valore`, valori tra virgolette, liste in linea `[a, b]` o JSON, liste a blocchi `- voce`.
// Non supporta oggetti annidati: per questo le note usano chiavi piatte (status_remotion, status_hyperframes).
export function leggiFrontmatter(testo) {
  const m = testo.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const out = {};
  let ultima = null;
  for (const riga of m[1].split(/\r?\n/)) {
    const voce = riga.match(/^\s+-\s+(.*)$/);
    if (voce && ultima) { (out[ultima] = Array.isArray(out[ultima]) ? out[ultima] : []).push(scalare(voce[1])); continue; }
    const kv = riga.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    ultima = kv[1];
    const v = kv[2].trim();
    if (v === '') out[ultima] = [];
    else if (v.startsWith('[')) {
      try { out[ultima] = JSON.parse(v); } catch { out[ultima] = v.slice(1, -1).split(',').map((x) => scalare(x.trim())).filter((x) => x !== ''); }
    } else out[ultima] = scalare(v);
  }
  return out;
}

function scalare(v) {
  if (/^".*"$/.test(v)) { try { return JSON.parse(v); } catch { return v.slice(1, -1); } }
  if (/^'.*'$/.test(v)) return v.slice(1, -1);
  if (v === 'true') return true;
  if (v === 'false') return false;
  return v;
}

/** Link [[...]] presenti sotto ogni titolo di livello 3 (es. ### REQUIRES). */
export function linkPerTitolo(testo) {
  const out = {};
  let corrente = null;
  for (const riga of testo.split(/\r?\n/)) {
    const h = riga.match(/^###\s+([A-Z_]+)\s*$/);
    if (h) { corrente = h[1]; out[corrente] = []; continue; }
    if (/^#{1,2}\s/.test(riga)) corrente = null;
    if (corrente) for (const l of riga.matchAll(/\[\[([^\]|#]+)/g)) out[corrente].push(l[1].trim());
  }
  return out;
}
