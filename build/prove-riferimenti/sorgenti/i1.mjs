// I1 · globo cinematico che evidenzia un'area (ispirazione Zane Hoyer 3:24-3:52): Terra scura con oceani blu, confini
// sottili, Italia in oro luminoso appena sollevata, atmosfera a fresnel, stelle. La camera si avvicina mentre il globo
// ruota fino a portare l'Italia davanti (lon 12,5°, lat 42°). Texture: Blue Marble NASA (pubblico dominio) e Natural Earth.
export default async function scena({w, h, canvas, kit}) {
  const {THREE} = kit;
  const S = kit.creaStudio(canvas, {w, h, sfondo: '#03050a', alone: 0, fov: 26, ambiente: 0.15, bloom: {forza: 0.55, raggio: 0.5, soglia: 0.9}});
  const L = new THREE.TextureLoader();
  const [terra, ita] = await Promise.all([L.loadAsync('a/terra-doc.jpg'), L.loadAsync('a/italia-oro.png')]);
  terra.colorSpace = ita.colorSpace = THREE.SRGBColorSpace; terra.anisotropy = ita.anisotropy = 8;
  const R = 420;
  const tilt = new THREE.Group(), giro = new THREE.Group(); tilt.add(giro); S.scene.add(tilt);
  giro.add(new THREE.Mesh(new THREE.SphereGeometry(R, 128, 96), new THREE.MeshStandardMaterial({map: terra, roughness: 0.92, metalness: 0})));
  const oro = new THREE.Mesh(new THREE.SphereGeometry(R * 1.004, 128, 96), new THREE.MeshBasicMaterial({map: ita, transparent: true, color: new THREE.Color(1, 1, 1), depthWrite: false}));
  giro.add(oro);
  const alone = new THREE.Mesh(new THREE.SphereGeometry(R * 1.035, 96, 64), new THREE.ShaderMaterial({
    transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'varying vec3 vN; varying vec3 vV; void main(){ float f = pow(clamp(1. - abs(dot(vN, vV)), 0., 1.), 5.0); gl_FragColor = vec4(vec3(0.28,0.62,1.0)*f*0.9, f); }'}));
  S.scene.add(alone);
  const bordo = new THREE.Mesh(new THREE.SphereGeometry(R * 1.012, 96, 64), new THREE.ShaderMaterial({
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1. - max(dot(vN, vV),0.), 3.0); gl_FragColor = vec4(vec3(0.35,0.7,1.0)*f*1.3, f); }'}));
  
  // stelle (seme fisso)
  const rnd = kit.casuale(11), N = 1400, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, r = 9000 + rnd() * 4000, s = Math.sqrt(1 - u * u);
    pos.set([(rnd() - 0.5) * 9000, (rnd() - 0.5) * 14000, -6000 - rnd() * 5000], i * 3);
    const k = 0.25 + rnd() * 0.5; col.set([k, k * 0.95, k * 0.9], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  S.scene.add(new THREE.Points(g, new THREE.PointsMaterial({size: 14, vertexColors: true, sizeAttenuation: true, transparent: true, opacity: 0.9, depthWrite: false})));
  const sole = new THREE.DirectionalLight('#fff2e0', 2.6); sole.position.set(-1600, 900, 1400); S.scene.add(sole);
  S.scene.add(new THREE.AmbientLight('#4a6a90', 0.35));
  const ang = (lon) => -Math.PI / 2 - THREE.MathUtils.degToRad(lon);
  return {studio: S, aggiorna(t) {
    const p = kit.fase(t, 0.2, 3.3, 'expo.inOut');
    giro.rotation.y = kit.mix(ang(-55), ang(12.5), p) + kit.respiro(t, 0.004, 5);
    tilt.rotation.x = kit.mix(0.15, THREE.MathUtils.degToRad(42), kit.fase(t, 0.2, 3.3, 'power2.inOut'));
    const z = kit.mix(4300, 2150, kit.fase(t, 0, 3.6, 'power3.inOut'));
    kit.guarda(S, [0, kit.mix(-120, 60, kit.fase(t, 0, 3.6, 'sine.inOut')), z], [0, kit.mix(-60, 180, kit.fase(t, 0.5, 3.6, 'power2.inOut')), 0]);
    const lum = 1 + 1.6 * kit.fase(t, 2.6, 3.2, 'sine.inOut') * (0.85 + 0.15 * Math.sin(t * 6));
    oro.material.color.setScalar(lum);
  }};
}
