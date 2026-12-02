---
id: knowledge-bg-vapor-brutal
slug: bg-vapor-brutal
name: "Error 404 Paradise (background C03)"
category: knowledge
type: knowledge
keywords: ["background", "error 404 paradise", "errore 404", "finestre di sistema", "griglia rosa", "motion design challenge", "neo brutalism", "palme", "sfondo animato", "vaporwave"]
related: ["crt-tv-look", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C03, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C03-vapor-brutal/scena.mjs"
updated: 2026-11-30
---
# Error 404 Paradise — background C03

## Ricerca · vaporwave brutalista con finestre di errore e busto

## Regola
Combinazione di stili: Vaporwave × Neo-Brutalism

Tramonto vaporwave (sole a bande, pavimento a scacchi in prospettiva, palme) incorniciato da finestre di sistema brutaliste con bordo 6 px e ombra piena; la finestra della colonna a destra, il caricamento a sinistra.

Tecniche:
- marmo con feTurbulence colorato
- volume cilindrico finto con gradiente e scanalature compresse ai bordi
- pavimento prospettico procedurale
- sole a bande in clipPath
- finestre brutaliste con ombra piena
- cascata e collasso sfalsati

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.20 s): il sole sale, la finestra della colonna cade con back.out, compare il caricamento
- **sviluppo** (1.20–3.40 s): le finestre d'errore compaiono una dopo l'altra (back.out), il caricamento si riempie, le scanalature scorrono (finta rotazione del cilindro)
- **hero** (3.40–5.00 s): le finestre d'errore si allineano in cascata, poi collassano verso il centro mentre la finestra della colonna si espande quasi a tutto schermo
- **conclusione** (5.00–7.00 s): la colonna davanti al tramonto dentro la finestra grande; il cursore arriva e clicca la X

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C03-vapor-brutal/scena.mjs` (HyperFrames, SVG con filtri (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C03-vapor-brutal/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C03-vapor-brutal/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C03-vapor-brutal <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[crt-tv-look]]
- [[motion-design-challenge]]
