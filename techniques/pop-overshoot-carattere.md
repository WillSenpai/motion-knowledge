---
id: motion-226
slug: pop-overshoot-carattere
name: "Pop con overshoot: tre caratteri con lo stesso timing"
category: forma
difficulty: beginner
version: 1.0.0
source_type: tutorial
source_reference: "MotionXP, «After Effects Easing...like a pro», 5:57-7:16"
source_license: analisi di un video pubblico, nessun materiale copiato
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
related:
  - shape-pop
  - overshoot-e-assestamento
  - timing-e-spacing-distanza-tra-frame
  - click-press-scale
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords:
  - overshoot
  - pop
  - scala
  - picco
  - carattere
  - altoparlante
  - aggancio
  - morbido
  - scale
  - spacing
tags:
  - motion-design
  - after-effects-inspired
  - keyframe
updated: 2026-11-26
---
# Pop con overshoot: tre caratteri con lo stesso timing

## Ricerca · overshoot di scala, pop che supera il 100% e torna, stesso timing carattere diverso, altoparlante che pompa, morbido, si aggancia in posizione · scale overshoot pop pumping speaker lock into place easing character

## 1. Identità della tecnica
`motion-226`. Scala 0 → 110% → 100% con tre keyframe fissi; cambiano solo le curve dei due segmenti.

## 2. Obiettivo visivo
Mostrare (e scegliere) il carattere di un pop: colpo secco, arrivo morbido o scatto che si incastra.

## 5. Riferimenti e provenienza
[After Effects Easing...like a pro (MotionXP)](https://www.youtube.com/watch?v=HpVtzOtaHlg&t=357s) (5:57-7:16). Osservato:
- 6:01-6:17 (fotogrammi a 6:04 e 6:10): keyframe di scala a 10 fotogrammi; trascritto «10 seconds», ma sullo schermo i keyframe sono a 12f e 22f di una composizione a 24 fps. Terzo keyframe 4 fotogrammi dopo e picco a 110;
- 6:27-6:35: ease forte sul primo e sull'ultimo keyframe, «come un altoparlante che pompa»;
- 6:41-6:45: ease forte attorno al keyframe centrale, sensazione molto diversa;
- 6:51-7:15: nessun ease in partenza, secondo keyframe spostato più tardi e maniglia finale regolata, «si aggancia in posizione».

Stimato: le curve GSAP equivalenti.

## 7. Principio di animazione
Timing = distanza tra keyframe; spacing = easing. A timing fisso lo spacing decide il carattere ([[timing-e-spacing-distanza-tra-frame]]).

## 8. Scomposizione temporale
Default 18 fotogrammi: 0 → picco a 0,7 (fotogramma 12) → 100% al fotogramma 17.

## 12. Parametri modificabili
`tPicco`, `picco`, `easingSalita`, `easingRitorno`, `lato`, `color`, `background`, `durationInFrames`. Default «altoparlante» (`power3.in` + `power3.out`); varianti `morbido` (`power3.out` + `sine.inOut`) e `aggancio` (`expo.out` + `power3.in`, picco a 0,78).

## 13. Limitazioni tecniche
Un solo superamento. Per l'elastico che si smorza (MotionXP 7:22-8:16: primo picco 120 e keyframe a 6 fotogrammi con ampiezza decrescente) la libreria usa la molla: [[shape-pop]] variante `elastico` (`spring(0.3)`).

## 14-15. Implementazioni
Adapter generici. Specifica: [motion-spec.json](../library/techniques/pop-overshoot-carattere/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[shape-pop]]
- [[overshoot-e-assestamento]]
- [[timing-e-spacing-distanza-tra-frame]]
- [[click-press-scale]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto.json](../library/techniques/pop-overshoot-carattere/previews/default/confronto.json)

## 18. Test e validazione
| Livello | Controllo | Esito | Data |
|---|---|---|---|
| Specifica | schema e `validation.checks` (`valida.mjs`) | superato | 2026-11-26 |
| Fotogrammi | 3 casi, Remotion contro HyperFrames; SSIM minimo ≥ 0,9999; fogli guardati | superato | 2026-11-26 |
| Video | — | non eseguito (serve approvazione) | — |

Anteprime: [default](../library/techniques/pop-overshoot-carattere/previews/default/foglio.jpg) · [morbido](../library/techniques/pop-overshoot-carattere/previews/morbido/foglio.jpg) · [aggancio](../library/techniques/pop-overshoot-carattere/previews/aggancio/foglio.jpg).

## 19. Problemi noti
Nessuno rilevato sui fotogrammi. Stato `implemented`: i fogli sono stati guardati, ma il movimento non è stato visto in riproduzione.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-26 | Prima versione, dall'analisi del tutorial (trascrizione e fotogrammi con `eyes`) |
