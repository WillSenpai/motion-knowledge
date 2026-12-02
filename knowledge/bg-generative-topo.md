---
id: knowledge-bg-generative-topo
slug: bg-generative-topo
name: "Val Generativa (background C09)"
category: knowledge
type: knowledge
keywords: ["background", "curve di livello", "generative art", "mappa", "marching squares", "motion design challenge", "sfondo animato", "tinte ipsometriche", "topografico", "val generativa"]
related: ["motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C09, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C09-generative-topo/scena.mjs"
updated: 2026-11-30
---
# Val Generativa — background C09

## Ricerca · carta topografica generativa con tinte ipsometriche

## Regola
Combinazione di stili: Generative Art × Topographic Design

Carta topografica a tutto quadro vista dall'alto, con tinta ipsometrica morbida; massiccio a sinistra, nuova vetta a destra, sentiero in diagonale, legenda in alto a sinistra e rosa dei venti in basso a destra.

Tecniche:
- marching squares a ogni fotogramma
- tinta ipsometrica da griglia piccola ingrandita con interpolazione
- particelle che seguono il gradiente (integrazione deterministica per vita)
- tratteggio in scorrimento (lineDashOffset)
- campana gaussiana + onda radiale smorzata nel campo

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.40 s): le isoipse e la tinta si rivelano dal massiccio verso fuori, compaiono legenda e rosa
- **sviluppo** (1.40–3.40 s): il rilievo evolve lentamente (rumore nel tempo), il torrente scorre, il sentiero si disegna con l'escursionista
- **hero** (3.40–4.80 s): sorge una nuova vetta: le curve si addensano, un'increspatura ad anelli si propaga, il torrente devia, la quota conta fino a 2.800
- **conclusione** (4.80–7.00 s): l'increspatura si spegne, l'escursionista raggiunge la cima

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C09-generative-topo/scena.mjs` (HyperFrames, canvas 2D (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C09-generative-topo/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C09-generative-topo/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C09-generative-topo <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[motion-design-challenge]]
