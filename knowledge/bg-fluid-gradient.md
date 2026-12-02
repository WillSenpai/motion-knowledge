---
id: knowledge-bg-fluid-gradient
slug: bg-fluid-gradient
name: "Fluid Gradient Mesh (background A02)"
category: knowledge
type: knowledge
keywords: ["background", "fluid gradient mesh", "fusione", "gradient mesh", "lamine", "motion design challenge", "nastri di luce", "sfondo animato", "traslucido", "vertex shader"]
related: ["animazione-secondaria-a-strati", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept A02, costruito da zero; sorgente in produzione/motion-design-challenge/3d-backgrounds/A02-fluid-gradient/scena.mjs"
updated: 2026-11-30
---
# Fluid Gradient Mesh — background A02

## Ricerca · lamine di gradiente traslucide che si fondono in una sola onda

## Regola
Quattro fasce traslucide diagonali su fondo viola-notte: il vuoto tra le fasce fa leggere la sovrapposizione; filo di luce sui bordi.

Tecniche:
- displacement nel vertex shader (simplex a 2 ottave)
- normali per differenze finite
- gradiente a 4 colori ciclico
- fusione e separazione per interpolazione di offset e rumore condiviso
- fresnel e filo di bordo
- grana deterministica

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.60 s): le fasce si rivelano una dopo l'altra con un fronte morbido e salgono in posizione
- **sviluppo** (1.60–3.15 s): onde a ritmi diversi per livello, colori che scorrono
- **hero** (3.15–4.75 s): le quattro fasce si fondono in un'unica superficie; una cresta la attraversa
- **conclusione** (4.75–7.00 s): si risfogliano con torsione e assestamento (back.out), le onde si calmano

## Nel sistema
`produzione/motion-design-challenge/3d-backgrounds/A02-fluid-gradient/scena.mjs` (HyperFrames + Three.js r187, shader propri (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/3d-backgrounds/A02-fluid-gradient/concept.json`; MP4 di prova in `produzione/motion-design-challenge/3d-backgrounds/A02-fluid-gradient/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 3d-backgrounds/A02-fluid-gradient <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[animazione-secondaria-a-strati]]
- [[motion-design-challenge]]
