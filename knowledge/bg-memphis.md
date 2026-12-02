---
id: knowledge-bg-memphis
slug: bg-memphis
name: "Memphis Geometry (background B01)"
category: knowledge
type: knowledge
keywords: ["background", "memphis", "memphis geometry", "motion design challenge", "ombra piena", "pattern", "piastrelle", "sfondo animato", "squiggle", "zigzag"]
related: ["trim-path-draw", "shape-pop", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept B01, costruito da zero; sorgente in produzione/motion-design-challenge/2d-backgrounds/B01-memphis/scena.mjs"
updated: 2026-11-30
---
# Memphis Geometry — background B01

## Ricerca · forme memphis che si incastrano in una griglia di piastrelle

## Regola
Composizione sparsa a spirale attorno a un centro vuoto (angolo aureo), ombre piene nere spostate; poi una griglia 6 × 3 di piastrelle a tinta piena.

Tecniche:
- shape layer SVG con ombra piena
- trim path (stroke-dashoffset)
- stagger con back.out
- rimbalzo con squash and stretch
- ricomposizione con ritardo dalla distanza al centro
- onda di rotazioni per colonna (pseudo-parenting tessera-forma)
- pattern (puntini, righe a 45°) come repeater

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.30 s): 22 forme entrano con back(2,2).out sfalsato di 0,045 s; gli squiggle e gli zigzag si disegnano (trim path)
- **sviluppo** (1.30–3.35 s): rotazioni a velocità diverse, rimbalzi con squash, piccole orbite
- **hero** (3.35–4.20 s): ricomposizione: le piastrelle si aprono dal centro e ogni forma si incastra nella sua cella; le quattro in più escono dal quadro
- **conclusione** (4.20–7.00 s): onda di rotazioni a 90° che attraversa la griglia da sinistra (domino), poi equilibrio

## Nel sistema
`produzione/motion-design-challenge/2d-backgrounds/B01-memphis/scena.mjs` (HyperFrames, SVG (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/2d-backgrounds/B01-memphis/concept.json`; MP4 di prova in `produzione/motion-design-challenge/2d-backgrounds/B01-memphis/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 2d-backgrounds/B01-memphis <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[trim-path-draw]]
- [[shape-pop]]
- [[motion-design-challenge]]
