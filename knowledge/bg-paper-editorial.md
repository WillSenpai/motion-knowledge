---
id: knowledge-bg-paper-editorial
slug: bg-paper-editorial
name: "Cut & Print (background C04)"
category: knowledge
type: knowledge
keywords: ["background", "capolettera", "cut & print", "editorial", "impaginazione", "motion design challenge", "pagina che si volta", "rivista", "sfogliare", "sfondo animato"]
related: ["ritaglio-carta-contorno", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C04, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C04-paper-editorial/scena.mjs"
updated: 2026-11-30
---
# Cut & Print — background C04

## Ricerca · rivista impaginata con capolettera e pagina che si volta

## Regola
Combinazione di stili: Paper Cutout × Editorial Design

Doppia pagina di rivista su un tavolo blu notte, con coriandoli di carta ai lati; a sinistra il capolettera A e il titolo, a destra strisce strappate, citazione fissata col nastro e dischi impilati.

Tecniche:
- grana di carta (feTurbulence + feDiffuseLighting)
- bordi strappati (feDisplacementMap)
- ombre portate per strato
- girata di pagina con scaleX attorno alla piega
- testo come righe che si allungano (trim)
- capolettera in parallasse a strati

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–0.90 s): il libro si posa sul tavolo, il capolettera si separa in strati, le strisce si srotolano
- **sviluppo** (0.90–3.40 s): il testo si scrive riga per riga, la citazione cade inclinata e il nastro la fissa, i dischi si impilano
- **hero** (3.45–4.75 s): la pagina destra gira attorno alla piega con ombra e scopre la seconda doppia pagina
- **conclusione** (4.75–7.00 s): nella nuova doppia pagina i dischi concentrici crescono e il testo si scrive; i coriandoli fluttuano

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C04-paper-editorial/scena.mjs` (HyperFrames, SVG con filtri (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C04-paper-editorial/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C04-paper-editorial/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C04-paper-editorial <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[ritaglio-carta-contorno]]
- [[motion-design-challenge]]
