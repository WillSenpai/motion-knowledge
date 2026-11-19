---
id: motion-102
slug: testo-burst-pop
name: Burst pop su una parola
category: kinetic-typography
difficulty: advanced
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "5 Motion Graphic Tricks You'll Use Every Day! — 7 Minute AE Tutorials (https://www.youtube.com/watch?v=ZGfJ3DmZec4, 1:55-3:45); studiato con skill eyes (claude-eyes)"
source_license: tecnica ricostruita da tutorial; nessun materiale del video incluso
status_remotion: not_implemented
status_hyperframes: implemented
reference_only: true
requires: []
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["testo","burst","pop","enfasi","raggi","hyperframes","rays","emphasis","word"]
tags: [motion-design, after-effects-inspired, preset-esistente]
generated_by: importa-preset
updated: 2026-11-19
---
# Burst pop su una parola

## Ricerca · testo burst pop enfasi raggi hyperframes rays emphasis word

> Voce di **riferimento**: il preset esiste già in `produzione/preset-motion/testo-burst-pop/` (HyperFrames) con modulo, esempio e anteprime.
> Non ha ancora una MotionSpec né un'implementazione Remotion. Per usarlo: leggere il README del preset.

## 1. Identità della tecnica
Preset `testo-burst-pop` (HyperFrames).
## 2. Obiettivo visivo
Raggi che esplodono attorno a una parola e ricadono, per dare enfasi. Tutti i parametri del preset «Burst Pop» di After Effects sono esposti.
## 5. Riferimenti e provenienza
5 Motion Graphic Tricks You'll Use Every Day! — 7 Minute AE Tutorials (https://www.youtube.com/watch?v=ZGfJ3DmZec4, 1:55-3:45); studiato con skill eyes (claude-eyes)
## 8. Scomposizione temporale
durata predefinita 0,7 s; il testo fa un «pop» di scala 0,55 → 1 con overshoot sullo stesso istante
## 12. Parametri modificabili
16 variabili HyperFrames, elencate in [preset.json](../../produzione/preset-motion/testo-burst-pop/preset.json).
## 14. Implementazione Remotion
Non implementata.
## 15. Implementazione HyperFrames
- Modulo: [burst-pop.js](../../produzione/preset-motion/testo-burst-pop/burst-pop.js)
- Esempio: [index.html](../../produzione/preset-motion/testo-burst-pop/esempio/index.html)
- Documentazione: [README.md](../../produzione/preset-motion/testo-burst-pop/README.md)
## 18. Test e validazione
Verifiche registrate nel manifest del preset (non ripetute qui):
- hyperframes check sull'esempio in progetto isolato: ok true, 0 errori (resta outside_safe_zone dovuto al testo)
- snapshot a 0,45 · 0,55 · 0,7 · 0,9 · 1,15 s: raggi che si allungano, la coda li raggiunge e restano punti, gravità, dissolvenza; difetto corretto in prova: con il raggio interno iniziale i raggi attraversavano la parola

Non eseguite secondo il manifest:
- fluidità e ritmo in riproduzione (i fotogrammi fissi non li mostrano)
- render MP4 completo e tempo di render
- uso del pannello Variabili nell'app con questo preset
- rapporti d'aspetto diversi da 9:16
- distribuzione minore di 360°, torsione, gravità elevata, altre curve

Anteprime: [esempio.jpg](../../produzione/preset-motion/testo-burst-pop/anteprima/esempio.jpg)
## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-19 | Registrata nel vault come voce di riferimento (2026-11-19) |
