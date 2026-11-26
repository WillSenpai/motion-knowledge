---
id: motion-224
slug: caduta-gravita-impatto
name: "Caduta con gravità e impatto"
category: forma
difficulty: beginner
version: 1.0.0
source_type: tutorial
source_reference: "MotionXP, «After Effects Easing...like a pro», 1:44-3:57"
source_license: analisi di un video pubblico, nessun materiale copiato
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
related:
  - slow-in-slow-out-peso-e-accelerazione
  - materialita-e-peso-del-movimento
  - squash-and-stretch-scale-y
  - overshoot-e-assestamento
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords:
  - caduta
  - gravita
  - impatto
  - atterraggio
  - peso
  - affondo
  - assestamento
  - fall
  - gravity
  - impact
  - landing
tags:
  - motion-design
  - after-effects-inspired
  - keyframe
updated: 2026-11-26
---
# Caduta con gravità e impatto

## Ricerca · caduta con gravità, oggetto che cade e sbatte a terra, impatto pesante, accelerare senza frenare, affondo oltre il suolo e assestamento · gravity fall impact landing overshoot ease in only broken handle

## 1. Identità della tecnica
`motion-224`. Un oggetto cade da fuori campo, accelera fino al suolo senza mai frenare, affonda di poco e si assesta in pochi fotogrammi.

## 2. Obiettivo visivo
Dare peso: l'oggetto «ha massa» e colpisce il suolo invece di posarsi.

## 5. Riferimenti e provenienza
[After Effects Easing...like a pro (MotionXP)](https://www.youtube.com/watch?v=HpVtzOtaHlg&t=104s) (1:44-3:57). Osservato: due keyframe di posizione a 10 fotogrammi (2:00), terzo keyframe 3 fotogrammi dopo l'impatto con il quadrato spinto un po' sotto (2:26-2:39), ease solo in uscita sull'ultimo (2:39). Nel value graph (3:18-3:56, fotogramma a 3:56): curva che sale accelerando fino al fotogramma 22 di una composizione a 24 fps, poi quasi piatta. La maniglia d'arrivo all'impatto è spezzata col convert vertex tool per togliere la «gobba» di frenata prima del suolo (3:43). Stimato: le curve cubic-bezier e la conversione a 30 fps.

## 7. Principio di animazione
Gravità = accelerazione costante: la velocità cresce fino all'impatto. La curva d'arrivo all'impatto non deve avere ease (velocità massima al contatto). La prima maniglia ha poca curva perché l'oggetto «stava già cadendo» fuori campo.

## 8. Scomposizione temporale
Default 17 fotogrammi a 30 fps: 0-12 caduta (`easingCaduta`, accelera), 12 impatto con affondo di 26 px sotto il suolo, 12-16 ritorno al suolo (`power2.out`).

## 12. Parametri modificabili
`durationInFrames`, `fineCaduta`, `altezza`, `affondo`, `easingCaduta`, `easingAssestamento`, `lato`, `color`, `background`. Varianti: `pesante` (affondo 8 px, `power3.in`), `leggero` (affondo 70 px e molla: pallone).

## 13. Limitazioni tecniche
Niente squash all'impatto: per deformare l'oggetto si combina con [[squash-and-stretch-scale-y]].

## 14-15. Implementazioni
Adapter generici Remotion ([MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx)) e HyperFrames ([gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs)). Specifica: [motion-spec.json](../library/techniques/caduta-gravita-impatto/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[slow-in-slow-out-peso-e-accelerazione]]
- [[materialita-e-peso-del-movimento]]
- [[squash-and-stretch-scale-y]]
- [[overshoot-e-assestamento]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto.json](../library/techniques/caduta-gravita-impatto/previews/default/confronto.json)

## 18. Test e validazione
| Livello | Controllo | Esito | Data |
|---|---|---|---|
| Specifica | schema e `validation.checks` (`valida.mjs`) | superato | 2026-11-26 |
| Fotogrammi | 3 casi, Remotion contro HyperFrames; SSIM minimo ≥ 0,9999; fogli guardati | superato | 2026-11-26 |
| Video | — | non eseguito (serve approvazione) | — |

Anteprime: [default](../library/techniques/caduta-gravita-impatto/previews/default/foglio.jpg) · [pesante](../library/techniques/caduta-gravita-impatto/previews/pesante/foglio.jpg) · [leggero](../library/techniques/caduta-gravita-impatto/previews/leggero/foglio.jpg).

## 19. Problemi noti
Nessuno rilevato sui fotogrammi. Stato `implemented`: i fogli sono stati guardati, ma il movimento non è stato visto in riproduzione.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-26 | Prima versione, dall'analisi del tutorial (trascrizione e fotogrammi con `eyes`) |
