---
id: knowledge-bg-iso-memphis
slug: bg-iso-memphis
name: "Piazza Iso (background C14)"
category: knowledge
type: knowledge
keywords: ["background", "isometric world", "isometrico", "memphis", "motion design challenge", "padiglione", "pattern", "piazza iso", "proiezione isometrica", "sfondo animato"]
related: ["motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C14, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C14-iso-memphis/scena.mjs"
updated: 2026-11-30
---
# Piazza Iso — background C14

## Ricerca · piazza isometrica memphis con padiglione a gradoni

## Regola
Combinazione di stili: Isometric World × Memphis

Piazza isometrica a scacchiera che riempie il quadro; padiglione a gradoni al centro, blocchi e cilindri a motivi Memphis attorno, piscina a sinistra, sentiero tratteggiato circolare, squiggle negli angoli.

Tecniche:
- proiezione isometrica calcolata
- ordinamento dei pezzi per profondità (x+y)
- pattern Memphis sulle facce
- onda di salti con ritardo dalla diagonale
- crescita dal suolo con back.out

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.40 s): il lastrico si posa a onda dall'angolo, i blocchi crescono dal suolo uno dopo l'altro, il padiglione si alza
- **sviluppo** (1.40–3.40 s): la pallina percorre il sentiero rimbalzando, la piscina ondeggia, gli squiggle si disegnano e ondeggiano
- **hero** (3.40–4.80 s): il padiglione cresce di tre piani con pop sfalsato e un'onda di salti attraversa i blocchi in diagonale
- **conclusione** (4.80–7.00 s): la piazza si assesta, la camera (scala e traslazione) scivola piano

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C14-iso-memphis/scena.mjs` (HyperFrames, SVG con proiezione isometrica calcolata (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C14-iso-memphis/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C14-iso-memphis/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C14-iso-memphis <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[motion-design-challenge]]
