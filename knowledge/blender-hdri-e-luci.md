---
id: knowledge-blender-hdri-e-luci
slug: blender-hdri-e-luci
name: "Blender: illuminazione da HDRI e miscela HDRI + luci"
category: knowledge
type: knowledge
keywords: [blender, hdri, hdr, environment, world, poly haven, illuminazione realistica, riflessi, cromo, sfondo trasparente, film transparent, mapping, is camera ray]
fonte: 3dxmentor
updated: 2026-11-28
---
# Blender: illuminazione da HDRI e miscela HDRI + luci

## Ricerca · illuminare la scena con un HDRI, riflessi realistici sul cromo, nascondere lo sfondo dell'HDRI tenendo la luce, quando usare HDRI o luci di Blender

## Regola
Le luci di Blender emettono un solo colore; la luce vera è una miscela di colori e direzioni. Un **HDRI** (foto a 360° ad alta gamma) illumina e si riflette come un ambiente reale: è la via al realismo, soprattutto per metalli e cromo. Il metodo migliore è la **miscela**: HDRI come base, luci di Blender dove manca luce o per sorgenti precise (in una stanza: HDRI per il sole dalla finestra, area light per lampade e neon).

## Valori pratici
- HDRI gratuiti (CC0) da Poly Haven; nel corso «Neon Photostudio» a 2K (in `produzione/risorse/hdri/`).
- Nodo **Mapping** (Ctrl+T con Node Wrangler): Rotazione Z = da dove arriva la luce attorno al soggetto; Rotazione X per alzarla (nel corso 40° per illuminare il pianoforte dall'alto).
- Forza del Background: 1 nel 90% dei casi, 0,7 se è troppo forte (lezione 63).
- Sfondo dell'HDRI nascosto: Render Properties > Film > **Transparent** (la luce resta). Nel kit c'è anche `sfondo_colore`: la camera vede un colore pieno, gli oggetti restano illuminati e riflettono l'HDRI (Light Path · Is Camera Ray).
- Miscela della lezione 63: HDRI 0,7 + area light rettangolare larga sopra (40 W) + due area viola ai lati (30 W), specchiate.

## In Python (kit Blender)
Funzioni in `strumenti/blender/kit_blender.py`; ricetta provata con render: `strumenti/blender/ricette/hdri_e_luci.py` (anteprime e .blend in `strumenti/blender/ricette/anteprime/`).
```python
HDR = 'produzione/risorse/hdri/neon_photostudio_2k.hdr'
kb.hdri(HDR, forza=0.7, rot_x=40, rot_z=30, sfondo_colore=(0.01, 0.01, 0.014))
kb.luce('area alto', 'AREA', (0, 0, 4.5), 240, bersaglio=(0, 0, 0.8), forma='RECTANGLE', dimensione=4, dimensione_y=1.5)
```

## Errori comuni
- Cromo con sole luci: riflette il nero e sembra plastica scura. Con un HDRI diventa credibile (confronto nella ricetta: hdri_e_luci-1/2/3).
- HDRI troppo forte insieme alle luci: la scena si lava; abbassare la forza del Background.
- Sfondo trasparente dimenticato in un render da comporre sopra un fondo.

## Fonti
- [What is HDRI? Mastering HDRI in Blender](https://www.youtube.com/watch?v=FYf1-9r776Y&t=396s) (6:36 rotazione Z e forza)
- [Which one is best blender Lighting setup](https://www.youtube.com/watch?v=x9JuDM-tcQE&t=91s) (1:31-2:58 miscela HDRI + luci)
- [How to Use HDRI and Blender Lights Mixture](https://www.youtube.com/watch?v=pVLcLVV31sc&t=54s) (0:54-5:52: Film Transparent, Mapping X 40°, forza 0,7, area 40 W e 30 W viola)
Corso «Complete 3D Animation Course» di 3DXMentor (hindi/urdu), analizzato il 28/11/2026 con eyes (sottotitoli, ritagli dei pannelli).

## Collegamenti
- [[blender-luci-tre-punti]]
- [[blender-materiali-pbr]]
- [[testo-3d-estruso-illuminazione]]
