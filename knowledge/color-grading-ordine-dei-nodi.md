---
id: knowledge-color-grading-ordine-dei-nodi
slug: color-grading-ordine-dei-nodi
name: "Color grading: l'ordine dei nodi, dal bilanciamento al look"
category: knowledge
type: knowledge
keywords: ["color grading","correzione colore","nodi","ordine dei nodi","node tree","davinci resolve","bilanciamento","esposizione","contrasto","saturazione","look","lift gamma gain offset","waveform","parade","pelle","skin tone line","grana","cst"]
related: ["colore-render-etichette-bt709", "colore-interpolazione-percettiva-oklch", "lut-tipi-ingresso-e-intensita", "abbinamento-inquadrature-quattro-scopi"]
source: "Ragib Choudhury, «How To Color Grade In DaVinci Resolve for Beginners (2 Hour Masterclass)», https://www.youtube.com/watch?v=itli8isoXQQ, studiato il 03/12/2026"
updated: 2026-12-03
---
# Color grading: l'ordine dei nodi, dal bilanciamento al look

## Ricerca · in che ordine si corregge il colore, cosa si fa prima e cosa dopo, struttura dei nodi di DaVinci Resolve

## Regola
L'albero di nodi del tutorial (letto dal fotogramma a 9:00), in serie da sinistra a destra:

1. **Gestione del colore** (1:14): spazio di lavoro DaVinci Wide Gamut Intermediate, uscita Rec.709. Il girato log entra con un **CST** (Color Space Transform) dal profilo della camera (6:27).
2. **Bilanciamento**, tre nodi gialli: **esposizione e bilanciamento → contrasto → saturazione** (7:16). Scopo: **allungare la waveform** il più possibile senza toccare 0 né 1023, cioè senza neri né bianchi tagliati (7:41-11:08). Esposizione con l'**offset**; poi lift (ombre), gamma (medi), gain (alte luci) (10:03-10:31). Serve anche a **separare i toni**: su un'immagine piatta le selezioni prendono tutto, per esempio la pelle (9:03-9:55).
3. **Soggetti**, nodi in parallelo: sfondo, secondo soggetto, soggetto principale. Si isolano con selezioni e maschere. La pelle si porta sulla **skin tone line** del vettorscopio (21:53).
4. **Look globale**, nodi rosa: qui e **solo qui** si crea il look, per esempio uno scuro (13:05), con curve, primarie e HSL (27:41). I nodi in parallelo non perdono informazione (28:49).
5. **Look finale** e **ritocco fine**, in serie (30:44-31:21).
6. **CST in uscita**, poi **nitidezza**; grana e altri effetti alla fine (31:34).

Si controlla sempre sulla **parade RGB o waveform**: in alto le alte luci, in mezzo i medi, in basso ombre e neri (8:03).

## Nel sistema
- `strumenti/colore/colore.py scopi <file>`: foglio con fotogramma, falso colore in stop, parade RGB e vettorscopi per fasce con la skin tone line; `misura` dà gli stop e la percentuale di neri e bianchi tagliati.
- Nei nostri render (HyperFrames, Blender) l'ingresso è già Rec.709 display: il «CST in» non serve. Il bilanciamento e il look si scrivono come LUT (`abbina`, `applica`) o come catena FFmpeg, sempre in quest'ordine; le etichette del file vedi [[colore-render-etichette-bt709]].

## Collegamenti
### RELATED_TO
- [[colore-render-etichette-bt709]]
- [[colore-interpolazione-percettiva-oklch]]
- [[lut-tipi-ingresso-e-intensita]]
- [[abbinamento-inquadrature-quattro-scopi]]
