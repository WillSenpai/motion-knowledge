---
id: knowledge-bg-paper-cutout
slug: bg-paper-cutout
name: "Paper Cutout (background B03)"
category: knowledge
type: knowledge
keywords: ["background", "carta", "motion design challenge", "paper cut", "paper cutout", "parallax", "pop-up", "ritaglio", "sfondo animato", "sipario", "texture carta"]
related: ["feathered-mask-vignette", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept B03, costruito da zero; sorgente in produzione/motion-design-challenge/2d-backgrounds/B03-paper-cutout/scena.mjs"
updated: 2026-11-30
---
# Paper Cutout — background B03

## Ricerca · quinte di carta ritagliata che si aprono a sipario

## Regola
Paesaggio a quinte di carta (cinque strati) sotto un cielo con sole e nuvole; il centro del quadro si apre come un teatrino pop-up.

Tecniche:
- bordi strappati con feTurbulence + feDisplacementMap
- grana di carta con feDiffuseLighting moltiplicata
- ombre che crescono con la separazione
- parallax a cinque piani
- clipPath per dividere ogni quinta (track matte)
- apertura a sipario con perno sugli angoli
- petali con stagger e back.out

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.30 s): le quinte salgono una dopo l'altra (back.out), le ombre si allungano
- **sviluppo** (1.30–3.40 s): parallax: ogni strato scorre a velocità diversa, il sole sale, le nuvole viaggiano
- **hero** (3.40–5.20 s): le quinte si aprono a sipario dal centro (ogni strato con il suo ritardo) e rivelano un fiore di 14 petali che si dispiega
- **conclusione** (5.20–7.00 s): il fiore si richiude, le quinte rientrano dal fondo al primo piano con back.out e la scena si ricompone

## Nel sistema
`produzione/motion-design-challenge/2d-backgrounds/B03-paper-cutout/scena.mjs` (HyperFrames, SVG con filtri (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/2d-backgrounds/B03-paper-cutout/concept.json`; MP4 di prova in `produzione/motion-design-challenge/2d-backgrounds/B03-paper-cutout/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 2d-backgrounds/B03-paper-cutout <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[feathered-mask-vignette]]
- [[motion-design-challenge]]
