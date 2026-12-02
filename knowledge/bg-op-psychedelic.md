---
id: knowledge-bg-op-psychedelic
slug: bg-op-psychedelic
name: "Liquid Retina (background C05)"
category: knowledge
type: knowledge
keywords: ["anelli concentrici", "background", "lenti", "liquid retina", "moiré", "motion design challenge", "op art", "psichedelico", "retina", "sfondo animato"]
related: ["hypnotic-repeater-ellipses", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C05, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C05-op-psychedelic/scena.mjs"
updated: 2026-11-30
---
# Liquid Retina — background C05

## Ricerca · lenti op art psichedeliche che deformano anelli

## Regola
Combinazione di stili: Op Art × Psychedelic

Campo a tutto quadro di strisce concentriche a cinque lobi attorno al centro, deformate come liquido; sei lenti dal bordo crema orbitano a distanze diverse.

Tecniche:
- strisce con antialias fwidth
- domain warping con rumore simplex
- lenti come regioni con trasformazione e inversione del campo
- ciclo di palette
- rivelazione a iride

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.20 s): il campo si apre a iride dal centro, le lenti compaiono una dopo l'altra (back.out)
- **sviluppo** (1.20–3.40 s): il warping cresce, le lenti orbitano su ellissi diverse in versi opposti, i colori ciclano
- **hero** (3.40–5.40 s): il campo si scioglie (warp forte), le lenti confluiscono in una lente grande che ingrandisce il centro
- **conclusione** (5.40–7.00 s): il warping cala, le lenti tornano in orbita, il pattern torna concentrico

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C05-op-psychedelic/scena.mjs` (HyperFrames, shader GLSL su quad (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C05-op-psychedelic/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C05-op-psychedelic/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C05-op-psychedelic <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[hypnotic-repeater-ellipses]]
- [[motion-design-challenge]]
