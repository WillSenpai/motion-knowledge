---
id: knowledge-bg-digital-glitch
slug: bg-digital-glitch
name: "Digital Glitch Dimension (background A05)"
category: knowledge
type: knowledge
keywords: ["background", "digital glitch dimension", "frammentazione", "glitch", "motion design challenge", "pixel sort", "scanline", "separazione rgb", "sfondo animato", "voxel"]
related: ["glitch-displacement", "chromatic-aberration", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept A05, costruito da zero; sorgente in produzione/motion-design-challenge/3d-backgrounds/A05-digital-glitch/scena.mjs"
updated: 2026-11-30
---
# Digital Glitch Dimension — background A05

## Ricerca · monolite di voxel che si frammenta con glitch digitale

## Regola
Un monolite di voxel metallici con tessere luminose in palette, su griglia prospettica viola; camera in orbita lenta dal basso. Fondale di 22 lame di luce verticali in palette e alone viola morbido (profondità), che pulsano con i glitch.

Tecniche:
- InstancedMesh di voxel con ritardo per elemento
- shader di post: spostamento a bande, macroblocchi, separazione RGB, pixel sort per colonne, blocchi tinti, scanline
- glitch temporizzati su griglia ritmica (gaussiane)
- scossa di camera proporzionale al glitch

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.20 s): il monolite si presenta; primo glitch breve a 0,5 s
- **sviluppo** (1.20–3.40 s): glitch sempre più forti su una griglia ritmica (1,22 · 1,62 · 2,3 · 2,72 · 3,18 s): righe di voxel che slittano, bande, separazione RGB
- **hero** (3.40–4.80 s): frammentazione totale: i voxel esplodono ruotando, pixel sort e macroblocchi
- **conclusione** (4.80–7.00 s): ricostruzione (power3.inOut sfalsato per voxel), immagine pulita, ultimo guizzo a 6,55 s

## Nel sistema
`produzione/motion-design-challenge/3d-backgrounds/A05-digital-glitch/scena.mjs` (HyperFrames + Three.js r187 (InstancedMesh + shader di post su render target)); direzione artistica e palette in `produzione/motion-design-challenge/3d-backgrounds/A05-digital-glitch/concept.json`; MP4 di prova in `produzione/motion-design-challenge/3d-backgrounds/A05-digital-glitch/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 3d-backgrounds/A05-digital-glitch <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[glitch-displacement]]
- [[chromatic-aberration]]
- [[motion-design-challenge]]
