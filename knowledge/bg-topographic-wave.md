---
id: knowledge-bg-topographic-wave
slug: bg-topographic-wave
name: "Topographic Wavefield (background A08)"
category: knowledge
type: knowledge
keywords: ["background", "curve di livello", "isolinee", "mappa", "motion design challenge", "onde", "rilievo", "sfondo animato", "topografico", "topographic wavefield"]
related: ["motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept A08, costruito da zero; sorgente in produzione/motion-design-challenge/3d-backgrounds/A08-topographic-wave/scena.mjs"
updated: 2026-11-30
---
# Topographic Wavefield — background A08

## Ricerca · curve di livello topografiche che si sollevano in onde

## Regola
Carta topografica vista dall'alto che si inclina in un rilievo; tre strati di isolinee a densità diversa (16, 8, 4) che si separano in altezza; bordo sfumato circolare.

Tecniche:
- isolinee con fract + fwidth (antialias in spazio schermo)
- curve maestre ogni cinque
- rilievo fbm + onde radiali + onda viaggiante nel vertex shader
- strati additivi a densità diverse
- camera da zenitale a obliqua

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.60 s): le isolinee si disegnano dal centro verso fuori, uno strato dopo l'altro; vista zenitale
- **sviluppo** (1.60–3.70 s): increspature dai due epicentri, la camera si inclina e il rilievo si solleva; gli strati si separano
- **hero** (3.70–5.30 s): un'onda lunga attraversa il campo e solleva le linee in una cresta gialla
- **conclusione** (5.30–7.00 s): il rilievo si abbassa, gli strati si richiudono con back.out, la camera risale a metà

## Nel sistema
`produzione/motion-design-challenge/3d-backgrounds/A08-topographic-wave/scena.mjs` (HyperFrames + Three.js r187 (isolinee nel fragment shader)); direzione artistica e palette in `produzione/motion-design-challenge/3d-backgrounds/A08-topographic-wave/concept.json`; MP4 di prova in `produzione/motion-design-challenge/3d-backgrounds/A08-topographic-wave/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 3d-backgrounds/A08-topographic-wave <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[motion-design-challenge]]
