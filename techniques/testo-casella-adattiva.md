---
id: motion-103
slug: testo-casella-adattiva
name: Casella di testo adattiva
category: kinetic-typography
difficulty: advanced
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "5 Motion Graphic Tricks You'll Use Every Day! — 7 Minute AE Tutorials (https://www.youtube.com/watch?v=ZGfJ3DmZec4, 7:24-10:40); studiato con skill eyes (claude-eyes)"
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
keywords: ["testo","casella","box","padding","angoli","hyperframes","text box","background box","label","adaptive"]
tags: [motion-design, after-effects-inspired, preset-esistente]
generated_by: importa-preset
updated: 2026-11-19
---
# Casella di testo adattiva

## Ricerca · testo casella box padding angoli hyperframes text box background box label adaptive

> Voce di **riferimento**: il preset esiste già in `produzione/preset-motion/testo-casella-adattiva/` (HyperFrames) con modulo, esempio e anteprime.
> Non ha ancora una MotionSpec né un'implementazione Remotion. Per usarlo: leggere il README del preset.

## 1. Identità della tecnica
Preset `testo-casella-adattiva` (HyperFrames).
## 2. Obiettivo visivo
Una casella che misura il testo e si adatta, con padding generale e per lato, angoli arrotondati attivabili uno per uno e forma uniforme o ellittica. Se il testo cambia la casella lo segue.
## 5. Riferimenti e provenienza
5 Motion Graphic Tricks You'll Use Every Day! — 7 Minute AE Tutorials (https://www.youtube.com/watch?v=ZGfJ3DmZec4, 7:24-10:40); studiato con skill eyes (claude-eyes)
## 8. Scomposizione temporale
casella cresce in 0,45 s da sinistra, poi il testo compare in 0,3 s (esempio)
## 12. Parametri modificabili
17 variabili HyperFrames, elencate in [preset.json](../../produzione/preset-motion/testo-casella-adattiva/preset.json).
## 14. Implementazione Remotion
Non implementata.
## 15. Implementazione HyperFrames
- Modulo: [casella.js](../../produzione/preset-motion/testo-casella-adattiva/casella.js)
- Esempio: [index.html](../../produzione/preset-motion/testo-casella-adattiva/esempio/index.html)
- Documentazione: [README.md](../../produzione/preset-motion/testo-casella-adattiva/README.md)
## 18. Test e validazione
Verifiche registrate nel manifest del preset (non ripetute qui):
- hyperframes check sull'esempio in progetto isolato: ok true, 0 errori (restano outside_safe_zone e first_frame_empty dovuti all'esempio)
- snapshot a 0,1 · 0,45 · 0,9 · 1,5 s: casella che si adatta alla larghezza del testo, angoli sopra-sinistra e in basso-destra arrotondati, crescita da sinistra

Non eseguite secondo il manifest:
- fluidità e ritmo in riproduzione (i fotogrammi fissi non li mostrano)
- render MP4 completo e tempo di render
- uso del pannello Variabili nell'app con questo preset
- rapporti d'aspetto diversi da 9:16
- forma ellittica e angoli diversi dai predefiniti
- bordo (spessore maggiore di 0)

Anteprime: [esempio.jpg](../../produzione/preset-motion/testo-casella-adattiva/anteprima/esempio.jpg)
## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-19 | Registrata nel vault come voce di riferimento (2026-11-19) |
