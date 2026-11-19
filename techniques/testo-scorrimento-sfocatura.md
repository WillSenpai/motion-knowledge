---
id: motion-105
slug: testo-scorrimento-sfocatura
name: Scorrimento con sfocatura direzionale
category: kinetic-typography
difficulty: advanced
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "4 After Effects Transitions You NEED — 7 Minute AE Tutorials (https://www.youtube.com/watch?v=zhLfhMCFsbM, 0:28-6:42); studiato con skill eyes (claude-eyes)"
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
keywords: ["testo","transizione","scorrimento","sfocatura","offset","hyperframes","slide","transition","motion blur","push"]
tags: [motion-design, after-effects-inspired, preset-esistente]
generated_by: importa-preset
updated: 2026-11-19
---
# Scorrimento con sfocatura direzionale

## Ricerca · testo transizione scorrimento sfocatura offset hyperframes slide transition motion blur push

> Voce di **riferimento**: il preset esiste già in `produzione/preset-motion/testo-scorrimento-sfocatura/` (HyperFrames) con modulo, esempio e anteprime.
> Non ha ancora una MotionSpec né un'implementazione Remotion. Per usarlo: leggere il README del preset.

## 1. Identità della tecnica
Preset `testo-scorrimento-sfocatura` (HyperFrames).
## 2. Obiettivo visivo
Due blocchi (testo o schermate) scorrono uno dentro l'altro in 20 fotogrammi, con easy ease ad alta influenza e sfocatura solo nella direzione del moto. Quattro direzioni cambiando un solo parametro.
## 5. Riferimenti e provenienza
4 After Effects Transitions You NEED — 7 Minute AE Tutorials (https://www.youtube.com/watch?v=zhLfhMCFsbM, 0:28-6:42); studiato con skill eyes (claude-eyes)
## 8. Scomposizione temporale
durata dello scorrimento 20 fotogrammi a 30 fps = 0,667 s; esempio: da 1,0 a 1,667 s
## 12. Parametri modificabili
10 variabili HyperFrames, elencate in [preset.json](../../produzione/preset-motion/testo-scorrimento-sfocatura/preset.json).
## 14. Implementazione Remotion
Non implementata.
## 15. Implementazione HyperFrames
- Modulo: [scorrimento.js](../../produzione/preset-motion/testo-scorrimento-sfocatura/scorrimento.js)
- Esempio: [index.html](../../produzione/preset-motion/testo-scorrimento-sfocatura/esempio/index.html)
- Documentazione: [README.md](../../produzione/preset-motion/testo-scorrimento-sfocatura/README.md)
## 18. Test e validazione
Verifiche registrate nel manifest del preset (non ripetute qui):
- hyperframes check sull'esempio in progetto isolato: ok true, 0 errori (restano outside_safe_zone e line_unread dovuti al testo dell'esempio)
- snapshot a 0,6 · 1,1 · 1,25 · 1,33 · 1,45 · 1,8 s con direzione «sinistra»: scorrimento adiacente, sfocatura orizzontale con picco a 1,33 s, blocco B a riposo a fine corsa

Non eseguite secondo il manifest:
- fluidità e ritmo in riproduzione (i fotogrammi fissi non li mostrano)
- render MP4 completo e tempo di render
- uso del pannello Variabili nell'app con questo preset
- rapporti d'aspetto diversi da 9:16
- direzioni destra, su e giù (la logica è la stessa ma non le ho viste)

Anteprime: [sinistra.jpg](../../produzione/preset-motion/testo-scorrimento-sfocatura/anteprima/sinistra.jpg)
## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-19 | Registrata nel vault come voce di riferimento (2026-11-19) |
