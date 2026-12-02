---
id: knowledge-bg-volumetric-light
slug: bg-volumetric-light
name: "Volumetric Light Dimension (background A10)"
category: knowledge
type: knowledge
keywords: ["background", "fasci", "glare", "god rays", "griglia", "luce volumetrica", "motion design challenge", "nebbia", "sfondo animato", "spot", "volumetric light dimension"]
related: ["corridoio-3d-volumetrico-webgl", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept A10, costruito da zero; sorgente in produzione/motion-design-challenge/3d-backgrounds/A10-volumetric-light/scena.py"
updated: 2026-11-30
---
# Volumetric Light Dimension — background A10

## Ricerca · fasci di luce volumetrica che si incrociano su una griglia

## Regola
Volo basso su una griglia prospettica che si perde nel buio; cinque fasci dall'alto in fila prospettica; pulviscolo sospeso in primo piano.

Tecniche:
- volume limitato con densità modulata da rumore
- spot colorati animati (accensione expo.out sfalsata)
- griglia procedurale emissiva con onda radiale (tempo da nodo Valore)
- pulviscolo emissivo
- glare del compositor (fog glow + streaks)
- camera fly-through con DOF

## Tempi (7 s, 30 fps)
- **introduzione** (0.00–2.20 s): la griglia si accende, poi i cinque fasci uno dopo l'altro (0,32 s di scarto)
- **sviluppo** (2.20–3.50 s): i fasci spazzano il pavimento, un'onda di luce ciano attraversa la griglia
- **hero** (3.50–4.90 s): tutti i fasci convergono in un incrocio; impulso di luce e seconda onda radiale; la camera sale e guarda l'incrocio
- **conclusione** (4.90–7.00 s): i fasci si riaprono a ventaglio, la camera si stabilizza

## Nel sistema
`produzione/motion-design-challenge/3d-backgrounds/A10-volumetric-light/scena.py` (Blender 4.4 Cycles, profilo volume + compositor (scena.py)); direzione artistica e palette in `produzione/motion-design-challenge/3d-backgrounds/A10-volumetric-light/concept.json`; MP4 di prova in `produzione/motion-design-challenge/3d-backgrounds/A10-volumetric-light/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 3d-backgrounds/A10-volumetric-light <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[corridoio-3d-volumetrico-webgl]]
- [[motion-design-challenge]]
