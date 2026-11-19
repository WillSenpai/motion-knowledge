---
id: motion-004
slug: shape-pop
name: Shape Pop
category: shape-animation
difficulty: beginner
version: 1.0.0
source_type: original
source_reference: Shape Layer con Scale e Rotation e easing a molla, implementazione originale.
source_license: progetto
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
related:
  - trim-path-draw
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords:
  - forma
  - quadrato
  - rettangolo
  - cerchio
  - pillola
  - molla
  - rimbalzo
  - comparsa
  - scala
  - shape
  - pop
  - spring
  - bounce
  - scale
tags:
  - motion-design
  - after-effects-inspired
  - shape-animation
updated: 2026-11-19
---
# Shape Pop

## Ricerca · forma quadrato rettangolo cerchio pillola molla rimbalzo comparsa scala · shape pop spring scale

## 1. Identità della tecnica
`motion-004`. Un livello forma che passa da scala 0 a 1 con una molla, mentre la rotazione si raddrizza. In After Effects: Scale e Rotation su un Shape Layer, con un'espressione a molla o un overshoot nei keyframe.

## 2. Obiettivo visivo
Un elemento grafico (bollino, sfondo di un'etichetta, punto elenco) che arriva con energia e si assesta.

## 3. Contesto di utilizzo
Sfondi di etichette, icone astratte, punti di un elenco, accenti di colore sul cue. Fase `out` per farlo uscire.

## 4. Risultato atteso
Scala 0→1 con un leggero superamento (molla 0,6), rotazione da −45° a 0, opacità che arriva al 20% della durata. Nessun rimbalzo su opacità e colore.

## 5. Riferimenti e provenienza
Originale. Rapporti di smorzamento e regole sulla molla da motion-doctrine (vedi [[easing-curves]]).

## 6. Elementi grafici coinvolti
`frame` → `forma` (`shape`: un `div` con larghezza, altezza, colore e `borderRadius` da `forma`: rettangolo 6%, cerchio 50%, pillola 9999 px).

## 7. Principio di animazione
Scala e rotazione attorno al centro, follow-through dato dalla molla.

## 8. Scomposizione temporale
Default: 24 fotogrammi (0-23).
| Fotogrammi | Cosa succede |
|---|---|
| 0 | scala 0, −45°, opacità 0 |
| 0-5 | opacità 0→1 |
| 0-23 | scala 0→1 (`spring(0.6)`, supera 1 attorno a metà), rotazione −45°→0 (`power3.out`) |

## 9. Keyframe e trasformazioni
`scale` 0→1; `rotate` `rotation`→0 gradi; `opacity` 0→1 a `t = 0,2`. La fase `out` è l'inverso temporale con `exitEasing`.

## 10. Curve di easing
`spring(0.6)` (giocosa) di default. `spring(0.75-0.85)` per un registro premium, `spring(1)` senza superamento, `back.out(1.6)` come alternativa classica.

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
`forma`, `width`, `height`, `color`, `durationInFrames`, `easing`, `rotation`, `phase`, `exitEasing`, `background`.

## 13. Limitazioni tecniche
Solo forme da `div` (rettangoli e varianti arrotondate). Poligoni e stelle vanno fatti con un `path` SVG (vedi [[trim-path-draw]]), riempito, con le trasformazioni sull'elemento `svg`.

## 14. Implementazione Remotion
Ramo generico di [MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `shape-pop`, `shape-pop--cerchio`, `shape-pop--pillola`, `shape-pop--uscita`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto generato in `library/techniques/shape-pop/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/shape-pop/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[trim-path-draw]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto.json](../library/techniques/shape-pop/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora. Uso tipico: pillola colorata dietro una parola, che compare prima del testo.

## 18. Test e validazione
| Livello | Controllo | Esito | Data |
|---|---|---|---|
| Specifica | schema, `map` completa, 4 checks, continuità fase in → fase out | superato | 2026-11-19 |
| Codice | TypeScript strict; `hyperframes check` 0 errori | superato | 2026-11-19 |
| Fotogrammi | 4 casi × 5 fotogrammi per motore; SSIM ≥ 0,9998 | superato | 2026-11-19 |
| Video | — | non eseguito (serve approvazione) | — |

Anteprime: [default](../library/techniques/shape-pop/previews/default/foglio.jpg) · [cerchio](../library/techniques/shape-pop/previews/cerchio/foglio.jpg) · [pillola](../library/techniques/shape-pop/previews/pillola/foglio.jpg) · [uscita](../library/techniques/shape-pop/previews/uscita/foglio.jpg).

## 19. Problemi noti
Nessuno rilevato sui fotogrammi.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-19 | Prima versione: elemento `shape`, tre forme, molla |
