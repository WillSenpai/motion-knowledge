---
id: knowledge-blender-constraint-camera
slug: blender-constraint-camera
name: "Blender: vincoli Track To e Follow Path, camera su cerchio, più camere"
category: knowledge
type: knowledge
keywords: [blender, constraint, vincoli, track to, follow path, camera, orbita, camera su cerchio, bezier circle, marker, cambio camera, multi camera]
fonte: 3dxmentor
updated: 2026-11-28
---
# Blender: vincoli Track To e Follow Path, camera su cerchio, più camere

## Ricerca · far girare la camera attorno al soggetto in Blender, camera che segue un percorso e guarda sempre il centro, cambiare camera durante l'animazione

## Regola
Per girare attorno a più soggetti non si ruotano gli oggetti (due soggetti affacciati mostrerebbero le spalle): si fa muovere la **camera** lungo una curva circolare con il vincolo **Follow Path** e la si fa guardare sempre il centro con **Track To** su un vuoto. Il giro si anima con l'offset del percorso, con una curva morbida. Per montare più inquadrature nella stessa scena si legano **camere diverse a dei marker** della timeline.

## Valori pratici
- Lezione 108: fps 60, fine 300; cerchio di Bézier scalato attorno ai soggetti allineati al centro; Follow Path con il cerchio come bersaglio; Track To sul centro.
- Nel kit: `cerchio_percorso()` (path_duration = fotogrammi del giro), `camera_su_percorso(cam, percorso, [(1, 0.0), (120, -1.0)])` con interpolazione Bezier (lento-veloce-lento, come la firma del trailer), `cambio_camera(fotogramma, cam)`.
- Track To serve anche per le luci (nel kit `punta()`).

## In Python (kit Blender)
Funzioni in `strumenti/blender/kit_blender.py`; ricetta provata con render: `strumenti/blender/ricette/animazione.py` (anteprime e .blend in `strumenti/blender/ricette/anteprime/`).
```python
percorso = kb.cerchio_percorso('percorso', raggio=6.5, centro=(0, 0, 2.2), fotogrammi=120)
giro = kb.camera((0, 0, 0), (0, 0, 0.8), lente=35, nome='camera giro')
kb.camera_su_percorso(giro, percorso, [(1, 0.0), (120, -1.0)], bersaglio=(0, 0, 0.8))
vicina = kb.camera((4.6, -2.6, 1.3), (0, -1.0, 0.85), lente=50, nome='camera vicina', attiva=False)
kb.cambio_camera(1, giro); kb.cambio_camera(121, vicina)
```

## Errori comuni
- Camera con una posizione propria oltre al Follow Path: gira attorno al punto sbagliato (nel kit la posizione si azzera).
- Ruotare il soggetto invece della camera quando i soggetti sono più di uno.

## Fonti
- [What are constraints](https://www.youtube.com/watch?v=jNywfYJNMT4&t=0s) e [Track to & Follow Path](https://www.youtube.com/watch?v=t8hGwPiAOj0&t=0s)
- [How to animate camera on circular path](https://www.youtube.com/watch?v=m-kD6U8HqMg&t=150s) (2:30-6:17)
- Lezione 109 (più camere) non analizzata per un errore di eyes: il cambio camera con i marker è documentazione di Blender.
Corso «Complete 3D Animation Course» di 3DXMentor (hindi/urdu), analizzato il 28/11/2026 con eyes (sottotitoli, ritagli dei pannelli).

## Collegamenti
- [[blender-interpolazione-keyframe]]
- [[null-camera-rig]]
- [[viaggio-camera-scene-impilate]]
