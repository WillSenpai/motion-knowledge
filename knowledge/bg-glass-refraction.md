---
id: knowledge-bg-glass-refraction
slug: bg-glass-refraction
name: "Glass Refraction Universe (background A03)"
category: knowledge
type: knowledge
keywords: ["arcobaleno", "background", "caustiche", "dispersione", "glass refraction universe", "motion design challenge", "prisma", "rifrazione", "sfondo animato", "spettro", "vetro"]
related: ["vetro-distorsione-displacement", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept A03, costruito da zero; sorgente in produzione/motion-design-challenge/3d-backgrounds/A03-glass-refraction/scena.py"
updated: 2026-11-30
---
# Glass Refraction Universe — background A03

## Ricerca · prisma di vetro che apre la luce in uno spettro

## Regola
Fuga bassa tra prismi verticali e sfere di vetro su un piano d'ardesia lucido; un fascio caldo entra da sinistra nella nebbia e colpisce il prisma centrale, che lo apre in uno spettro. Fondale curvo a gradiente turchese/blu che i vetri rifrangono.

Tecniche:
- dispersione con tre BSDF vetro (IOR 1,49/1,52/1,555 per canale)
- caustiche MNEE dal fascio sui prismi
- volume limitato per i raggi visibili
- ventaglio spettrale con sei spot colorati guidati dalla rotazione del prisma
- carrello con parallax e DOF

## Tempi (7 s, 30 fps)
- **introduzione** (0.00–1.50 s): buio blu; il fascio si accende e illumina via via i vetri; la camera avanza bassa
- **sviluppo** (1.50–3.80 s): carrello laterale tra i prismi (parallax), i prismi ruotano su sé stessi e le rifrazioni scorrono
- **hero** (3.80–5.20 s): il fascio attraversa il prisma centrale e il ventaglio spettrale si apre e spazza il piano mentre il prisma ruota
- **conclusione** (5.20–7.00 s): la camera si ferma sul prisma con lo spettro sul pavimento; le rotazioni rallentano fino a fermarsi

## Nel sistema
`produzione/motion-design-challenge/3d-backgrounds/A03-glass-refraction/scena.py` (Blender 4.4 Cycles, profilo vetro (scena.py)); direzione artistica e palette in `produzione/motion-design-challenge/3d-backgrounds/A03-glass-refraction/concept.json`; MP4 di prova in `produzione/motion-design-challenge/3d-backgrounds/A03-glass-refraction/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 3d-backgrounds/A03-glass-refraction <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[vetro-distorsione-displacement]]
- [[motion-design-challenge]]
