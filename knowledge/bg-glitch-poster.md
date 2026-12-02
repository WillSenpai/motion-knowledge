---
id: knowledge-bg-glitch-poster
slug: bg-glitch-poster
name: "Glitch Poster (background B10)"
category: knowledge
type: knowledge
keywords: ["background", "fuori registro", "glitch di stampa", "glitch poster", "manifesto", "motion design challenge", "poster", "risograph", "sfondo animato", "slit-scan"]
related: ["glitch-displacement", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept B10, costruito da zero; sorgente in produzione/motion-design-challenge/2d-backgrounds/B10-glitch-poster/scena.mjs"
updated: 2026-11-30
---
# Glitch Poster — background B10

## Ricerca · manifesto risograph con glitch fuori registro

## Regola
Manifesto editoriale in stampa risograph a tre inchiostri: titolo «SEGNALE / RUMORE», disco giallo, arco blu, colonna di testo e numero /07; le sovrapposizioni in multiply creano il quarto colore (arancio).

Tecniche:
- strati d'inchiostro separati in multiply (risograph)
- fuori registro come separazione cromatica
- displacement a strisce
- slit-scan (colonne stirate)
- frammentazione/ricostruzione a strisce
- rumore a 15 fps (distorsione temporale)

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–0.70 s): i tre passaggi di stampa entrano uno alla volta (giallo, rosa, blu) da direzioni diverse
- **sviluppo** (0.70–3.30 s): glitch temporizzati su sette battiti: fuori registro degli strati, strisce orizzontali spostate, colonne che colano (slit-scan), barra rosa
- **hero** (3.50–5.00 s): il manifesto si frantuma in 24 strisce verticali che scivolano in versi alterni e poi si ricompongono con back.out sfalsato
- **conclusione** (5.00–7.00 s): manifesto pulito, un ultimo guizzo a 6,3 s

## Nota
Volutamente diverso da A05: qui il glitch è di stampa e piatto, là digitale e tridimensionale.

## Nel sistema
`produzione/motion-design-challenge/2d-backgrounds/B10-glitch-poster/scena.mjs` (HyperFrames, canvas 2D (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/2d-backgrounds/B10-glitch-poster/concept.json`; MP4 di prova in `produzione/motion-design-challenge/2d-backgrounds/B10-glitch-poster/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 2d-backgrounds/B10-glitch-poster <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[glitch-displacement]]
- [[motion-design-challenge]]
