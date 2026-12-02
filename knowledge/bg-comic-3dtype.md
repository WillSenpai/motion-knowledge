---
id: knowledge-bg-comic-3dtype
slug: bg-comic-3dtype
name: "BOOM! (background C10)"
category: knowledge
type: knowledge
keywords: ["background", "boom!", "comic", "contorno inverted hull", "fumetto", "motion design challenge", "pop art", "sfondo animato", "tipografia 3d", "toon"]
related: ["halftone-retino", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C10, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C10-comic-3dtype/scena.mjs"
updated: 2026-11-30
---
# BOOM! — background C10

## Ricerca · fumetto pop con scritta 3d boom

## Regola
Combinazione di stili: Comic Pop Art × 3D Typography

Vignetta a tutto quadro con cornice nera: raggi gialli e rossi con retino ciano, stella esplosiva crema al centro, «BOOM!» 3D davanti; «POW» e «ZAP» negli angoli opposti, punti esclamativi in orbita.

Tecniche:
- testo 3D per lettera con perno al centro
- toon shading a 3 toni (gradientMap)
- contorno inverted hull spinto lungo le normali
- fondale a raggi, retino e linee cinetiche in shader
- esplosione per lettera con direzione casuale seminata

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–0.90 s): le lettere cadono una per una (0,13 s) con squash all'atterraggio, la stella esplode
- **sviluppo** (0.90–3.50 s): POW e ZAP spuntano, i punti esclamativi entrano in orbita, le lettere oscillano e il gruppo gira
- **hero** (3.50–4.60 s): lampo del retino e le lettere esplodono verso la camera ruotando, la stella si gonfia
- **conclusione** (4.60–7.00 s): le lettere tornano al loro posto con back.out e la parola si ricompone

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C10-comic-3dtype/scena.mjs` (HyperFrames + Three.js r187 (testo3d del kit, toon) (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C10-comic-3dtype/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C10-comic-3dtype/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C10-comic-3dtype <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[halftone-retino]]
- [[motion-design-challenge]]
