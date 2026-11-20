---
id: knowledge-null-controller-parenting
slug: null-controller-parenting
name: "Null controller per muovere un gruppo"
category: knowledge
type: knowledge
keywords: ["null","controller","per","muovere","gruppo","parenting"]
fonte: bart-vfx
frequenza: 16
generated_by: genera-conoscenza
updated: 2026-11-20
---
# Null controller per muovere un gruppo

## Ricerca · null controller per muovere gruppo parenting principio regola

> Principio ricavato da 16 video di bart-vfx (16 passaggi in cui compare). Nota generata da `scripts/fonti/genera-conoscenza.mjs` a partire da `fonti/bart-vfx/catalogo.json`.

## Regola
Un solo null (o livello cornice) fa da genitore a tutti i livelli di una scena: i keyframe di posizione, scala e rotazione stanno sul controller invece che sui singoli figli, così il gruppo si muove in blocco, i nuovi elementi lo ereditano e si possono sommare più controller. In motore: un gruppo/contenitore con transform animata e figli con movimenti relativi.

## Come si fa in After Effects (dalla fonte)
- Creare un null object chiamato all one e fare parent di tutti i livelli della cornice (tranne lo sfondo)
- Keyframe di scala a 110 per l'effetto hover, con preset mid graph
- Copiare i keyframe iniziali e incollarli dopo l'animazione, poi Keyframe Assistant > Time Reverse Keyframes per tornare allo stato originale (circa 19:13)
- Tasto destro > New > Null Object, rinominato 'controller 1', posizionato tra i layer
- Parentare i layer al controller
- P, keyframe di Position, tornare indietro e spostare Y
- Selezionare i due keyframe, F9 (easy ease)
- Graph editor: trascinare il keyframe per creare un picco a sinistra, poi abbassare Y per ridurre l'intensita
- Creare un Null Object chiamato pointer controller
- Parentare il puntatore al null nella colonna Parent & Link
- Creare i keyframe di Position e Rotation sul null
- Selezionare i keyframe > Easy Ease e rifinire il grafico

Valori citati: scala_hover = 110 · scala_controller_percentuale = 75 · rotazione_iniziale = -1 · scala_iniziale = 100 · rotazione_giri = 1 · scala_finale = 25

## Fonti
- [How to make Viral SAAS Editing Style](https://www.youtube.com/watch?v=-vOouetMTno&t=721s) (12:01–19:34)
- [This Editing Method Makes Any Reel Look Premium](https://www.youtube.com/watch?v=3E9IqnLcy9Q&t=183s) (3:03–4:07)
- [Make Animated PC Menu](https://www.youtube.com/watch?v=BDXRuLqf1dk&t=253s) (4:13–4:36)
- [Top 1% of Video Editors Use This Method | After Effects](https://www.youtube.com/watch?v=DWvQGvRl1lI&t=380s) (6:20–7:03)
- [Make your Edits look Premium (Editing Starbucks AD)  | After Effects Tutorial](https://www.youtube.com/watch?v=N4PYgoJudbk&t=499s) (8:19–8:59)
- [This Editing Niche is Underrated | After Effects](https://www.youtube.com/watch?v=Oc9OO2oStQQ&t=606s) (10:06–10:49)
- [How to actually edit in Documentary Style | After Effects Tutorial](https://www.youtube.com/watch?v=PbBBClzQDUE&t=359s) (5:59–7:09)
- [How to Actually Create Viral Instagram Edits | After Effects](https://www.youtube.com/watch?v=blCH-34Y6yo&t=238s) (3:58–4:22)
- [The actual breakdown of Apple UI Editing Style | After Effects](https://www.youtube.com/watch?v=cXbcQuS2frM&t=128s) (2:08–2:28)
- [Learn Apple Style Motion Graphics in 20 minutes | After Effects](https://www.youtube.com/watch?v=cpQzSKuEAkM&t=879s) (14:39–15:44)
- [Your Edits need that Trending UI style](https://www.youtube.com/watch?v=dxObKpp2_3o&t=843s) (14:03–14:27)
- [I made After Effects AD and showed you how (Full Tutorial)](https://www.youtube.com/watch?v=hG32mk5VVp4&t=62s) (1:02–2:08)
- … altre 4 in `fonti/bart-vfx/catalogo.json`

## Collegamenti
- [[bart-vfx]]
- [[easing-curves]]
