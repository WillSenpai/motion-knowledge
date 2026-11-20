---
id: knowledge-adjustment-layer-transition-timing
slug: adjustment-layer-transition-timing
name: "Tempistica delle transizioni con adjustment layer"
category: knowledge
type: knowledge
keywords: ["tempistica","delle","transizioni","con","adjustment","layer","transition","timing"]
fonte: bart-vfx
frequenza: 2
generated_by: genera-conoscenza
updated: 2026-11-20
---
# Tempistica delle transizioni con adjustment layer

## Ricerca · tempistica delle transizioni con adjustment layer transition timing principio regola

> Principio ricavato da 2 video di bart-vfx (3 passaggi in cui compare). Nota generata da `scripts/fonti/genera-conoscenza.mjs` a partire da `fonti/bart-vfx/catalogo.json`.

## Regola
Costruire ogni transizione impilando adjustment layer lunghi 1-2 frame a cavallo del taglio, con più frame prima (circa 4 a sinistra, 2 a destra, o 2 e 1) per creare il buildup; il cambio dura pochi frame e sembra parte del video. Funziona meglio con soggetti evidenziati su sfondo scuro.

## Come si fa in After Effects (dalla fonte)
- Nuovo adjustment layer sopra le due clip
- Conta i frame dal centro: 4 frame sul clip di sinistra, 2 su quello di destra
- Adjustment layer, 2 frame a sinistra e 1 a destra del taglio
- Usa solo su soggetti evidenziati su fondo scuro
- Comp 3840x2160 a 30 fps
- Tasto destro > New > Adjustment Layer, trim a 1 frame
- Ctrl+D e spostare di 1 frame a destra
- Ordine e intensita degli effetti dipendono dal footage: regolare o cambiare l'ordine dei layer

Valori citati: frame_sinistra = 2 · frame_destra = 1 · durata_layer_frame = 1 · risoluzione = 3840x2160 · fps = 30

## Fonti
- [How to actually make Banger Transitions | After Effects](https://www.youtube.com/watch?v=gyo7An-3XrM&t=24s) (0:24–0:49)
- [How to actually make Banger Transitions | After Effects](https://www.youtube.com/watch?v=gyo7An-3XrM&t=203s) (3:23–3:45)
- [How to Create Expensive Looking Transitions | After Effects](https://www.youtube.com/watch?v=hHrHLDZt5aE&t=65s) (1:05–1:52)

## Collegamenti
- [[bart-vfx]]
- [[easing-curves]]
