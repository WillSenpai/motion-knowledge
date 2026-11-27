---
id: knowledge-sfondo-mesh-grana-profondita
slug: sfondo-mesh-grana-profondita
name: "Sfondo mesh con grana e profondità, uno per scena"
category: knowledge
type: knowledge
keywords: [sfondo, background, mesh gradient, gradiente mesh, grana, grain, pellicola, vignetta, bokeh, profondità, aurora, light sweep, sfondo animato]
related: [null-camera-rig]
source: "Catalogo HyperFrames (aurora-drift, grain-overlay, mk-background, mesh-gradient) e preset After Effects/Framer «Grainy Gradient», «Mesh Gradient Effect»; applicato in produzione/ore-libere-hf/build.mjs (26/11/2026)"
updated: 2026-11-26
---
# Sfondo mesh con grana e profondità, uno per scena

## Ricerca · sfondo animato di qualità, non piatto, che cambia con la scena

## Regola
- **Mesh:** 4 grandi macchie di colore (diametro 1050-1200 px su 1080×1920) con `radial-gradient` e `filter: blur(70px)`, sparse ai quattro quadranti. Ognuna deriva su un percorso diverso (3 tappe `sine.inOut`, sinusoidi sfasate) con scala che respira (±12%). Su fondi scuri `mix-blend-mode: screen` (aurora).
- **Grana:** texture SVG `feTurbulence` (baseFrequency 0,8, 3 ottave) in `background-image` 256 px, opacità circa 7%, `multiply`. Si muove a scatti con `backgroundPosition` ed `ease: steps(n)` (12 scatti al secondo) invece dei keyframe CSS, così resta ricercabile.
- **Vignetta** radiale (16% ai bordi) e **luce** che attraversa (banda bianca sfocata a 18°, 22%).
- **Profondità:** un motivo a tema grande e fuori fuoco (quadrante d'orologio, fogli di calendario, luna, bokeh, stelle in due strati di parallasse, raggi mascherati), con movimento lineare lento.
- **Una palette per scena** (lavoro grigio acciaio, sonno lavanda, faccende sabbia, ore libere pesca, sera aurora indaco e viola, energia alba): ogni scena è un `.clip` separato, con dissolvenze incrociate di 0,6 s.
- Le macchie restano in toni chiari: caption e schede passano il controllo di contrasto.

## Nel sistema
`produzione/ore-libere-hf/build.mjs`: blocco «FONDO» (`SFONDI`, `bokeh()`) e composizione «grana» sopra tutto il video.

## Collegamenti
### RELATED_TO
- [[null-camera-rig]]
