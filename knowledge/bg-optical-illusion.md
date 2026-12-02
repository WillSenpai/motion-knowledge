---
id: knowledge-bg-optical-illusion
slug: bg-optical-illusion
name: "Optical Illusion (background B02)"
category: knowledge
type: knowledge
keywords: ["anelli concentrici", "background", "bianco e nero", "illusione ottica", "moire", "motion design challenge", "op art", "optical illusion", "sfondo animato", "spirale"]
related: ["motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept B02, costruito da zero; sorgente in produzione/motion-design-challenge/2d-backgrounds/B02-optical-illusion/scena.mjs"
updated: 2026-11-30
---
# Optical Illusion — background B02

## Ricerca · illusione ottica op-art con anelli e tunnel a spirale

## Regola
Simmetria centrale assoluta in bianco e nero op-art; un solo accento vermiglio riservato all'hero.

Tecniche:
- strisce con antialias fwidth
- onda radiale (displacement di fase)
- XOR anelli × settori (illusione di rotazione)
- spirale logaritmica a bracci interi (senza cucitura atan)
- wipe radiale tra campi
- grana di stampa

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.40 s): gli anelli concentrici si aprono dal centro fino a riempire il quadro
- **sviluppo** (0.90–3.30 s): onde radiali che si propagano; settori a scacchi (XOR) che girano in versi opposti tra interno ed esterno
- **hero** (3.50–5.00 s): wipe radiale: dal centro si apre un tunnel a spirale logaritmica che scorre all'infinito, con un braccio vermiglio
- **conclusione** (5.00–7.00 s): il tunnel si richiude, torna lo scacchiera-anelli che respira

## Nel sistema
`produzione/motion-design-challenge/2d-backgrounds/B02-optical-illusion/scena.mjs` (HyperFrames, shader GLSL su quad (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/2d-backgrounds/B02-optical-illusion/concept.json`; MP4 di prova in `produzione/motion-design-challenge/2d-backgrounds/B02-optical-illusion/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 2d-backgrounds/B02-optical-illusion <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[motion-design-challenge]]
