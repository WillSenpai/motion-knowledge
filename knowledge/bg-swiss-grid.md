---
id: knowledge-bg-swiss-grid
slug: bg-swiss-grid
name: "Swiss Experimental Grid (background B05)"
category: knowledge
type: knowledge
keywords: ["background", "blocchi", "griglia svizzera", "impaginazione", "modulare", "motion design challenge", "sfondo animato", "swiss", "swiss experimental grid", "tipografia"]
related: ["motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept B05, costruito da zero; sorgente in produzione/motion-design-challenge/2d-backgrounds/B05-swiss-grid/scena.mjs"
updated: 2026-11-30
---
# Swiss Experimental Grid — background B05

## Ricerca · griglia svizzera con blocchi che si ricompongono

## Regola
Griglia 12 × 8 con margine 72 px e gronda 16 px; blocchi in rosso, nero e blu solo su moduli interi; titolo «Raster» nella sua zona riservata; didascalie in mono con le misure vere della griglia.

Tecniche:
- griglia modulare con coordinate reali
- un solo controller di layout interpolato (null)
- wipe di crescita per asse
- transizione modulare blocco → modulo → blocco
- fascia di testo in scorrimento
- tracking animato
- didascalie con dati veri (misure, tempo)

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–0.80 s): le regole si tracciano, i blocchi crescono dal loro angolo (larghezza, poi altezza) con expo.out sfalsato
- **sviluppo** (1.10–3.30 s): una fascia nera con testo attraversa la composizione; i blocchi si riallineano nell'impaginazione B (expo.inOut)
- **hero** (3.40–5.00 s): scomposizione: ogni blocco si riduce a un modulo singolo, gira di 90°/180°/270° e si ricompone nell'impaginazione C; il titolo apre il tracking e sale nella fascia rossa
- **conclusione** (5.00–7.00 s): impaginazione C ferma; le didascalie riportano layout e tempo

## Nel sistema
`produzione/motion-design-challenge/2d-backgrounds/B05-swiss-grid/scena.mjs` (HyperFrames, SVG + Inter / JetBrains Mono (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/2d-backgrounds/B05-swiss-grid/concept.json`; MP4 di prova in `produzione/motion-design-challenge/2d-backgrounds/B05-swiss-grid/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 2d-backgrounds/B05-swiss-grid <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[motion-design-challenge]]
