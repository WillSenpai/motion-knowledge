---
id: motion-104
slug: testo-particelle-wipe
name: Testo in particelle con wipe
category: kinetic-typography
difficulty: advanced
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "Particle Transition in After Effects — 7 Minute AE Tutorials (https://www.youtube.com/watch?v=Mc9PMn-TyPY, 0:14-14:30); studiato con skill eyes (claude-eyes)"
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
keywords: ["testo","particelle","wipe","dissoluzione","three.js","hyperframes","text","particles","dissolve"]
tags: [motion-design, after-effects-inspired, preset-esistente]
generated_by: importa-preset
updated: 2026-11-19
---
# Testo in particelle con wipe

## Ricerca · testo particelle wipe dissoluzione three.js hyperframes text particles dissolve

> Voce di **riferimento**: il preset esiste già in `produzione/preset-motion/testo-particelle-wipe/` (HyperFrames) con modulo, esempio e anteprime.
> Non ha ancora una MotionSpec né un'implementazione Remotion. Per usarlo: leggere il README del preset.

## 1. Identità della tecnica
Preset `testo-particelle-wipe` (HyperFrames).
## 2. Obiettivo visivo
Il testo si dissolve in particelle con un wipe lineare con piuma (o si compone dalle particelle, in senso inverso). Tre strati di particelle (scie lunghe, getto laterale, vortice breve), turbolenza e colore che passa a un 20% della luminosità.
## 5. Riferimenti e provenienza
Particle Transition in After Effects — 7 Minute AE Tutorials (https://www.youtube.com/watch?v=Mc9PMn-TyPY, 0:14-14:30); studiato con skill eyes (claude-eyes)
## 8. Scomposizione temporale
totale = durata + vita; esempio con i valori predefiniti: 1,6 + 1,2 = 2,8 s
## 12. Parametri modificabili
16 variabili HyperFrames, elencate in [preset.json](../../produzione/preset-motion/testo-particelle-wipe/preset.json).
## 14. Implementazione Remotion
Non implementata.
## 15. Implementazione HyperFrames
- Modulo: [testo-particelle.js](../../produzione/preset-motion/testo-particelle-wipe/testo-particelle.js)
- Esempio: [index.html](../../produzione/preset-motion/testo-particelle-wipe/esempio/index.html)
- Documentazione: [README.md](../../produzione/preset-motion/testo-particelle-wipe/README.md)
## 18. Test e validazione
Verifiche registrate nel manifest del preset (non ripetute qui):
- hyperframes check sull'esempio in progetto isolato: ok true, 0 errori di lint, 0 errori di runtime (restano canvas_content_at_edge e first_frame_empty)
- snapshot a 1,4 · 2,0 · 2,6 s in modo «Dissolvi» e a 0,9 · 1,6 · 2,4 · 3,3 s in modo «Componi»: testo ciano con ombra, pennacchio piumato dietro al fronte, bordi del canvas senza taglio netto, fotogramma finale pulito
- tre difetti trovati e corretti in prova: testo bianco invece del colore scelto; banda bianca sovraesposta; pennacchio tagliato dal bordo del canvas

Non eseguite secondo il manifest:
- fluidità e ritmo in riproduzione (i fotogrammi fissi non li mostrano)
- render MP4 completo e tempo di render
- uso del pannello Variabili nell'app con questo preset
- rapporti d'aspetto diversi da 9:16

Anteprime: [componi.jpg](../../produzione/preset-motion/testo-particelle-wipe/anteprima/componi.jpg) · [dissolvi.jpg](../../produzione/preset-motion/testo-particelle-wipe/anteprima/dissolvi.jpg)
## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-19 | Registrata nel vault come voce di riferimento (2026-11-19) |
