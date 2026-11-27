// Corridoio cinematografico in 3D vero (SonduckFilm): due file di colonne ripetute ogni `passo` in Z con altezze casuali,
// pavimento, sole basso in fondo che proietta ombre lunghe verso la camera, raggi volumetrici (piano additivo con raggi
// radiali sempre rivolto alla camera, come il CC Radial Fast Blur in Screen), nebbia, luci pratiche colorate sul
// pavimento (punti emissivi + point light con fall-off) e dolly grandangolare in avanti con rollio leggero.
export default async function costruisci({P, D, w, h, canvas, kit, THREE}) {
  const studio = kit.creaStudio(canvas, {w, h, sfondo: P.background, alone: 0, fov: P.fov, ambiente: 0.12, ombre: true, tipoAmbiente: 'stanza',
    bloom: {forza: P.bagliore, raggio: 0.55, soglia: 1.1}});
  const {scene, camera} = studio;
  const lunghezza = P.colonne * P.passo;
  scene.fog = new THREE.FogExp2(P.coloreNebbia, P.nebbia / 1000);
  const rnd = kit.casuale(P.seme);
  // pavimento
  const pav = new THREE.Mesh(new THREE.PlaneGeometry(P.larghezza * 6, lunghezza + 6000), new THREE.MeshStandardMaterial({color: P.colorePavimento, roughness: 0.82, metalness: 0.05}));
  pav.rotation.x = -Math.PI / 2;
  pav.position.z = -lunghezza / 2;
  pav.receiveShadow = true;
  scene.add(pav);
  // colonne (InstancedMesh: una sola chiamata di disegno)
  const geo = new THREE.BoxGeometry(1, 1, 1);
  geo.translate(0, 0.5, 0);
  const col = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({color: P.coloreColonne, roughness: 0.7, metalness: 0.05}), P.colonne * 2);
  col.castShadow = col.receiveShadow = true;
  const m = new THREE.Matrix4();
  for (let i = 0; i < P.colonne; i++) for (const lato of [-1, 1]) {
    const alt = P.altezza * (0.55 + rnd() * 0.9), lar = P.spessoreColonne * (0.8 + rnd() * 0.5);
    m.compose(new THREE.Vector3(lato * (P.larghezza / 2 + lar / 2), 0, -i * P.passo), new THREE.Quaternion(), new THREE.Vector3(lar, alt, lar * (0.7 + rnd() * 0.6)));
    col.setMatrixAt(i * 2 + (lato > 0 ? 1 : 0), m);
  }
  scene.add(col);
  // sole: luce direzionale bassa dal fondo (ombre lunghe verso la camera) + disco e raggi additivi
  const zSole = -lunghezza - 1500;
  const sole = new THREE.DirectionalLight(P.coloreSole, P.intensitaSole);
  sole.position.set(0, P.altezza * 0.55, zSole);
  sole.target.position.set(0, 0, 0);
  sole.castShadow = true;
  sole.shadow.mapSize.set(2048, 2048);
  Object.assign(sole.shadow.camera, {left: -P.larghezza * 2, right: P.larghezza * 2, top: P.altezza * 2, bottom: -P.altezza * 2, near: 100, far: lunghezza + 4000});
  sole.shadow.bias = -0.0005;
  scene.add(sole, sole.target, new THREE.HemisphereLight(P.coloreNebbia, '#050505', 0.14));
  const tex = (disegna) => { const c = document.createElement('canvas'); c.width = c.height = 512; disegna(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const disco = tex((g) => { const r = g.createRadialGradient(256, 256, 0, 256, 256, 256); r.addColorStop(0, '#ffffff'); r.addColorStop(0.08, P.coloreSole); r.addColorStop(0.35, 'rgba(255,140,60,0.25)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 512, 512); });
  const raggi = tex((g) => {
    g.translate(256, 256);
    const r2 = kit.casuale(P.seme + 1);
    for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2 + r2() * 0.08, l = 0.04 + r2() * 0.05; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 256, a, a + l); g.closePath();
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, 256); gr.addColorStop(0, `rgba(255,200,150,${0.35 + r2() * 0.4})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fill(); }
  });
  const piano = (t, scala, k) => { const mm = new THREE.Mesh(new THREE.PlaneGeometry(scala, scala), new THREE.MeshBasicMaterial({map: t, color: new THREE.Color(1, 1, 1).multiplyScalar(k), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false})); scene.add(mm); return mm; };
  const discoM = piano(disco, P.altezza * 2.2, 3);
  const raggiM = piano(raggi, P.altezza * 7, P.raggi);
  for (const x of [discoM, raggiM]) x.position.set(0, P.altezza * 0.35, zSole + 800);
  // luci pratiche: punti emissivi lungo i bordi del pavimento, alcune con point light vera (numero fisso)
  const pratiche = [];
  const sfera = new THREE.SphereGeometry(10, 16, 12);
  for (let i = 1; i < P.colonne; i += 2) {
    const x = (rnd() < 0.5 ? -1 : 1) * (P.larghezza / 2 - 40 - rnd() * 60), z = -i * P.passo - P.passo / 2;
    const s = new THREE.Mesh(sfera, new THREE.MeshBasicMaterial({color: new THREE.Color(P.colorePratiche).multiplyScalar(8), fog: false}));
    s.position.set(x, 30, z);
    scene.add(s);
    if (pratiche.length < 6) { const l = new THREE.PointLight(P.colorePratiche, 3.5, 700, 1.6); l.position.set(x, 60, z); scene.add(l); }
    pratiche.push({s, x, z, f: rnd() * 10});
  }
  const rad = THREE.MathUtils.degToRad;
  function aggiorna(t) {
    const u = kit.fase(t, 0, D, 'power1.inOut'), lin = t / D;
    const z = kit.mix(P.passo * 1.5, -P.avanzamento, u * 0.85 + lin * 0.15);
    const y = P.altezzaCamera + kit.respiro(t, 8, 3.1);
    camera.position.set(kit.respiro(t, 18, 4.3, 0.2), y, z);
    camera.up.set(Math.sin(rad(P.rollio * Math.sin(lin * Math.PI * 1.3))), Math.cos(rad(P.rollio * Math.sin(lin * Math.PI * 1.3))), 0);
    camera.lookAt(0, y * 0.85, z - 2000);
    // sole e raggi rivolti alla camera; i raggi ruotano piano e respirano (come il centro animato del blur radiale)
    for (const x of [discoM, raggiM]) x.lookAt(camera.position);
    raggiM.rotateZ(rad(t * 4));
    raggiM.material.color.setScalar(P.raggi * (0.85 + 0.15 * Math.sin(t * 1.7)));
    for (const p of pratiche) p.s.position.y = 30 + kit.respiro(t, 4, 1.7, p.f);
  }
  return {studio, aggiorna};
}
