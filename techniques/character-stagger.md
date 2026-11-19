---
id: motion-002
slug: character-stagger
name: Character Stagger
category: kinetic-typography
difficulty: beginner
version: 1.0.0
source_type: original
source_reference: Versione minima creata per la prova FASE 16 (terzo test).
source_license: progetto
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related:
  - masked-text-reveal
composable_with:
  - masked-text-reveal
alternative_to: []
derived_from: []
replaced_by: []
keywords:
  - lettere
  - caratteri
  - stagger
  - sequenza
  - ritardo
  - parola
  - character
  - letters
  - kinetic typography
tags:
  - motion-design
  - kinetic-typography
updated: 2026-11-19
---
# Character Stagger

## Ricerca · lettere caratteri stagger sequenza ritardo parola · character letters stagger word

## 1. Identità della tecnica
`motion-002`. Ogni lettera è un elemento con la stessa animazione, sfasata di `staggerFrames`. In After Effects è un *Text Animator* (Position + Opacity) con *Range Selector* per caratteri e offset animato.

## 2. Obiettivo visivo
La parola si «scrive» in un'onda ordinata: il ritmo nasce dal ritardo costante, non da movimenti diversi per lettera.

## 3. Contesto di utilizzo
Parole brevi e titoli. Le lettere singole vanno usate solo se motivate: secondo la regola di AGENTS.md e di `kinetic-typography`, per frasi si anima per riga o per parola.

## 4. Risultato atteso
La lettera *i* inizia al fotogramma `i × staggerFrames`; all'ultimo fotogramma tutte le lettere sono a riposo.

## 5. Riferimenti e provenienza
Originale. Valori di stagger: 1 fotogramma a 30 fps (HyperFrames, `motion.md`) contro 20-40 ms per lettera (`kinetic-typography`); default 2 fotogrammi (67 ms) per leggibilità con 6 lettere.

## 6. Elementi grafici coinvolti
`frame` → `chars` (`text-split`: uno `span` per carattere, `inline-block`).

## 7. Principio di animazione
Overlapping action + stagger: la stessa curva sfasata nel tempo.

## 8. Scomposizione temporale
Default: 24 fotogrammi totali (0-23), stagger 2, 6 lettere → ogni lettera ha una finestra di 24 − 2×5 = 14 fotogrammi.
| Fotogrammi | Cosa succede |
|---|---|
| 0-13 | lettera 1 |
| 10-23 | lettera 6 |

## 9. Keyframe e trasformazioni
Per lettera: `translate` `[0, 60%]` → `[0, 0]`; `opacity` 0 → 1 a `t = 0,6`.

## 10. Curve di easing
Entrata `power4.out`; uscita `power3.in`. Vedi [[easing-curves]].

## 11. Dipendenze
Runtime come [[masked-text-reveal]].

## 12. Parametri modificabili
`text`, `durationInFrames` (totale), `staggerFrames`, `direction`, `distance`, `easing`, `phase`, `exitEasing`, `fontFamily`, `fontSize`, `color`, `background`.

## 13. Limitazioni tecniche
`durationInFrames − staggerFrames × (lettere − 1)` deve essere ≥ 2, altrimenti la spec viene rifiutata. Le legature e il kerning tra lettere si perdono con gli `span` separati. Non ha maschera: per lettere mascherate servirebbe una variante.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx) (ramo `text-split`), composizioni `character-stagger` e `character-stagger--uscita`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (un tween per lettera, sfasato), progetto [index.html](../library/techniques/character-stagger/hyperframes/index.html), specifica [motion-spec.json](../library/techniques/character-stagger/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[masked-text-reveal]]
### COMPOSABLE_WITH
- [[masked-text-reveal]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto.json](../library/techniques/character-stagger/previews/default/confronto.json)

## 17. Esempi di composizione
[[titolo-maschera-stagger-uscita]] (riga «DESIGN»).

## 18. Test e validazione
| Livello | Controllo | Esito | Data |
|---|---|---|---|
| Specifica | schema, semantica, 3 checks (default e uscita), continuità in→out | superato | 2026-11-19 |
| Rendering (fotogrammi) | 5 fotogrammi per motore; SSIM ≥ 0,9988 | superato | 2026-11-19 |
| Rendering (video) | ricetta recipe-001 renderizzata dopo l'approvazione di William (revisione v1): Remotion 80 fotogrammi, 30 fps, 2,667 s, conforme; HyperFrames 80 fotogrammi, 2,667 s, conforme al secondo render (il primo ne aveva 81 per un arrotondamento del generatore, corretto) | superato in entrambi i motori | 2026-11-19 |
| Estetica | sequenza completa del video Remotion della ricetta: cascata regolare, senza salti | superato (riproduzione a velocità reale non guardata) | 2026-11-19 |

Anteprime: [default](../library/techniques/character-stagger/previews/default/foglio.jpg) · [uscita](../library/techniques/character-stagger/previews/uscita/foglio.jpg).

## 19. Problemi noti
Nessuno rilevato sui fotogrammi.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-19 | Versione minima per la prova di composizione |
