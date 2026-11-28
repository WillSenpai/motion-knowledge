// Testo 3D vero (Three.js): lettere estruse con smusso, materiale fisico, studio a softbox con pannello a barre dietro
// la camera (le barre scorrono sulle facce), controluce forte, ombra di contatto o pavimento con faro.
// Le lettere arrivano in volo dalla profondità girando su X (anchor a metà spessore), sfalsate; la camera fa un
// avvicinamento, un'orbita o un dolly laterale e non si ferma mai; la parola ruota piano e i riflessi scorrono.
export default async function costruisci({P, D, w, h, canvas, kit, THREE, lib}) {
  const studio = kit.creaStudio(canvas, {w, h, sfondo: P.background, alone: P.pavimento ? 0 : P.alone, fov: P.fov, ambiente: P.ambiente,
    ombre: P.pavimento, contro: P.coloreControluce, bloom: P.bagliore > 0 ? {forza: P.bagliore, raggio: 0.4} : null});
  // HDRI per i riflessi del cromo (corso 3DXMentor): lo studio a softbox resta come sfondo e luci
  if (P.hdri > 0) await kit.ambienteHdri(studio, `${lib}/hdri/neon_photostudio_2k.hdr`, {intensita: P.hdri, rotazione: P.rotazioneHdri});
  const {scene} = studio;
  const font = await kit.caricaFont(`${lib}/fonts/archivo-black.typeface.json`);
  const faccia = kit.materiale(P.materiale, P.color);
  const fianco = kit.materiale(P.materiale, P.coloreFianco);
  const T = kit.testo3d(font, P.text, {dimensione: P.fontSize, spessore: P.spessore, smusso: P.smusso, segmentiSmusso: 6, faccia, fianco, ombre: P.pavimento});
  const parola = new THREE.Group();
  parola.add(T.gruppo);
  scene.add(parola);
  const base = -T.altezza / 2;
  // inquadratura: la riga intera occupa il 78% della larghezza alla distanza di riposo
  const fovV = THREE.MathUtils.degToRad(P.fov), fovH = 2 * Math.atan(Math.tan(fovV / 2) * (w / h));
  const dist = T.larghezza / 0.78 / 2 / Math.tan(fovH / 2);
  kit.luciStudio(scene, {contro: P.coloreControluce, raggio: T.larghezza * 0.6, stile: P.pavimento ? 'faro' : 'titolo'});
  if (P.pavimento) {
    kit.pavimento(scene, {y: base - P.smusso, colore: P.colorePavimento});
    scene.fog = new THREE.Fog(P.background, dist * 1.1, dist * 1.9);
  } else kit.ombraContatto(scene, {larghezza: T.larghezza * 1.25, profondita: P.fontSize * 1.2, y: base - P.smusso - 1});

  const passo = P.staggerFrames / 30;
  const arrivo = Math.min(P.durataArrivo, D * 0.6);
  const rnd = kit.casuale(P.seme);
  const deriva = T.lettere.map(() => [(rnd() - 0.5) * 2, (rnd() - 0.5) * 2]);
  const fineArrivi = (T.lettere.length - 1) * passo + arrivo;
  function aggiorna(t) {
    T.lettere.forEach((L, i) => {
      const t0 = i * passo;
      const u = kit.fase(t, t0, t0 + arrivo, 'expo.out');
      const giro = kit.fase(t, t0, t0 + arrivo * 1.15, 'back.out(1.6)');
      L.perno.visible = t >= t0 - 1e-6;
      L.perno.position.set(L.x + kit.mix(deriva[i][0] * 180, 0, u), base + kit.mix(deriva[i][1] * 260, 0, u), kit.mix(-P.profondita, 0, u));
      L.perno.rotation.set(THREE.MathUtils.degToRad(kit.mix(-P.giro, 0, giro)), THREE.MathUtils.degToRad(kit.mix(deriva[i][0] * 40, 0, u)), 0);
      // dopo l'arrivo ogni lettera respira appena (mai un fotogramma fermo)
      L.perno.position.y += kit.respiro(t, 3, 2.6, i * 0.13) * kit.fase(t, t0 + arrivo, t0 + arrivo + 0.6);
    });
    // la parola ruota piano su Y: le barre del pannello dietro la camera scorrono sulle facce (il «sweep» del cromo)
    const s = kit.fase(t, fineArrivi * 0.5, D, 'power2.inOut');
    parola.rotation.y = THREE.MathUtils.degToRad(kit.mix(-24, 10, s) * P.scorrimentoRiflessi);
    // camera: curva principale più una deriva lineare, così non si ferma mai
    const u = kit.fase(t, 0, D, 'power2.out'), lin = t / D;
    let pos, roll = 0;
    if (P.movimentoCamera === 'orbita') {
      const a = THREE.MathUtils.degToRad(kit.mix(-38, 8, u) + lin * 5);
      pos = [Math.sin(a) * dist, kit.mix(-40, dist * 0.1, u), Math.cos(a) * dist];
    } else if (P.movimentoCamera === 'dolly-laterale') {
      pos = [kit.mix(-T.larghezza * 0.7, T.larghezza * 0.12, u) + lin * 50, kit.mix(dist * 0.02, dist * 0.08, u), dist * kit.mix(0.8, 1.0, u)];
      roll = kit.mix(-5, 1, u);
    } else {
      pos = [kit.mix(-dist * 0.3, dist * 0.06, u), kit.mix(-60, dist * 0.08, u), dist * kit.mix(1.9, 1.0, u) - lin * 40];
      roll = kit.mix(4, 0, u);
    }
    kit.guarda(studio, pos, [0, 0, 0], roll);
  }
  return {studio, aggiorna};
}
