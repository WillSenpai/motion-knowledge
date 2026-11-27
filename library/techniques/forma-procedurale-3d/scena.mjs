// Forma 3D creata da zero (nessun SVG né modello): nodo toroidale, blob che si deforma, vaso torneato da un profilo o
// cristallo sfaccettato, con materiale fisico nello studio a softbox. Entra crescendo e girando, poi ruota lenta e
// continua (i riflessi scorrono); il blob si deforma con un rumore che dipende solo da t (deterministico).
export default async function costruisci({P, D, w, h, canvas, kit, THREE}) {
  const studio = kit.creaStudio(canvas, {w, h, sfondo: P.background, alone: P.alone, fov: P.fov, ambiente: P.ambiente, contro: P.coloreControluce,
    bloom: P.bagliore > 0 ? {forza: P.bagliore, raggio: 0.4} : null});
  const {scene} = studio;
  const R = P.dimensione / 2;
  let geo;
  if (P.forma === 'nodo') geo = new THREE.TorusKnotGeometry(R * 0.62, R * 0.2, 320, 48, P.p, P.q);
  else if (P.forma === 'vaso') {
    // profilo (raggio, altezza) torneato attorno a Y, come un oggetto al tornio
    const prof = [];
    for (let i = 0; i <= 40; i++) { const y = i / 40; prof.push(new THREE.Vector2(R * (0.18 + 0.42 * Math.sin(Math.PI * (y * 0.85 + 0.1)) ** 1.6 + 0.08 * Math.sin(y * Math.PI * 4)), (y - 0.5) * R * 2.1)); }
    geo = new THREE.LatheGeometry(prof, 128);
  } else if (P.forma === 'cristallo') geo = new THREE.IcosahedronGeometry(R * 0.9, 1);
  else geo = new THREE.IcosahedronGeometry(R * 0.82, 48);
  const mat = kit.materiale(P.materiale, P.color, P.forma === 'cristallo' ? {flatShading: true} : {});
  if (P.forma === 'vaso') mat.side = THREE.DoubleSide;
  const mesh = new THREE.Mesh(geo, mat);
  const perno = new THREE.Group();
  perno.add(mesh);
  scene.add(perno);
  kit.luciStudio(scene, {contro: P.coloreControluce, raggio: R * 1.2});
  const ombra = kit.ombraContatto(scene, {larghezza: R * 2.4, profondita: R * 1.1, y: -R * 1.25});
  // blob: posizioni originali, deformate lungo la normale da un rumore liscio (somma di seni in 3D) funzione di t
  const pos = geo.attributes.position, orig = Float32Array.from(pos.array);
  const rumore = (x, y, z, t) => Math.sin(x * 2.1 + t * 1.3) * Math.sin(y * 2.7 - t * 1.1) * Math.sin(z * 1.9 + t * 0.9) + 0.5 * Math.sin(x * 4.3 - t * 1.7 + y * 3.1) * Math.sin(z * 3.7 + t * 1.2);
  const v = new THREE.Vector3();
  function deforma(t) {
    for (let i = 0; i < pos.count; i++) {
      v.set(orig[i * 3], orig[i * 3 + 1], orig[i * 3 + 2]);
      const n = v.clone().normalize();
      const k = 1 + P.deformazione * rumore(n.x * 1.3, n.y * 1.3, n.z * 1.3, t * P.velocita);
      pos.setXYZ(i, v.x * k, v.y * k, v.z * k);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
  }
  const fovV = THREE.MathUtils.degToRad(P.fov), fovH = 2 * Math.atan(Math.tan(fovV / 2) * (w / h));
  const dist = Math.max(R * 2.2 / 0.62 / 2 / Math.tan(fovV / 2), R * 2.2 / 0.78 / 2 / Math.tan(fovH / 2));
  const rad = THREE.MathUtils.degToRad;
  function aggiorna(t) {
    if (P.forma === 'blob') deforma(t);
    const u = kit.fase(t, 0, P.durataArrivo, 'expo.out');
    perno.scale.setScalar(kit.mix(0.2, 1, kit.fase(t, 0, P.durataArrivo * 0.8, 'back.out(1.5)')));
    perno.rotation.set(rad(kit.mix(50, 14, u) + kit.respiro(t, 4, 3.3)), rad(kit.mix(-180, 0, u) + t * P.rotazione), rad(kit.respiro(t, 3, 4.1, 0.4)));
    perno.position.y = kit.respiro(t, R * 0.05, 2.9, 0.2) * kit.fase(t, P.durataArrivo * 0.6, P.durataArrivo + 0.5);
    ombra.material.opacity = kit.fase(t, 0, P.durataArrivo * 0.6);
    const lin = t / D;
    kit.guarda(studio, [kit.mix(-dist * 0.06, dist * 0.06, lin), dist * 0.08, dist * kit.mix(1.05, 0.97, lin)], [0, 0, 0], kit.mix(-1, 1, lin));
  }
  return {studio, aggiorna};
}
