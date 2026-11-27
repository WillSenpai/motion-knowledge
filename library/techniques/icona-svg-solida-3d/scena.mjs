// Icona SVG solida in 3D vero: la silhouette (svg-solido.mjs, da theSVG) diventa un solido estruso con smusso e materiale
// fisico nello studio a softbox. Entra girando su Y (coda lunga, come lo spin delle lettere estruse di Amin Ameri) con
// un'inclinazione su X, si assesta di tre quarti e poi fluttua e oscilla piano: i riflessi scorrono, mai un fotogramma fermo.
export default async function costruisci({P, D, w, h, canvas, kit, THREE}) {
  const studio = kit.creaStudio(canvas, {w, h, sfondo: P.background, alone: P.alone, fov: P.fov, ambiente: P.ambiente, contro: P.coloreControluce,
    bloom: P.bagliore > 0 ? {forza: P.bagliore, raggio: 0.4} : null});
  const {scene} = studio;
  const forma = kit.svg3d(P.svg, {dimensione: P.dimensione, spessore: P.spessore, smusso: P.smusso, faccia: kit.materiale(P.materiale, P.color), fianco: kit.materiale(P.materiale, P.coloreFianco)});
  const perno = new THREE.Group();
  perno.add(forma.gruppo);
  scene.add(perno);
  kit.luciStudio(scene, {contro: P.coloreControluce, raggio: P.dimensione * 0.6});
  const terra = -forma.altezza / 2 - P.dimensione * 0.18;
  const ombra = kit.ombraContatto(scene, {larghezza: P.dimensione * 1.1, profondita: P.dimensione * 0.5, y: terra});
  const fovV = THREE.MathUtils.degToRad(P.fov);
  // distanza: l'icona occupa `inquadratura` dell'altezza, ma mai più del 72% della larghezza (verticale 9:16)
  const fovH = 2 * Math.atan(Math.tan(fovV / 2) * (w / h));
  const dist = Math.max(forma.altezza / P.inquadratura / 2 / Math.tan(fovV / 2), forma.larghezza / 0.72 / 2 / Math.tan(fovH / 2));
  const arrivo = Math.min(P.durataArrivo, D * 0.7);
  function aggiorna(t) {
    const u = kit.fase(t, 0, arrivo, P.easingArrivo);
    const ux = kit.fase(t, 0, arrivo * 0.8, 'power3.out');
    const dopo = kit.fase(t, arrivo * 0.7, arrivo * 0.7 + 0.8, 'sine.inOut');
    // giro su Y fino all'angolo di riposo (tre quarti: si vede il fianco), poi oscillazione lenta
    perno.rotation.y = THREE.MathUtils.degToRad(kit.mix(P.giroY, P.restoY, u) + kit.respiro(t, P.oscillazione, 3.4) * dopo);
    perno.rotation.x = THREE.MathUtils.degToRad(kit.mix(P.giroX, -6, ux) + kit.respiro(t, 3, 2.7, 0.3) * dopo);
    perno.rotation.z = THREE.MathUtils.degToRad(kit.respiro(t, 2.5, 4.1, 0.6) * dopo);
    const s = kit.mix(0.4, 1, kit.fase(t, 0, arrivo * 0.75, 'back.out(1.4)'));
    perno.scale.setScalar(s);
    const su = kit.respiro(t, P.fluttuazione, 2.8, 0.15) * dopo + P.fluttuazione * 0.4 * dopo;
    perno.position.y = su;
    ombra.scale.set(s * (1 - su / (P.dimensione * 1.5)), 1, 1);
    ombra.material.opacity = kit.mix(0.3, 1, s) * (1 - su / (P.dimensione * 0.8));
    // camera: avvicinamento lento continuo, leggero dall'alto
    const lin = t / D;
    kit.guarda(studio, [kit.mix(-dist * 0.08, dist * 0.06, lin), dist * 0.1, dist * kit.mix(1.08, 0.98, kit.fase(t, 0, D, 'power1.out'))], [0, 0, 0], kit.mix(-1.5, 0.8, lin));
  }
  return {studio, aggiorna};
}
