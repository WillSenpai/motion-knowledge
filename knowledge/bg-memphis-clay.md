---
id: knowledge-bg-memphis-clay
slug: bg-memphis-clay
name: "Plastilina Milano (background C07)"
category: knowledge
type: knowledge
keywords: ["argilla", "background", "blender", "clay", "impronte", "memphis", "motion design challenge", "plastilina", "plastilina milano", "sfondo animato"]
related: ["squash-and-stretch-principio", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C07, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C07-memphis-clay/scena.py"
updated: 2026-11-30
---
# Plastilina Milano — background C07

## Ricerca · forme memphis di plastilina in blender

## Regola
Combinazione di stili: Memphis × 3D Clay

Studio pesca a pois viola (fondale curvo); al centro lo squiggle rosa sospeso, attorno a terra le forme Memphis in plastilina; vista tre quarti dall'alto con profondità di campo leggera.

Tecniche:
- plastilina: Principled ruvido + sottosuperficie + sheen + bump a impronta (wave distorta + rumore)
- tubo procedurale su percorso animato (coordinate aggiornate in place)
- salto parabolico + molla smorzata
- studio a pois con Voronoi
- righe procedurali sul cilindro

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.20 s): lo squiggle si srotola, le forme cadono una dopo l'altra (0,12 s) con rimbalzo e squash
- **sviluppo** (1.20–3.50 s): lo squiggle ondeggia (onda che corre lungo il tubo), lo zigzag scorre, le forme ruotano piano, i puntini orbitano
- **hero** (3.50–4.60 s): le forme saltano ad arco e si scambiano di posto in sequenza, con squash a molla all'atterraggio; lo squiggle si inarca
- **conclusione** (4.60–7.00 s): assestamento smorzato, la camera si stabilizza

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C07-memphis-clay/scena.py` (Blender 4.4 Cycles (scena.py)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C07-memphis-clay/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C07-memphis-clay/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C07-memphis-clay <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[squash-and-stretch-principio]]
- [[motion-design-challenge]]
