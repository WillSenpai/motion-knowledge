---
id: knowledge-motion-tile-copri-bordi
slug: motion-tile-copri-bordi
name: "Coprire i bordi scoperti (Motion Tile)"
category: knowledge
type: knowledge
keywords: ["coprire","bordi","scoperti","motion","tile","copri"]
fonte: bart-vfx
frequenza: 6
generated_by: genera-conoscenza
updated: 2026-11-20
---
# Coprire i bordi scoperti (Motion Tile)

## Ricerca · coprire bordi scoperti motion tile copri principio regola

> Principio ricavato da 6 video di bart-vfx (6 passaggi in cui compare). Nota generata da `scripts/fonti/genera-conoscenza.mjs` a partire da `fonti/bart-vfx/catalogo.json`.

## Regola
Quando shake o movimenti scoprono i bordi del layer, Motion Tile con Mirror Edges e output 150% (o una scala maggiore) riempie lo spazio vuoto.

## Come si fa in After Effects (dalla fonte)
- Effetto Motion Tile sul layer
- Output Height aumentata per espandere il layer
- Mirror Edges attivo
- Stesso Motion Tile applicato allo sfondo BG nella scena 2
- applicare Motion Tile al layer
- aumentare Output Width e Output Height
- spuntare Mirror Edges
- Nuovo adjustment layer in cima, aggiungere lo shake (trascritto come VHD, nome da verificare; provato con left high)
- Aggiungere Motion Tile, aumentare output width e height, spuntare Mirror Edges
- Motion Tile sullo sfondo 1: larghezza estesa, Mirror Edges attivato
- Adjustment layer per lo shake, un frame più lungo
- Motion Tile con Output Width 150 e Output Height 150

Valori citati: output_width = 150 · output_height = 150 · colore_tint = blu

## Fonti
- [The Editing Style Every Editor Should Learn | After Effects](https://www.youtube.com/watch?v=579g9MPOkBs&t=419s) (6:59–7:19)
- [Use Opacity to Grab Attention](https://www.youtube.com/watch?v=L_YIgP-JrAE&t=133s) (2:13–2:13)
- [Watch Me Edit 3D Animation From Scratch: BartVFX](https://www.youtube.com/watch?v=UzSu6cfVEC8&t=284s) (4:44–5:26)
- [How to Actually Combine 3D Scenes](https://www.youtube.com/watch?v=_2nlM1UoWqo&t=217s) (3:37–4:00)
- [How to actually make Banger Transitions | After Effects](https://www.youtube.com/watch?v=gyo7An-3XrM&t=352s) (5:52–6:33)
- [Full 3D Viral Editing by BartVFX](https://www.youtube.com/watch?v=wPUDhGWc8-w&t=420s) (7:00–7:48)

## Collegamenti
- [[bart-vfx]]
- [[easing-curves]]
