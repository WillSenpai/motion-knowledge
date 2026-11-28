---
id: knowledge-blender-materiali-pbr
slug: blender-materiali-pbr
name: "Blender: materiali PBR da mappe (colore, ruvidità, metallo, normal, displacement)"
category: knowledge
type: knowledge
keywords: [blender, pbr, texture maps, mappe, albedo, diffuse, roughness, metallic, normal map, displacement, height map, non-color, principled bsdf, shader, node wrangler, texture image]
fonte: 3dxmentor
updated: 2026-11-28
---
# Blender: materiali PBR da mappe (colore, ruvidità, metallo, normal, displacement)

## Ricerca · materiale realistico con texture in Blender, collegare le mappe PBR al Principled BSDF, normal map, displacement che sposta la geometria, spazio colore Non-Color

## Regola
Un materiale PBR descrive la superficie con **mappe**, immagini che sostituiscono i valori fissi del Principled BSDF: **colore** (albedo/diffuse), **ruvidità** (roughness, a volte «gloss» = da invertire), **metallo**, **normale** e **altezza** (displacement/height). L'occlusione ambientale si può ignorare in Blender. Le mappe dati sono **Non-Color**, solo il colore è sRGB. La **normal map** finge i rilievi cambiando come la luce li vede (passa dal nodo Normal Map, forza 1); il **displacement** sposta davvero la geometria.

## Valori pratici
- Requisiti del displacement (lezione 70): solo **Cycles**, impostazione del materiale **Displacement and Bump** (`material.displacement_method = 'BOTH'`) e mesh suddivisa (nel kit `suddividi(ob, 8)`); nodo Displacement con Midlevel 0,5 e scala piccola (0,06-0,12 sul muro di prova).
- Per Blender serve la normal map in versione OpenGL («nor_gl»).
- Materiali non metallici (legno, mattoni): metallo 0.
- Ripetizione della texture con il nodo Mapping (scala) e coordinate UV; Node Wrangler (Ctrl+Shift+T) collega un set di mappe in un clic: da script lo fa `materiale_pbr()` riconoscendo i suffissi.
- Motori (lezione 70): Workbench per le prove, Eevee veloce e quasi in tempo reale, Cycles fisicamente accurato (noi: Cycles su GPU con il profilo veloce).

## In Python (kit Blender)
Funzioni in `strumenti/blender/kit_blender.py`; ricetta provata con render: `strumenti/blender/ricette/materiali_pbr.py` (anteprime e .blend in `strumenti/blender/ricette/anteprime/`).
```python
M = kb.mappe_cartella('produzione/risorse/texture/castle_brick_07')   # _diff _rough _nor_gl _disp
mat, _ = kb.materiale_pbr('muro', M, scala=1.0, normale=1.0, displacement=0.12)
kb.suddividi(muro, 8)   # geometria fitta per il displacement
```

## Errori comuni
- Mappe dati lasciate in sRGB: ruvidità e normali sbagliate (superfici troppo lucide o rilievi strani).
- Displacement senza suddivisione o in Eevee: nessun effetto.
- Normal map collegata direttamente all'ingresso Normal senza il nodo Normal Map.

## Fonti
- [What are texture maps in 3D](https://www.youtube.com/watch?v=jL0it3M0oFQ&t=79s) (1:19-5:33)
- [Learn All about Normal Map](https://www.youtube.com/watch?v=ISeCbgZW7IE&t=157s) (2:37-4:25)
- [Blender render engines and Displacement map](https://www.youtube.com/watch?v=eyxNlILLnwU&t=182s) (3:02-7:44)
- Lezioni 19, 21, 66, 68, 71, 72, 73 (concetti di texturing, image texture, shader, mapping e Node Wrangler, PBR).
Corso «Complete 3D Animation Course» di 3DXMentor (hindi/urdu), analizzato il 28/11/2026 con eyes (sottotitoli, ritagli dei pannelli).

## Collegamenti
- [[blender-texture-procedurali]]
- [[blender-hdri-e-luci]]
- [[blender-luci-tre-punti]]
