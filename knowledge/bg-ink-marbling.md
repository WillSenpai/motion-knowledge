---
id: knowledge-bg-ink-marbling
slug: bg-ink-marbling
name: "Ebru (background C12)"
category: knowledge
type: knowledge
keywords: ["background", "ebru", "inchiostro", "ink marbling", "liquido", "marmorizzazione", "motion design challenge", "pettine", "sfondo animato"]
related: ["motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C12, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C12-ink-marbling/scena.mjs"
updated: 2026-11-30
---
# Ebru — background C12

## Ricerca · marmorizzazione a inchiostro ebru che si piuma

## Regola
Combinazione di stili: Ink Marbling × Liquid Motion

Vasca di marmorizzazione a tutto quadro: bande d'inchiostro sul fondo, un fiore di gocce concentriche al centro, gocce minori ai lati; la composizione diventa un vortice a piuma attorno al centro.

Tecniche:
- marmorizzazione esatta: spostamento radiale delle gocce p' = c + (p−c)·√(1 + r²/|p−c|²) applicato all'inverso
- pettini come spostamenti periodici
- vortice come rotazione dipendente dal raggio
- ordine cronologico delle operazioni rispettato nello shader

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.40 s): le gocce cadono e si allargano (expo.out) spingendo il pattern che c'è sotto
- **sviluppo** (1.40–3.40 s): una passata di pettine trascina tutto in onde, poi cadono altre tre gocce
- **hero** (3.40–5.20 s): due pettini incrociati e il vortice formano il motivo a piuma attorno al centro
- **conclusione** (5.00–7.00 s): tre nuove gocce concentriche si posano intatte sul motivo; il vortice continua appena

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C12-ink-marbling/scena.mjs` (HyperFrames, shader GLSL su quad (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C12-ink-marbling/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C12-ink-marbling/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C12-ink-marbling <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[motion-design-challenge]]
