// I2 · labirinto visto dall'alto con torce (ispirazione Zane Hoyer, labirinto): muri di pietra scura generati con un
// percorso deterministico, due fiammelle calde che avanzano lungo il cammino e proiettano ombre lunghe, nebbia e camera
// che scende dall'alto verso la luce. Metafora per «trovare la strada» (burocrazia, scelte, percorso).
export default async function scena({w, h, canvas, kit}) {
  const {THREE} = kit;
  const S = kit.creaStudio(canvas, {w, h, sfondo: '#05060a', alone: 0, fov: 30, ambiente: 0.05, ombre: true, nebbia: {colore: '#05060a', vicino: 3200, lontano: 7500}, bloom: {forza: 0.5, raggio: 0.5, soglia: 1.6}});
  const N = 11, C = 160, rnd = kit.casuale(5);
  // labirinto (backtracker): celle aperte in una griglia (2N+1)²
  const G = 2 * N + 1, aperto = Array.from({length: G}, () => Array(G).fill(false));
  const pila = [[0, 0]]; aperto[1][1] = true;
  while (pila.length) {
    const [x, y] = pila[pila.length - 1];
    const vic = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [x + dx, y + dy, dx, dy]).filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N && !aperto[2 * b + 1][2 * a + 1]);
    if (!vic.length) { pila.pop(); continue; }
    const [a, b, dx, dy] = vic[Math.floor(rnd() * vic.length)];
    aperto[2 * y + 1 + dy][2 * x + 1 + dx] = true; aperto[2 * b + 1][2 * a + 1] = true; pila.push([a, b]);
  }
  const off = (G * C) / 2, P = (i) => i * C - off + C / 2;
  const muro = kit.materiale('opaco', '#5a5650', {roughness: 0.95});
  const geo = new THREE.BoxGeometry(C, 150, C), cime = new THREE.MeshStandardMaterial({color: '#8a8378', roughness: 0.9});
  const blocchi = [];
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) if (!aperto[j][i]) blocchi.push([P(i), P(j)]);
  const inst = new THREE.InstancedMesh(geo, [muro, muro, cime, muro, muro, muro], blocchi.length);
  const m4 = new THREE.Matrix4();
  blocchi.forEach(([x, z], k) => inst.setMatrixAt(k, m4.makeTranslation(x, 75, z)));
  inst.castShadow = inst.receiveShadow = true; S.scene.add(inst);
  const terra = new THREE.Mesh(new THREE.PlaneGeometry(G * C + 4000, G * C + 4000), new THREE.MeshStandardMaterial({color: '#2b2824', roughness: 1}));
  terra.rotation.x = -Math.PI / 2; terra.receiveShadow = true; S.scene.add(terra);
  // cammino della torcia: dall'ingresso (1,1) verso il centro, seguendo le celle aperte (BFS)
  const meta = [2 * Math.floor(N / 2) + 1, 2 * Math.floor(N / 2) + 1], prec = new Map(), coda = [[1, 1]]; prec.set('1,1', null);
  while (coda.length) { const [i, j] = coda.shift(); if (i === meta[0] && j === meta[1]) break;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + di, b = j + dj, k = a + ',' + b; if (aperto[b]?.[a] && !prec.has(k)) { prec.set(k, [i, j]); coda.push([a, b]); } } }
  const via = []; for (let c = meta; c; c = prec.get(c.join(','))) via.unshift([P(c[0]), P(c[1])]);
  const lungo = (u) => { const f = u * (via.length - 1), k = Math.min(via.length - 2, Math.floor(f)), r = f - k; return [kit.mix(via[k][0], via[k + 1][0], r), kit.mix(via[k][1], via[k + 1][1], r)]; };
  const torce = [0, 1].map(() => {
    const l = new THREE.PointLight('#ffa448', 0, 1300, 1.6); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.002;
    const f = new THREE.Mesh(new THREE.SphereGeometry(11, 16, 12), new THREE.MeshBasicMaterial({color: new THREE.Color('#ffb060').multiplyScalar(5)}));
    S.scene.add(l, f); return {l, f};
  });
  S.scene.add(new THREE.HemisphereLight('#3a4a6a', '#000000', 0.5)); const luna = new THREE.DirectionalLight('#7f9cc8', 0.55); luna.position.set(-1500, 3000, -800); S.scene.add(luna);
  return {studio: S, aggiorna(t) {
    torce.forEach(({l, f}, k) => {
      const u = kit.limita(kit.fase(t, 0.2, 4.4, 'sine.inOut') * 0.55 - k * 0.04, 0, 1), [x, z] = lungo(u);
      const tremo = 1 + 0.08 * Math.sin(t * 23 + k * 2) + 0.05 * Math.sin(t * 37 + k);
      l.intensity = 160000 * tremo * kit.fase(t, 0, 0.6, 'sine.out');
      l.position.set(x, 120 + k * 6, z); f.position.set(x, 120 + k * 6, z);
    });
    const [cx, cz] = lungo(kit.limita(kit.fase(t, 0.2, 4.4, 'sine.inOut') * 0.55 - 0.02, 0, 1));
    const q = kit.fase(t, 0, 4.5, 'power2.inOut');
    kit.guarda(S, [kit.mix(0, cx * 0.6, q), kit.mix(4200, 2300, q), kit.mix(1200, cz + 1100, q)], [kit.mix(0, cx, q), 0, kit.mix(0, cz, q)]);
  }};
}
