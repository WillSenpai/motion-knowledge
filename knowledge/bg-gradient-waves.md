---
id: knowledge-bg-gradient-waves
slug: bg-gradient-waves
name: "Gradient Waves (background B08)"
category: knowledge
type: knowledge
keywords: ["background", "gradient waves", "gradiente", "maschera circolare", "motion design challenge", "onde", "sfondo animato", "strati", "tramonto"]
related: ["motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept B08, costruito da zero; sorgente in produzione/motion-design-challenge/2d-backgrounds/B08-gradient-waves/scena.mjs"
updated: 2026-11-30
---
# Gradient Waves — background B08

## Ricerca · onde di gradiente a strati con tramonto che diventa notte

## Regola
Orizzonte a nove fasce sovrapposte sotto un sole con alone; ogni fascia ha gradiente e filo di cresta; due scene identiche (tramonto e notte) separate da una maschera circolare.

Tecniche:
- onde come somma di seni a ritmi diversi
- cresta viaggiante con ritardo per fascia (overlapping)
- gradienti per livello con stop animati
- maschera circolare che rivela la seconda tavolozza
- alone radiale
- grana animata

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.40 s): le fasce salgono dal basso una dopo l'altra (power3.out), il sole sorge
- **sviluppo** (1.40–3.30 s): onde viaggianti con frequenze e velocità diverse per fascia; i gradienti scorrono
- **hero** (3.30–5.20 s): una cresta attraversa da sinistra a destra a cascata (70 ms tra le fasce); dal sole si allarga un cerchio-maschera che ridipinge la scena in notte
- **conclusione** (5.20–7.00 s): il mare si calma (ampiezza −55%), stelle e luna-sole fermi

## Nel sistema
`produzione/motion-design-challenge/2d-backgrounds/B08-gradient-waves/scena.mjs` (HyperFrames, SVG (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/2d-backgrounds/B08-gradient-waves/concept.json`; MP4 di prova in `produzione/motion-design-challenge/2d-backgrounds/B08-gradient-waves/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 2d-backgrounds/B08-gradient-waves <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[motion-design-challenge]]
