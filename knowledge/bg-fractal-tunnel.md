---
id: knowledge-bg-fractal-tunnel
slug: bg-fractal-tunnel
name: "Fractal Tunnel (background A04)"
category: knowledge
type: knowledge
keywords: ["background", "caleidoscopio", "fly-through", "fractal tunnel", "frattale", "menger", "motion design challenge", "raymarching", "sfondo animato", "tunnel"]
related: ["tunnel-3d", "corridoio-3d-volumetrico-webgl", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept A04, costruito da zero; sorgente in produzione/motion-design-challenge/3d-backgrounds/A04-fractal-tunnel/scena.mjs"
updated: 2026-11-30
---
# Fractal Tunnel — background A04

## Ricerca · volo dentro un tunnel frattale raymarching

## Regola
Prospettiva centrale: il punto di fuga è il focus; le pareti frattali scorrono ai bordi.

Tecniche:
- spugna di Menger infinita (formula Quilez) con livelli frazionari
- rotazione per livello
- settori polari specchiati senza cuciture
- luce puntiforme che viaggia con la camera + AO dai passi
- motion blur a 4 sotto-istanti (otturatore 126°)

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.50 s): corridoio quadrato nella nebbia, la luce sale, la camera accelera
- **sviluppo** (1.50–3.50 s): livelli di Menger crescono, fold ruotati, torsione e stringimento del corridoio
- **hero** (3.50–5.10 s): roll di 90°, accelerazione, lampo a 4,3 s che nasconde la ricomposizione in caleidoscopio esagonale
- **conclusione** (5.10–7.00 s): decelerazione (power3.out) sul caleidoscopio stabile

## Nel sistema
`produzione/motion-design-challenge/3d-backgrounds/A04-fractal-tunnel/scena.mjs` (HyperFrames + Three.js r187, raymarching GLSL (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/3d-backgrounds/A04-fractal-tunnel/concept.json`; MP4 di prova in `produzione/motion-design-challenge/3d-backgrounds/A04-fractal-tunnel/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 3d-backgrounds/A04-fractal-tunnel <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[tunnel-3d]]
- [[corridoio-3d-volumetrico-webgl]]
- [[motion-design-challenge]]
