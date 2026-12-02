---
id: knowledge-bg-organic-shapes
slug: bg-organic-shapes
name: "Organic Fluid Shapes (background B06)"
category: knowledge
type: knowledge
keywords: ["background", "blob", "gooey", "gradiente", "liquido", "morph", "motion design challenge", "organic fluid shapes", "organico", "sfondo animato"]
related: ["motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept B06, costruito da zero; sorgente in produzione/motion-design-challenge/2d-backgrounds/B06-organic-shapes/scena.mjs"
updated: 2026-11-30
---
# Organic Fluid Shapes — background B06

## Ricerca · blob organici liquidi che si fondono e si separano

## Regola
Masse liquide su notte viola; un solo campo di colore continuo (lineare che ruota + due radiali che vagano + luce) vive dentro la maschera, così le forme fuse hanno un unico gradiente; copia sfocata dietro per la profondità.

Tecniche:
- contorno radiale ad armoniche animate (morph continuo)
- gooey: feGaussianBlur + soglia alfa in feColorMatrix
- maschera (track matte) su campo di gradienti animati
- strato sfocato di profondità
- grana animata con seme per fotogramma

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.40 s): i blob crescono con elastic.out sfalsato; quelli vicini sono già fusi
- **sviluppo** (1.40–3.30 s): deriva indipendente e morph continuo delle armoniche (2, 3, 5); le masse si toccano e si staccano
- **hero** (3.30–5.40 s): confluenza in un'unica massa al centro con deformazione elastica, poi esplosione in nove gocce (expo.out)
- **conclusione** (5.40–7.00 s): le gocce si riaggregano in un arco equilibrato; il colore continua a scorrere

## Nel sistema
`produzione/motion-design-challenge/2d-backgrounds/B06-organic-shapes/scena.mjs` (HyperFrames, SVG con maschera gooey (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/2d-backgrounds/B06-organic-shapes/concept.json`; MP4 di prova in `produzione/motion-design-challenge/2d-backgrounds/B06-organic-shapes/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 2d-backgrounds/B06-organic-shapes <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[motion-design-challenge]]
