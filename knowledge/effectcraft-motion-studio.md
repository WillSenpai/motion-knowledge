---
id: knowledge-effectcraft-motion-studio
slug: effectcraft-motion-studio
name: "Motion Studio in EffectCraft: movimenti camera 3D pronti (9:16) e animazioni di testo per lettera e parola"
category: knowledge
type: knowledge
keywords: [effectcraft, camera 3d, dolly, truck, pedestal, orbit, crane, pan, tilt, whip pan, crash zoom, dolly zoom, rack focus, fly-through, floating, animazione testo, lettera, parola, riga, animator, pop up blur, parole glow, typewriter, scramble, preset, 9:16]
related: [effectcraft-camera-3d, null-camera-rig]
source: "Plugin motion-studio-apple di William (commit ec7a86a); prova headless in EffectCraft 0.26 su Windows (14/12/2026)"
updated: 2026-12-14
---
# Motion Studio in EffectCraft

## Ricerca · effectcraft movimenti camera 3d dolly orbit whip pan crash zoom animazione testo per lettera parola preset

## Regola
Per movimenti di camera e testi cinetici in EffectCraft si usano `creaCameraMS` e `animaTestoMS` (`strumenti/effectcraft/lib/motion-studio/`, skill `ec-authoring`) invece di keyframe scritti a mano. I nomi stanno in `catalogo.json`.

- **Camera (22):** dolly_lento, dolly_reveal, dolly_out, push_roll, hook_punch, truck, pedestal, parallax_drift, orbit, orbit_hero, crane, tilt, pan, whip_tilt, whip_pan, crash_zoom, roll, fly_through, fly_words, floating, rack_focus, dolly_zoom.
- **Testo (69):** preset per lettera, parola o riga, con entrata, uscita e loop.
- **Zero residui:** `cam.passi[i].picco` dà l'istante in cui la stazione uscente va a opacità 0 e `outPoint`.
- **Dopo un dolly** la camera resta avanzata: la stazione successiva si posiziona rispetto a quella profondità, non alla camera ferma.

## Stato delle verifiche
- **Verificato su Windows (headless):** sonda `MSCAM_PROBE` con tutte le capacità a 1 (camera a un nodo, parenting, zoom, DOF, motion blur, espressioni, testo 3D); sequenza `dolly_reveal` → `whip_pan` → `orbit` e preset `Pop Up Blur` e `Parole Glow`, controllati sui fotogrammi (`projects/test_motion_studio`).
- **Non verificato su Windows:** gli altri movimenti e preset. Il plugin li dichiara provati in EffectCraft 0.26 su Linux.

## Collegamenti
### RELATED_TO
- [[effectcraft-camera-3d]]
- [[null-camera-rig]]
