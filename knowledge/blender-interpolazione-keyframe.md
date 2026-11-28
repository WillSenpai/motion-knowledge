---
id: knowledge-blender-interpolazione-keyframe
slug: blender-interpolazione-keyframe
name: "Blender: interpolazione dei keyframe (constant, linear, bezier, back, bounce)"
category: knowledge
type: knowledge
keywords: [blender, keyframe, interpolazione, interpolation, constant, linear, bezier, easing, ease in, ease out, back, bounce, elastic, dope sheet, graph editor]
fonte: 3dxmentor
updated: 2026-11-28
---
# Blender: interpolazione dei keyframe (constant, linear, bezier, back, bounce)

## Ricerca · come si muove un oggetto tra due keyframe in Blender, interpolazione costante lineare bezier, effetti dinamici back bounce elastic

## Regola
L'interpolazione decide come il valore passa da un keyframe al successivo (menu T): **Constant** salta senza transizione (una lampadina accesa/spenta), **Linear** a velocità costante, **Bezier** lento-veloce-lento come un ventilatore che parte e si ferma (il default). Le interpolazioni «dinamiche» aggiungono carattere: **Back** supera e torna, **Bounce** rimbalza all'arrivo, **Elastic** oscilla. Con Ease In / Ease Out si sceglie se l'effetto sta all'inizio o alla fine.

## Valori pratici
- Le stesse curve delle nostre animazioni HyperFrames: Bezier ≈ sine/power inOut, Back ≈ back.out, Bounce ≈ bounce.out, Elastic ≈ elastic.out (vedi [[easing-curves]]).
- Nel corso il cubo sale dal fotogramma 1 al 240 per confrontarle; nella ricetta sei cubi affiancati dal 1 al 60.

## In Python (kit Blender)
Funzioni in `strumenti/blender/kit_blender.py`; ricetta provata con render: `strumenti/blender/ricette/animazione.py` (anteprime e .blend in `strumenti/blender/ricette/anteprime/`).
```python
kb.anima(cubo, 'location', [(1, 0.0), (60, 2.6)], interpolazione='BOUNCE', easing='EASE_OUT', indice=2)
```

## Errori comuni
- Linear su un movimento di camera: partenze e arrivi bruschi.
- Constant su un movimento: l'oggetto salta (va bene solo per accensioni e tagli).

## Fonti
- [How to use Keyframe Interpolation in Blender](https://www.youtube.com/watch?v=RfcZ3iStkW0&t=131s) (2:11-5:16)
Corso «Complete 3D Animation Course» di 3DXMentor (hindi/urdu), analizzato il 28/11/2026 con eyes (sottotitoli, ritagli dei pannelli).

## Collegamenti
- [[easing-curves]]
- [[blender-constraint-camera]]
