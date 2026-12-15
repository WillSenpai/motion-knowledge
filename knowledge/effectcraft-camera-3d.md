---
id: knowledge-effectcraft-camera-3d
slug: effectcraft-camera-3d
name: "Camera 3D e Layer 3D in EffectCraft 0.26 (verticale 1080×1920 e 16:9)"
category: knowledge
type: knowledge
keywords: [effectcraft, camera 3d, zoom, verticale, 1080x1920, rack focus, aperture, blur level, keyframeease, null, cornice 3d, blend mode]
related: [effectcraft-motion-studio, null-camera-rig, finitura-scena-camera-3d, parallasse-profondita-z-dei-livelli, separazione-z-con-scala, verifica-profondita-vista-custom]
source: "Verifica diretta su EffectCraft 0.26 + analisi eyes di QKFDF6fRvBw, FG412YUKk-8 e DceFrd65KUg (10/12/2026)"
updated: 2026-12-10
---
# Camera 3D e Layer 3D in EffectCraft 0.26

## Ricerca · camera 3d effectcraft zoom verticale 1080x1920 rack focus aperture keyframeease rig null

## Regola
Ogni composizione EffectCraft usa sempre la camera 3D controllata da una catena di Null 3D (`strumenti/effectcraft/lib/ec-rig3d.jsx`) con **layer non annidati** nella stessa composizione (così restano editabili via MCP `--bridge 9877`).

## Valori verificati
- **Zoom verticale (`1080×1920`, sensore 36 mm):** `Zoom = comp.width * focale_mm / 36`
  - **50 mm** (default naturale) → `1500 px`
  - **35 mm** (parallasse più ampia) → `1050 px`
  - *(Nota: in 1920×1080 orizzontale, 50 mm = `2666,7 px`.)*
- **Curva "Same Speed":** `new KeyframeEase(0, 75)` su `setTemporalEaseAtKey` (influenza 73–75%) per evitare il rinculo tra keyframe.
- **Compensazione Z (`posizionaInZ`):** `scale = (zoom + z) / zoom * 100`.
- **Rack Focus macro:** `Depth of Field = 1`, `Aperture = 150–200`, `Blur Level = 175`, animando `Focus Distance` tra il piano anteriore e quello posteriore su un oggetto inclinato X/Y/Z.
- **Motion Blur:** `comp.motionBlur = true`, `comp.shutterAngle = 180`, `layer.motionBlur = true`.
- **Ombre:** gestite con `Drop Shadow` o gradienti (senza luci 3D di scena).
- **Cornice 3D a foro invertito:** shape layer con maschera invertita + foto dietro in Z sotto lo stesso Null, con la foto che vola in Z e Y-rotation fino a incastrarsi nella cornice.
- **Stack di finitura per beat:** luce finestra (`Screen 50%`), grana (`Multiply 55%`), grunge (`Color Burn 16%`), scanline verticali (`Venetian Blinds`, 80% completion, 8 px width, 1,5 px feather, `16%` opacity), rivelazione colore (`Tint 100% → 0%`).

## Nel sistema
`strumenti/effectcraft/lib/ec-rig3d.jsx`, caricato automaticamente da `strumenti/effectcraft/ec-asset.mjs`. Per i movimenti di camera già pronti: [[effectcraft-motion-studio]] (un solo rig per composizione).

## Collegamenti
### RELATED_TO
- [[effectcraft-motion-studio]]
- [[null-camera-rig]]
- [[finitura-scena-camera-3d]]
- [[parallasse-profondita-z-dei-livelli]]
- [[separazione-z-con-scala]]
- [[verifica-profondita-vista-custom]]
