---
id: motion-101
slug: smaterializzazione-logo-3d
name: Smaterializzazione logo 3D
category: logo-animation
difficulty: advanced
version: 1.0.0
source_type: original
source_reference: "produzione/claude-code-s1-hyperframes (scena 1 di Claude Code)"
source_license: progetto
status_remotion: not_implemented
status_hyperframes: implemented
reference_only: true
requires: []
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["logo","3D","particelle","dissoluzione","smaterializzazione","three.js","hyperframes","3d","particles","dissolve","disintegration"]
tags: [motion-design, after-effects-inspired, preset-esistente]
generated_by: importa-preset
updated: 2026-11-19
---
# Smaterializzazione logo 3D

## Ricerca · logo 3D particelle dissoluzione smaterializzazione three.js hyperframes 3d particles dissolve disintegration

> Voce di **riferimento**: il preset esiste già in `produzione/preset-motion/smaterializzazione-logo-3d/` (HyperFrames) con modulo, esempio e anteprime.
> Non ha ancora una MotionSpec né un'implementazione Remotion. Per usarlo: leggere il README del preset.

## 1. Identità della tecnica
Preset `smaterializzazione-logo-3d` (HyperFrames).
## 2. Obiettivo visivo
Logo estruso 3D con dissolvenza d'ingresso, spinta in avanti e smaterializzazione in particelle fluide: il solido si consuma per frammenti con fronte irregolare e granuloso e da ogni frammento che sparisce si stacca una particella.
## 5. Riferimenti e provenienza
produzione/claude-code-s1-hyperframes (scena 1 di Claude Code)
## 8. Scomposizione temporale
- ingresso: opacità 0→100% in dLogoIn secondi dall'inizio del clip
- fine_particelle: inizio smaterializzazione + pDiss/1,08 + pVita
- esempio_con_valori_predefiniti: 3,59 + 0,85/1,08 + 0,7 = 5,08 s
## 12. Parametri modificabili
9 variabili HyperFrames, elencate in [preset.json](../../produzione/preset-motion/smaterializzazione-logo-3d/preset.json).
## 14. Implementazione Remotion
Non implementata.
## 15. Implementazione HyperFrames
- Modulo: [logo3d.js](../../produzione/preset-motion/smaterializzazione-logo-3d/logo3d.js)
- Esempio: [index.html](../../produzione/preset-motion/smaterializzazione-logo-3d/esempio/index.html)
- Documentazione: [README.md](../../produzione/preset-motion/smaterializzazione-logo-3d/README.md)
## 18. Test e validazione
Verifiche registrate nel manifest del preset (non ripetute qui):
- hyperframes check sulla scena d'origine: ok true, 0 errori, contrasto 15/15
- fotogrammi controllati a vista in più giri (anteprima/)
- esempio/ assemblato in un progetto nuovo con i soli file del preset e le librerie condivise: hyperframes check ok true, 0 errori di lint, 0 avvisi di layout (resta first_frame_empty, voluto); snapshot a 0,075 s (logo a metà opacità), 3,95 s e 4,2 s (smaterializzazione) e 5,1 s (fotogramma pulito)

Non eseguite secondo il manifest:
- fluidità e ritmo in riproduzione
- render MP4 completo e suo tempo
- altre sagome e altri rapporti d'aspetto
- uso del pannello Variabili nell'app con questo preset

Anteprime: [at-0.075s.png](../../produzione/preset-motion/smaterializzazione-logo-3d/anteprima/at-0.075s.png) · [at-0.15s.png](../../produzione/preset-motion/smaterializzazione-logo-3d/anteprima/at-0.15s.png) · [at-3.7s.png](../../produzione/preset-motion/smaterializzazione-logo-3d/anteprima/at-3.7s.png) · [at-4.2s.png](../../produzione/preset-motion/smaterializzazione-logo-3d/anteprima/at-4.2s.png) · [at-4.45s.png](../../produzione/preset-motion/smaterializzazione-logo-3d/anteprima/at-4.45s.png) · [at-5.1s.png](../../produzione/preset-motion/smaterializzazione-logo-3d/anteprima/at-5.1s.png)
## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-19 | Registrata nel vault come voce di riferimento (2026-11-19) |
