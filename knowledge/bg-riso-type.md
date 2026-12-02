---
id: knowledge-bg-riso-type
slug: bg-riso-type
name: "Ritmo / Forma (background C13)"
category: knowledge
type: knowledge
keywords: ["background", "cambia parola", "fuori registro", "inchiostri in multiply", "lettere che si stirano", "motion design challenge", "risograph", "ritmo / forma", "sfondo animato", "tipografia risograph", "tipografia sperimentale"]
related: ["halftone-retino", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C13, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C13-riso-type/scena.mjs"
updated: 2026-11-30
---
# Ritmo / Forma — background C13

## Ricerca · tipografia risograph che si stira e cambia parola

## Regola
Combinazione di stili: Risograph × Experimental Typography

Parola gigante a tutta larghezza a metà quadro, ogni lettera in un inchiostro risograph diverso; macchie a retino giallo in alto a destra e blu in basso a sinistra; testo su cerchio, reticolo di «a» e fascia in contorno.

Tecniche:
- un canvas per inchiostro stampato in multiply (risograph)
- fuori registro per strato
- scala non uniforme per lettera (stretch)
- testo su cerchio
- retino procedurale
- dissolvenza di parola sotto deformazione

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–0.90 s): le lettere crescono dal basso una per una (back.out), le macchie respirano
- **sviluppo** (0.90–3.40 s): le lettere si stirano a onda, il reticolo di «a» pulsa, la fascia scorre, il cerchio gira
- **hero** (3.40–5.10 s): le lettere diventano barre verticali, sotto lo stiramento «RITMO» si dissolve in «FORMA», poi le lettere tornano con back.out
- **conclusione** (5.10–7.00 s): «FORMA» stampata, tutto il resto continua a muoversi piano

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C13-riso-type/scena.mjs` (HyperFrames, canvas 2D (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C13-riso-type/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C13-riso-type/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C13-riso-type <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[halftone-retino]]
- [[motion-design-challenge]]
