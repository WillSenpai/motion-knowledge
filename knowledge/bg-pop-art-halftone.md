---
id: knowledge-bg-pop-art-halftone
slug: bg-pop-art-halftone
name: "Pop Art Halftone (background B04)"
category: knowledge
type: knowledge
keywords: ["background", "ben-day", "fumetto", "halftone", "motion design challenge", "pop art", "pop art halftone", "retino", "sfondo animato", "stella"]
related: ["motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept B04, costruito da zero; sorgente in produzione/motion-design-challenge/2d-backgrounds/B04-pop-art-halftone/scena.mjs"
updated: 2026-11-30
---
# Pop Art Halftone — background B04

## Ricerca · retino pop art con esplosione a stella da fumetto

## Regola
Stampa a retino su carta: prima un campo libero, poi tre vignette con gronde nere (gradiente giallo-magenta, sfera ciano ombreggiata a punti, magenta), infine una stella a fumetto a tutto quadro con linee cinetiche.

Tecniche:
- retino Ben-Day a tre griglie ruotate (0°, 15°, 75°)
- punti con raggio = √valore e antialias fwidth
- stampa in moltiplicazione (CMY)
- stella procedurale con contorno d'inchiostro
- zoom del retino come transizione (matte)
- linee cinetiche radiali

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.10 s): il retino si carica (punti che crescono), una piccola stella pulsa al centro
- **sviluppo** (0.90–3.35 s): si chiudono tre vignette, ognuna con i suoi inchiostri; i campi di valore scorrono, la sfera ondeggia
- **hero** (3.40–4.60 s): la stella esplode (back.out), il passo del retino si ingrandisce dal centro come zoom-wipe e sotto lo zoom gli inchiostri si scambiano
- **conclusione** (4.60–7.00 s): esplosione stabile con linee cinetiche che ruotano, la stella si ritira appena

## Nel sistema
`produzione/motion-design-challenge/2d-backgrounds/B04-pop-art-halftone/scena.mjs` (HyperFrames, shader GLSL su quad (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/2d-backgrounds/B04-pop-art-halftone/concept.json`; MP4 di prova in `produzione/motion-design-challenge/2d-backgrounds/B04-pop-art-halftone/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 2d-backgrounds/B04-pop-art-halftone <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[motion-design-challenge]]
