---
id: knowledge-bg-stained-voronoi
slug: bg-stained-voronoi
name: "Rosone (background C20)"
category: knowledge
type: knowledge
keywords: ["background", "motion design challenge", "piombatura", "rosone", "sfondo animato", "stained glass", "vetrata", "vetro colorato", "voronoi"]
related: ["motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C20, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C20-stained-voronoi/scena.mjs"
updated: 2026-11-30
---
# Rosone — background C20

## Ricerca · vetrata a rosone con celle di voronoi

## Regola
Combinazione di stili: Stained Glass × Voronoi generativo

Rosone circolare al centro a simmetria 12, circondato da una vetrata a Voronoi libero a tutto quadro; due archi a sesto acuto per lato in piombo; raggi di luce che escono dal rosone; vignetta da navata.

Tecniche:
- Voronoi con distanza esatta dal bordo (F2-F1)
- Voronoi in coordinate polari con piegatura a specchio (simmetria 12)
- piombatura come soglia sulla distanza dal bordo
- onda gaussiana radiale di luce
- god rays procedurali per angolo

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.40 s): la piombatura si stringe da larga e scura a sottile e scopre il vetro, la luce sale
- **sviluppo** (1.40–3.60 s): le celle esterne respirano (semi in movimento), i colori ciclano piano, compaiono i raggi
- **hero** (3.60–5.20 s): il sole passa dietro: un'onda di luce radiale accende le celle, il rosone ruota di uno spicchio e la densità delle celle raddoppia
- **conclusione** (5.20–7.00 s): la densità torna, la luce si assesta, i raggi restano morbidi

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C20-stained-voronoi/scena.mjs` (HyperFrames, shader GLSL a quad (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C20-stained-voronoi/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C20-stained-voronoi/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C20-stained-voronoi <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[motion-design-challenge]]
