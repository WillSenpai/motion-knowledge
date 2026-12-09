// I5 · scultura cromata con anelli di testo in orbita (ispirazione Zane Hoyer, figura cromata): un nodo di cromo
// riflette lo studio a barre mentre ruota; due nastri di testo (texture su cilindri aperti, inclinati in versi opposti)
// le girano attorno passando davanti e dietro. La parola chiave del nastro passa davanti alla camera al momento giusto.
export default async function scena({w, h, canvas, kit}) {
  const {THREE} = kit;
  const S = kit.creaStudio(canvas, {w, h, sfondo: '#07080c', alone: 0.05, fov: 26, ambiente: 0.75, bloom: {forza: 0.1, raggio: 0.3, soglia: 3.0}});
  kit.luciStudio(S.scene, {raggio: 600});
  const forma = new THREE.Mesh(new THREE.TorusKnotGeometry(150, 48, 400, 64, 2, 3), kit.materiale('cromo'));
  S.scene.add(forma);
  const nastro = (testo, colore, alto) => {
    const cv = document.createElement('canvas'); cv.width = 4096; cv.height = 160;
    const g = cv.getContext('2d'); g.font = '600 104px "Segoe UI", Arial'; g.fillStyle = colore; g.textBaseline = 'middle';
    const pezzo = testo + '   ·   ', lw = g.measureText(pezzo).width;
    for (let x = 0; x < 4096; x += lw) g.fillText(pezzo, x, 84);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = THREE.RepeatWrapping; tx.anisotropy = 8;
    const geo = new THREE.CylinderGeometry(500, 500, alto, 160, 1, true);
    const m = new THREE.Group();
    const davanti = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({map: tx, transparent: true, side: THREE.FrontSide, depthWrite: false}));
    const dietro = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({map: tx, transparent: true, side: THREE.BackSide, depthWrite: false}));
    dietro.renderOrder = -1; m.add(davanti, dietro);
    const gr = new THREE.Group(); gr.add(m); S.scene.add(gr); return {gr, m, davanti, dietro};
  };
  const A = nastro('RISPARMIO  ·  INTERESSI  ·  FUTURO', '#ffffff', 74);
  const B = nastro('IL TUO DENARO LAVORA', '#f2b24a', 60);
  B.m.scale.setScalar(1.18);
  return {studio: S, aggiorna(t) {
    const e = kit.fase(t, 0, 1.4, 'expo.out');
    forma.rotation.set(0.3 + t * 0.18, t * 0.55, 0.15);
    forma.scale.setScalar(kit.mix(0.6, 1, e));
    A.gr.rotation.set(0.32, 0, -0.18); A.m.rotation.y = -t * 0.7;
    B.gr.rotation.set(-0.28, 0, 0.22); B.m.rotation.y = t * 0.5 + 1.2;
    [[A, 0.3], [B, 0.7]].forEach(([N, t0]) => { const o = kit.fase(t, t0, t0 + 0.7, 'sine.out'); N.davanti.material.opacity = o; N.dietro.material.opacity = o * 0.22; });
    const z = kit.mix(3300, 2600, kit.fase(t, 0, 4.5, 'power2.out'));
    kit.guarda(S, [kit.respiro(t, 60, 6), 80 + kit.respiro(t, 30, 5, 0.3), z], [0, 0, 0]);
  }};
}
