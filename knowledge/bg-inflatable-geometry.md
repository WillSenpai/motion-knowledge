---
id: knowledge-bg-inflatable-geometry
slug: bg-inflatable-geometry
name: "Inflatable 3D Geometry (background A09)"
category: knowledge
type: knowledge
keywords: ["background", "gonfiabile", "inflatable", "inflatable 3d geometry", "motion design challenge", "pastello", "plastica lucida", "rimbalzo", "sfondo animato", "squash and stretch"]
related: ["squash-and-stretch-principio", "bounce-posizione-rotazione", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept A09, costruito da zero; sorgente in produzione/motion-design-challenge/3d-backgrounds/A09-inflatable-geometry/scena.py"
updated: 2026-11-30
---
# Inflatable 3D Geometry — background A09

## Ricerca · forme gonfiabili che rimbalzano e si schiacciano

## Regola
Studio pastello lilla senza orizzonte (fondale curvo); vista tre quarti dall'alto; il cuscino grande nasce sgonfio al centro e diventa il punto focale.

Tecniche:
- superellissoidi parametrici (sfera, cuscino, capsula)
- caduta libera con stretch proporzionale alla velocità
- squash a molla smorzata e rimbalzi in forma chiusa
- gonfiaggio con back.out
- spinta con ritardo proporzionale alla distanza (overlapping)
- plastica con coat e un filo di subsurface

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.60 s): quattro forme cadono una dopo l'altra (0,22 s di scarto) con stretch in volo e squash all'impatto
- **sviluppo** (1.60–3.50 s): la sfera rotola e urta la ciambella, che si schiaccia; rimbalzi smorzati
- **hero** (3.55–4.60 s): il cuscino grande si gonfia con overshoot (back.out) e spinge via le altre, che saltano e si schiacciano di lato
- **conclusione** (4.60–7.00 s): assestamento, il cuscino respira, la camera si stabilizza

## Nota
Il piano prevedeva una prova di cloth con pressione; ho scelto direttamente l'alternativa dichiarata (deformazioni analitiche), perché è controllabile fotogramma per fotogramma ed è deterministica. Non è una simulazione fisica.

## Nel sistema
`produzione/motion-design-challenge/3d-backgrounds/A09-inflatable-geometry/scena.py` (Blender 4.4 Cycles (scena.py)); direzione artistica e palette in `produzione/motion-design-challenge/3d-backgrounds/A09-inflatable-geometry/concept.json`; MP4 di prova in `produzione/motion-design-challenge/3d-backgrounds/A09-inflatable-geometry/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 3d-backgrounds/A09-inflatable-geometry <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[squash-and-stretch-principio]]
- [[bounce-posizione-rotazione]]
- [[motion-design-challenge]]
