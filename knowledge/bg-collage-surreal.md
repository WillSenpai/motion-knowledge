---
id: knowledge-bg-collage-surreal
slug: bg-collage-surreal
name: "La Porta del Giorno (background C08)"
category: knowledge
type: knowledge
keywords: ["background", "carta strappata", "collage", "la porta del giorno", "massimalista", "motion design challenge", "porta", "ritagli", "sfondo animato", "surrealismo"]
related: ["ritaglio-carta-contorno", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C08, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C08-collage-surreal/scena.mjs"
updated: 2026-11-30
---
# La Porta del Giorno — background C08

## Ricerca · collage surrealista con porta nel cielo

## Regola
Combinazione di stili: Maximalist Collage × Surrealismo

Collage di ritagli con ombre da carta incollata: cielo al tramonto con raggi a strisce, deserto a scacchi, al centro una porta in piedi; attorno scala a pois, nuvole a retino, pesce volante, orologio molle, scala a pioli, timbri.

Tecniche:
- pattern SVG come texture di carta (righe, pois, scacchi, retino, stelle)
- ombre da carta incollata
- bordi strappati (feDisplacementMap)
- apertura in prospettiva (scala + skew sul cardine)
- maschera che si espande (clipPath)
- morph del percorso (orologio che cola)

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.20 s): i ritagli vengono «incollati» uno dopo l'altro (scivolano con una piccola rotazione e back.out)
- **sviluppo** (1.20–3.40 s): il pesce attraversa il cielo, le nuvole viaggiano, i raggi ruotano, l'orologio comincia a colare
- **hero** (3.40–5.00 s): la porta si spalanca e dietro c'è la notte: il vano si allarga a tutto il quadro portando con sé la luna
- **conclusione** (5.00–7.00 s): il mondo è diventato notte; i ritagli restano, la luna sale, l'orologio è sciolto

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C08-collage-surreal/scena.mjs` (HyperFrames, SVG con pattern e filtri (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C08-collage-surreal/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C08-collage-surreal/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C08-collage-surreal <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[ritaglio-carta-contorno]]
- [[motion-design-challenge]]
