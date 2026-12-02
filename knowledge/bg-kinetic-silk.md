---
id: knowledge-bg-kinetic-silk
slug: bg-kinetic-silk
name: "Kinetic Silk Ribbons (background A06)"
category: knowledge
type: knowledge
keywords: ["anisotropo", "background", "kinetic silk ribbons", "motion design challenge", "nastri", "nodo torico", "raso", "ribbon", "seta", "sfondo animato", "treccia"]
related: ["animazione-secondaria-a-strati", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept A06, costruito da zero; sorgente in produzione/motion-design-challenge/3d-backgrounds/A06-kinetic-silk/scena.py"
updated: 2026-11-30
---
# Kinetic Silk Ribbons — background A06

## Ricerca · nastri di seta che si intrecciano e diventano un nodo

## Regola
Treccia orizzontale a tutta larghezza su fondo blu notte; luce calda da sinistra e controluce fredda che stacca le pieghe; profondità di campo stretta.

Tecniche:
- linee centrali parametriche con morph treccia → nodo torico
- riferimento mobile con torsione
- sezione con pieghe animate
- raso anisotropo con tangenti UV e sheen
- srotolamento con easing power3
- passaggio davanti alla camera con DOF

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.90 s): i quattro nastri si srotolano da sinistra uno dopo l'altro
- **sviluppo** (1.90–3.30 s): la treccia gira su sé stessa, le pieghe scorrono lungo il raso
- **hero** (3.30–5.00 s): il nastro oro si stacca e passa davanti alla camera, sfocato, come un'onda
- **trasformazione e conclusione** (4.40–7.00 s): i nastri si raccolgono in un nodo torico (2,3) a quattro trefoli che gira lento

## Nel sistema
`produzione/motion-design-challenge/3d-backgrounds/A06-kinetic-silk/scena.py` (Blender 4.4 Cycles (scena.py)); direzione artistica e palette in `produzione/motion-design-challenge/3d-backgrounds/A06-kinetic-silk/concept.json`; MP4 di prova in `produzione/motion-design-challenge/3d-backgrounds/A06-kinetic-silk/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 3d-backgrounds/A06-kinetic-silk <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[animazione-secondaria-a-strati]]
- [[motion-design-challenge]]
