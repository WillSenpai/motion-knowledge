---
id: motion-227
slug: anticipazione-doppia-rotazione
name: "Rotazione con anticipazione dell'anticipazione"
category: forma
difficulty: beginner
version: 1.0.0
source_type: tutorial
source_reference: "MotionXP, «After Effects Easing...like a pro», 4:01-5:49"
source_license: analisi di un video pubblico, nessun materiale copiato
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - anticipazione-prima-del-movimento
related:
  - anticipazione-prima-del-movimento
  - graph-editor-value-graph-o-speed-graph
  - anchor-point-pivot-motion
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords:
  - anticipazione
  - carica
  - scatto
  - rotazione
  - perno
  - value
  - graph
  - anticipation
  - wind-up
  - rotation
tags:
  - motion-design
  - after-effects-inspired
  - keyframe
updated: 2026-11-26
---
# Rotazione con anticipazione dell'anticipazione

## Ricerca · anticipazione dell'anticipazione, piccolo scatto prima della carica, rotazione che si carica e scatta, maniglia oltre la linea dello zero nel value graph · anticipation of the anticipation wind up rotation snap value graph handle past zero

## 1. Identità della tecnica
`motion-227`. Una barra imperniata a sinistra fa un piccolo scatto nel verso dell'azione, si carica all'indietro, scatta in avanti e si riassesta.

## 2. Obiettivo visivo
Un'azione che «prende la rincorsa»: il micro-scatto iniziale rende la carica più viva.

## 5. Riferimenti e provenienza
[After Effects Easing...like a pro (MotionXP)](https://www.youtube.com/watch?v=HpVtzOtaHlg&t=241s) (4:01-5:49). Osservato:
- 4:01: forma con il punto di ancoraggio a sinistra;
- 4:11-4:31: keyframe lineari, cioè anticipazione, azione veloce e ritorno; il value graph è uno zigzag a spigoli vivi;
- 4:35-4:46: verso l'alto la rotazione è negativa;
- 4:56-5:17: Easy Ease su tutto e curva esagerata sul secondo keyframe;
- 5:21-5:30: la maniglia del primo keyframe tirata oltre la linea dello zero crea «un'anticipazione dell'anticipazione»;
- 5:32-5:41: lo stesso vale in qualunque punto della curva.

Stimato: gradi e tempi.

## 7. Principio di animazione
Superare la linea dello zero con una maniglia crea un'inversione di verso breve: lì nasce un micro-movimento opposto.

## 8. Scomposizione temporale
Default 36 fotogrammi: 0-4 scatto +5°, 4-16 carica fino a −28°, 16-22 azione fino a +32° (più veloce della carica), 22-35 ritorno a 0°.

## 12. Parametri modificabili
`preAnticipazione`, `anticipazione`, `azione`, `tPre`, `tCarica`, `tAzione`, `lunghezza`, `color`, `background`, `durationInFrames`. Variante `semplice` (senza scatto iniziale).

## 14-15. Implementazioni
Adapter generici; perno con `transformOrigin` (30 px, 50%). Specifica: [motion-spec.json](../library/techniques/anticipazione-doppia-rotazione/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[anticipazione-prima-del-movimento]]
### RELATED_TO
- [[anticipazione-prima-del-movimento]]
- [[graph-editor-value-graph-o-speed-graph]]
- [[anchor-point-pivot-motion]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto.json](../library/techniques/anticipazione-doppia-rotazione/previews/default/confronto.json)

## 18. Test e validazione
| Livello | Controllo | Esito | Data |
|---|---|---|---|
| Specifica | schema e `validation.checks` (`valida.mjs`) | superato | 2026-11-26 |
| Fotogrammi | 2 casi, Remotion contro HyperFrames; SSIM minimo ≥ 0,9999; fogli guardati | superato | 2026-11-26 |
| Video | — | non eseguito (serve approvazione) | — |

Anteprime: [default](../library/techniques/anticipazione-doppia-rotazione/previews/default/foglio.jpg) · [semplice](../library/techniques/anticipazione-doppia-rotazione/previews/semplice/foglio.jpg).

## 19. Problemi noti
Nessuno rilevato sui fotogrammi. Stato `implemented`: i fogli sono stati guardati, ma il movimento non è stato visto in riproduzione.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-26 | Prima versione, dall'analisi del tutorial (trascrizione e fotogrammi con `eyes`) |
