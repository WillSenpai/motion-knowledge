---
id: knowledge-bg-blueprint-cyber
slug: bg-blueprint-cyber
name: "Neo-Kyoto Works (background C06)"
category: knowledge
type: knowledge
keywords: ["background", "blueprint", "cyberpunk", "disegno tecnico", "motion design challenge", "neo-kyoto works", "neon", "quote", "sfondo animato", "tavola tecnica"]
related: ["line-draw-text-reveal", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C06, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C06-blueprint-cyber/scena.mjs"
updated: 2026-11-30
---
# Neo-Kyoto Works — background C06

## Ricerca · progetto tecnico blueprint che si accende al neon cyberpunk

## Regola
Combinazione di stili: Technical Blueprint × Cyberpunk

Tavola tecnica su griglia a due passi: turbina a iride al centro-sinistra con quote e richiami, ingranaggi in colonna a destra, dati scorrevoli al bordo, cartiglio in basso a sinistra, striscia di pericolo.

Tecniche:
- trim path su tutte le linee
- vista esplosa con trasformazione isometrica
- colore e bagliore interpolati (feGaussianBlur animato)
- testo su dati che scorre
- pattern a strisce in scorrimento

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.20 s): il disegno si traccia a linee (trim sfalsato), compaiono cartiglio e dati
- **sviluppo** (1.20–3.50 s): le pale girano, le quote si disegnano, gli ingranaggi si accendono, il mirino insegue e aggancia il mozzo
- **hero** (3.50–5.20 s): vista esplosa: gli strati si separano lungo l'asse in prospettiva e il blueprint si accende in neon ciano e magenta con bagliore
- **conclusione** (5.20–7.00 s): il pezzo si ricompone (back.inOut), il neon resta acceso al 65%

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C06-blueprint-cyber/scena.mjs` (HyperFrames, SVG con filtri (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C06-blueprint-cyber/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C06-blueprint-cyber/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C06-blueprint-cyber <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[line-draw-text-reveal]]
- [[motion-design-challenge]]
