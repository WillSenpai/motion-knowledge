// Parola 3D vera che cambia in un'altra (morph di Amin Ameri): ogni posizione ha due lettere solide nello stesso perno
// (anchor a metà spessore). Il perno fa un giro su X: anticipazione all'indietro, accelerazione, e nel fotogramma in cui
// la lettera è di taglio (90°) si spegne la vecchia e si accende la nuova; sovraccarico e assestamento. Durante il giro la
// parola avanza verso la camera e torna. Le due parole sono centrate ognuna per conto suo e possono avere lunghezze diverse.
export default async function costruisci({P, D, w, h, canvas, kit, THREE, lib}) {
  const studio = kit.creaStudio(canvas, {w, h, sfondo: P.background, alone: P.alone, fov: P.fov, ambiente: P.ambiente, contro: P.coloreControluce,
    bloom: P.bagliore > 0 ? {forza: P.bagliore, raggio: 0.4} : null});
  // HDRI per i riflessi del cromo (corso 3DXMentor): lo studio a softbox resta come sfondo e luci
  if (P.hdri > 0) await kit.ambienteHdri(studio, `${lib}/hdri/neon_photostudio_2k.hdr`, {intensita: P.hdri, rotazione: P.rotazioneHdri});
  const {scene} = studio;
  const font = await kit.caricaFont(`${lib}/fonts/archivo-black.typeface.json`);
  const mats = [kit.materiale(P.materiale, P.color), kit.materiale(P.materiale, P.coloreFianco)];
  const opz = {dimensione: P.fontSize, spessore: P.spessore, smusso: P.smusso, segmentiSmusso: 6, faccia: mats[0], fianco: mats[1]};
  const A = kit.testo3d(font, P.parola1, opz), B = kit.testo3d(font, P.parola2, opz);
  const parola = new THREE.Group();
  scene.add(parola);
  // una «posizione» per indice: perno con la lettera vecchia e quella nuova (se esistono); x interpolata fra le due
  const n = Math.max(A.lettere.length, B.lettere.length);
  const posti = [...Array(n).keys()].map((i) => {
    const perno = new THREE.Group(), a = A.lettere[i], b = B.lettere[i];
    for (const L of [a, b]) if (L) { L.perno.position.set(0, 0, 0); L.mesh.position.y = -A.altezza / 2; perno.add(L.perno); }
    parola.add(perno);
    return {perno, a, b, xa: a ? a.x : b.x, xb: b ? b.x : a.x};
  });
  const larghezza = Math.max(A.larghezza, B.larghezza);
  kit.luciStudio(scene, {contro: P.coloreControluce, raggio: larghezza * 0.6});
  kit.ombraContatto(scene, {larghezza: larghezza * 1.2, profondita: P.fontSize * 1.1, y: -A.altezza / 2 - P.smusso - 1});
  const fovV = THREE.MathUtils.degToRad(P.fov), fovH = 2 * Math.atan(Math.tan(fovV / 2) * (w / h));
  const dist = larghezza / 0.8 / 2 / Math.tan(fovH / 2);
  const passo = P.staggerFrames / 30, giro = Math.min(P.durataGiro, D - (n - 1) * passo - 0.1);
  const rad = THREE.MathUtils.degToRad;
  function aggiorna(t) {
    let zMax = 0;
    posti.forEach((p, i) => {
      const t0 = P.inizio + i * passo, k = (t - t0) / giro; // 0..1 dentro il giro di questa lettera
      // 0-0.2 anticipazione (-a), 0.2-0.5 accelera fino a 90° (di taglio), 0.5 cambio, 0.5-0.82 completa fino a +a, poi 0
      let ang;
      if (k <= 0) ang = 0;
      else if (k < 0.2) ang = kit.mix(0, -P.anticipazione, kit.fase(k, 0, 0.2, 'power2.out'));
      else if (k < 0.5) ang = kit.mix(-P.anticipazione, 90, kit.fase(k, 0.2, 0.5, 'power3.in'));
      else if (k < 0.82) ang = kit.mix(-90, P.anticipazione, kit.fase(k, 0.5, 0.82, 'power3.out'));
      else ang = kit.mix(P.anticipazione, 0, kit.fase(k, 0.82, 1, 'power2.inOut'));
      const nuova = k >= 0.5;
      if (p.a) p.a.perno.visible = !nuova;
      if (p.b) p.b.perno.visible = nuova;
      p.perno.rotation.x = rad(ang);
      p.perno.position.x = kit.mix(p.xa, p.xb, kit.fase(k, 0.35, 0.9, 'power2.inOut'));
      // spinta verso la camera durante il giro (veloce → lento, come il 20/80 del tutorial)
      const z = k <= 0 || k >= 1 ? 0 : k < 0.5 ? kit.mix(0, P.spinta, kit.fase(k, 0, 0.5, 'power2.out')) : kit.mix(P.spinta, 0, kit.fase(k, 0.5, 1, 'power2.inOut'));
      p.perno.position.z = z;
      zMax = Math.max(zMax, z);
    });
    // la parola oscilla piano su Y (i riflessi scorrono) e la camera deriva: mai un fotogramma fermo
    const lin = t / D;
    parola.rotation.y = rad(kit.mix(-14, 8, kit.fase(t, 0, D, 'sine.inOut')));
    kit.guarda(studio, [kit.mix(-dist * 0.05, dist * 0.05, lin), dist * 0.07, dist * kit.mix(1.04, 0.97, lin)], [0, 0, 0], kit.mix(-1, 1, lin));
  }
  return {studio, aggiorna};
}
