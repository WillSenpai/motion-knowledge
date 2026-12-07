---
id: knowledge-blender-shape-keys-driver
slug: blender-shape-keys-driver
name: "Blender: shape keys, proprietà personalizzate e driver"
category: knowledge
type: knowledge
keywords: [blender, shape keys, chiavi di forma, morph, espressioni facciali, occhiolino, driver, custom property, proprietà personalizzata, scripted expression, rig, controllo]
fonte: 3dxmentor
updated: 2026-11-28
---
# Blender: shape keys, proprietà personalizzate e driver

## Ricerca · deformare un oggetto tra forme diverse in Blender, espressioni del viso, occhiolino, una proprietà che guida più animazioni, driver con espressione

## Regola
Le **shape keys** sono forme alternative della stessa mesh: «Basis» conserva l'originale, ogni chiave (es. bocca chiusa, bocca a «O») si mescola con un valore 0-1 animabile. È il modo giusto per le espressioni: occhi che si chiudono, sorrisi, un cubo che diventa casetta. I **driver** collegano un valore a un altro con un'espressione: una proprietà personalizzata su un controllo può guidare shape keys, rotazioni e posizioni insieme, e si anima un solo cursore.

## Valori pratici
- Lezione 89: chiavi «close mouth» e «speak O» sulla scimmia, animate scambiandone i valori (0 → 1).
- Lezione 87: la rotazione X della ruota guida la quota Z del secchio con l'espressione `0.04 * rotazione` (Copy as New Driver → Paste Driver → Scripted Expression); poi una proprietà personalizzata «well animation» su un controllo guida la ruota.
- Prossima applicazione: l'occhiolino del logo di Claude rifatto con una shape key invece del «tappo» aggiunto.

## Approfondimento CGDive (07/12/2026)
Dal corso «Rigging isn't scary», livello 3:
- Le shape key sono offset lineari e più chiavi si sommano. I Range Min e Max permettono di andare oltre l'1 o nel verso opposto (-1).
- Il driver può leggere un osso, non solo una proprietà: variabile Transform Channel (rotazione o posizione locale). La sua curva, modificabile nel Drivers editor, sostituisce i moltiplicatori dell'espressione.
- Con il valore al minimo, una chiave opposta (`-var`) resta a 0 grazie al clamp: smile e frown funzionano sullo stesso osso.

I dettagli sono in [[blender-rigging-volto-shape-key]], le automazioni meccaniche in [[blender-rigging-meccanico-action]].

## In Python (kit Blender)
Funzioni in `strumenti/blender/kit_blender.py`; ricetta provata con render: `strumenti/blender/ricette/animazione.py` (anteprime e .blend in `strumenti/blender/ricette/anteprime/`).
```python
k = kb.shape_key(casa, 'tetto', lambda i, p: (0.0, p[1], p[2] + 0.9) if p[2] > 1.5 else None)
ctrl = kb.controllo('controllo', forma=0.0)
kb.anima(ctrl, '["forma"]', [(1, 0.0), (45, 1.0)])
kb.guida(k, 'value', ctrl, '["forma"]', 'v')
kb.guida(ingranaggio, 'rotation_euler', ctrl, '["forma"]', '3.14159 * v', indice=1)
```

## Errori comuni
- Modificare la mesh mentre è selezionata una chiave diversa da Basis: la modifica finisce in quella chiave.
- Shape key su oggetti con numero di vertici diverso: non si può (serve la stessa mesh).
- Driver senza tipo «Scripted Expression»: l'espressione viene ignorata.

## Fonti
- [What are shape keys?](https://www.youtube.com/watch?v=GzHngugCBxU&t=93s) (1:33-3:53)
- [Facial Animations with shape Keys](https://www.youtube.com/watch?v=aM8sYtmTYr4&t=64s) (1:04-5:05)
- [Animation with Driver & custom properties](https://www.youtube.com/watch?v=rXvCdvo3vjw&t=46s) (0:46-3:52)
- Lezione 85 (rigging con i driver) non analizzata per un errore di eyes.
Corso «Complete 3D Animation Course» di 3DXMentor (hindi/urdu), analizzato il 28/11/2026 con eyes (sottotitoli, ritagli dei pannelli).

## Collegamenti
- [[blender-interpolazione-keyframe]]
- [[null-camera-rig]]
