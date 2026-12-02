---
id: knowledge-bg-brutal-swiss
slug: bg-brutal-swiss
name: "Grid Brutal (background C01)"
category: knowledge
type: knowledge
keywords: ["background", "blocchi", "grid brutal", "griglia svizzera", "helvetica", "motion design challenge", "neo brutalism", "ombre piene", "sfondo animato", "swiss design"]
related: ["grid-background", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C01, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C01-brutal-swiss/scena.mjs"
updated: 2026-11-30
---
# Grid Brutal — background C01

## Ricerca · griglia svizzera brutalista con blocchi che sbattono

## Regola
Combinazione di stili: Neo-Brutalism × Swiss Design

Griglia svizzera a 12 colonne; il numerale «07» gigante a sinistra, tagliato da una finestra e attraversato da una barra rossa; a destra moduli brutalisti (bordo 5 px, ombra piena) allineati alle colonne.

Tecniche:
- griglia modulare con un'unica funzione di layout interpolata
- rullo di cifre in clipPath
- ombre piene animate
- testo su percorso
- trim delle regole
- banda a scacchi in loop

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.10 s): le colonne si tracciano, il numerale sale nella finestra, i moduli cadono sul loro posto e aprono l'ombra
- **sviluppo** (1.10–3.45 s): barra rossa che attraversa, regole che si disegnano, scansione del codice a barre, bollino che gira, banda che scorre
- **hero** (3.45–4.70 s): il rullo porta 07 a 08 mentre tutti i moduli si riallineano su una nuova impaginazione (expo.inOut sfalsato) e le ombre si allungano
- **conclusione** (4.70–7.00 s): impaginazione B ferma, la scheda dice 08/12, bollino e banda continuano

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C01-brutal-swiss/scena.mjs` (HyperFrames, SVG + Archivo Black / Inter / JetBrains Mono (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C01-brutal-swiss/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C01-brutal-swiss/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C01-brutal-swiss <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[grid-background]]
- [[motion-design-challenge]]
