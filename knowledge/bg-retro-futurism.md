---
id: knowledge-bg-retro-futurism
slug: bg-retro-futurism
name: "Retro Futurism (background B12)"
category: knowledge
type: knowledge
keywords: ["background", "griglia prospettica", "motion design challenge", "neon", "retro futurism", "retro futurismo", "sfondo animato", "sole a bande", "synthwave", "vhs"]
related: ["crt-tv-look", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept B12, costruito da zero; sorgente in produzione/motion-design-challenge/2d-backgrounds/B12-retro-futurism/scena.mjs"
updated: 2026-11-30
---
# Retro Futurism — background B12

## Ricerca · griglia retro futurista synthwave con sole a bande

## Regola
Orizzonte basso: cielo stellato con sole a bande, due creste di montagne con filo neon, pavimento a griglia prospettica che fugge al centro; texture VHS su tutto.

Tecniche:
- ray-cast analitico su piano/half-pipe (deformazione prospettica esatta)
- griglia con antialias fwidth (in flusso uniforme)
- sole a bande procedurali
- eclissi con corona
- VHS: sbavatura RGB, scanline, banda di tracking, tremolio di riga
- velocità come chiavi di posizione

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–2.20 s): la griglia si accende dalla camera verso l'orizzonte, il sole sorge, le montagne salgono
- **sviluppo** (1.30–3.40 s): scorrimento costante della griglia, le fessure del sole scorrono e si allargano verso il basso, stelle che pulsano
- **hero** (3.40–5.30 s): strappo di tracking VHS, poi la griglia si piega in un half-pipe (ray-cast su y = −h + b·x²), la velocità sale e un disco eclissa il sole lasciando la corona
- **conclusione** (5.10–7.00 s): la griglia si riappiattisce con back.out, decelera; ultimo strappo di tracking a 6,75 s

## Nel sistema
`produzione/motion-design-challenge/2d-backgrounds/B12-retro-futurism/scena.mjs` (HyperFrames, shader GLSL su quad (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/2d-backgrounds/B12-retro-futurism/concept.json`; MP4 di prova in `produzione/motion-design-challenge/2d-backgrounds/B12-retro-futurism/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 2d-backgrounds/B12-retro-futurism <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[crt-tv-look]]
- [[motion-design-challenge]]
