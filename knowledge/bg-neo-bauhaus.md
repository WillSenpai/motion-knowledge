---
id: knowledge-bg-neo-bauhaus
slug: bg-neo-bauhaus
name: "Neo Bauhaus (background B09)"
category: knowledge
type: knowledge
keywords: ["background", "bauhaus", "forme primarie", "motion design challenge", "neo bauhaus", "quarti di cerchio", "sfondo animato", "tessere", "truchet"]
related: ["trim-path-draw", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept B09, costruito da zero; sorgente in produzione/motion-design-challenge/2d-backgrounds/B09-neo-bauhaus/scena.mjs"
updated: 2026-11-30
---
# Neo Bauhaus — background B09

## Ricerca · tessere bauhaus che ruotano e formano archi di truchet

## Regola
Griglia 8 × 4 di tessere da 240 px su campo nero: ogni tessera ha un fondo primario e una figura (quarto di cerchio, semicerchio, cerchio, triangolo, linee) ritagliata nel modulo.

Tecniche:
- griglia modulare con figure primarie
- clipPath per tessera (matte)
- rotazioni a tempo (battute) con back.out
- trim path sugli archi
- tassellatura di Truchet orientata (generazione di una struttura nuova)
- stagger diagonale

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–0.90 s): le tessere compaiono in diagonale (back.out), le linee si tracciano
- **sviluppo** (1.40–3.30 s): quattro battute da 0,5 s: a ogni battuta circa metà delle figure ruota di 90° con overshoot, creando incastri sempre diversi
- **hero** (3.40–4.50 s): le figure si ritirano ruotando, crescono archi di Truchet orientati a scacchiera: le curve si saldano oltre i bordi e generano cerchi tricolori continui
- **conclusione** (5.20–7.00 s): un'onda di respiro di scala attraversa la griglia per colonne; la struttura resta

## Nel sistema
`produzione/motion-design-challenge/2d-backgrounds/B09-neo-bauhaus/scena.mjs` (HyperFrames, SVG (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/2d-backgrounds/B09-neo-bauhaus/concept.json`; MP4 di prova in `produzione/motion-design-challenge/2d-backgrounds/B09-neo-bauhaus/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 2d-backgrounds/B09-neo-bauhaus <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[trim-path-draw]]
- [[motion-design-challenge]]
