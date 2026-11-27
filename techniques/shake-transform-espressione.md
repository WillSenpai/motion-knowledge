---
id: motion-130
slug: shake-transform-espressione
name: Shake con keyframe o espressione sul Transform
category: camera
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «shake-transform-espressione»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["shake","con","keyframe","espressione","sul","transform"]
tags: [motion-design, after-effects-inspired, camera]
generated_by: genera-note
updated: 2026-11-27
---
# Shake con keyframe o espressione sul Transform

## Ricerca · shake con keyframe espressione sul transform

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-130`, categoria camera. Scossa secca di tutta la scena: Position e Rotation del Transform di un adjustment layer con pochi keyframe a distanza di 2-3 fotogrammi (rotazione 0,4°, posizione spostata in basso a sinistra, ritorno all'origine) e Easy Ease sui keyframe. In alternativa (parametro «espressione») un wiggle continuo come l'espressione incollata nel Transform.

## 2. Obiettivo visivo
Posizione e rotazione con piccoli valori alternati ogni 2 frame, o un'espressione sul Transform di un adjustment layer, scuotono la scena; il picco in graph editor regola l'intensità e lo shutter angle lo ammorbidisce.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena ferma, in posizione e rotazione 0.
- Fine: Scena di nuovo ferma in posizione e rotazione 0 (la scossa è un picco, non un'entrata). Con «espressione» il wiggle continua fino alla fine.

## 5. Riferimenti e provenienza
- How to actually make Banger Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=gyo7An-3XrM&t=393s (6:33–7:16)
- That Shake Effect is the Sauce for Transitions (bart-vfx) — https://www.youtube.com/watch?v=qRYWElNNQfc&t=82s (1:22–2:14)

In After Effects (dalla fonte):
- Transform con keyframe di Position e Rotation all'inizio
- Dopo 2 frame: Rotation 0.4
- Dopo un altro frame: Position spostata leggermente in basso e a sinistra
- Dopo 2 frame: copia il primo keyframe di posizione
- Dopo 3 frame: Rotation 0
- Alt+click sullo stopwatch del Transform
- Incolla l'espressione dal commento del video (non nel digest)
- Seleziona i keyframe di Position e applica F9 (easy ease)
- Graph editor: sposta la maniglia gialla dell'ultimo keyframe verso sinistra per diminuire l'intensità
- Disattiva composition shutter e imposta Shutter Angle 200

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `bordoAlto` (shape, dentro `scena`)
- `bordoBasso` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `barra` (shape, dentro `scena`)

## 7. Principio di animazione
Posizione e rotazione con piccoli valori alternati ogni 2 frame, o un'espressione sul Transform di un adjustment layer, scuotono la scena; il picco in graph editor regola l'intensità e lo shutter angle lo ammorbidisce.

## 8. Scomposizione temporale
Default: 9 fotogrammi a 30 fps (0-8).

## 9. Keyframe e trasformazioni
- `scena.translate`: t=`0` → [`0`, `0`]; t=`0.375` → [`ampiezza`, `ampiezza`] (`easing`); t=`0.625` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]
- `scena.rotate`: t=`0` → `0`; t=`0.25` → `rotazione` (`easing`); t=`1` → `0` (`easing`)
- `scena.wiggle`: t=`0` → [`ampiezzaWiggle`, `ampiezzaWiggle`, `frequenzaWiggle`, `rollioWiggle`]; t=`1` → [`ampiezzaWiggle`, `ampiezzaWiggle`, `frequenzaWiggle`, `rollioWiggle`]

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SHAKE" | Testo |
| `durationInFrames` | integer | 9 | Durata (fotogrammi; i keyframe della scossa sono in proporzione: 9 = 0, 2, 3, 5, 8) |
| `ampiezza` | number | 14 | Spostamento della scossa (px, verso sinistra e in basso) |
| `rotazione` | number | 0.4 | Rotazione del picco (°) |
| `easing` | easing | "power2.inOut" | Easing dei keyframe (Easy Ease = power2.inOut) |
| `espressione` | boolean | false | Aggiungi il wiggle continuo (l'espressione sul Transform) |
| `ampiezzaWiggle` | number | 12 | Ampiezza del wiggle (px) |
| `frequenzaWiggle` | number | 8 | Frequenza del wiggle (oscillazioni al secondo) |
| `rollioWiggle` | number | 0.4 | Rollio del wiggle (°) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `colorAccento` | color | "#ff8a3d" | Colore dei bordi e della barra |
| `background` | color | "#1b1613" | Sfondo |

## 13. Limitazioni tecniche
- Keyframe di Bart in fotogrammi: Rotation 0,4 dopo 2, Position spostata dopo 3 (in basso e a sinistra), ritorno alla posizione iniziale dopo 5, Rotation 0 dopo 8. Con durata 9 i valori t (0,25 / 0,375 / 0,625 / 1) cadono su quei fotogrammi; con un'altra durata la scossa si dilata in proporzione.
- Valore stimato: lo spostamento (14 px) e il verso preciso (sinistra/basso) non sono dati dal tutorial; la rotazione 0,4° e l'intervallo di 2 fotogrammi sì.
- Il picco del graph editor (maniglia gialla verso sinistra per diminuire l'intensità) è reso con il parametro «ampiezza»; Easy Ease (F9) con «easing» power2.inOut.
- Lo shutter angle 200 (motion blur) non è modellato: i fotogrammi restano nitidi.
- L'espressione incollata da Bart non è nel digest: «espressione» aggiunge un wiggle generico a rumore deterministico (seme 3), valori stimati; è un'approssimazione, non l'espressione originale. In HyperFrames richiede il campionatore.
- I bordi arancioni a 60 px dai margini rendono visibile lo spostamento; il testo e la barra sono contenuto dimostrativo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `shake-transform-espressione`, `shake-transform-espressione--espressione`, `shake-transform-espressione--intenso`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/shake-transform-espressione/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/shake-transform-espressione/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/shake-transform-espressione/previews/default/confronto.json)
- [confronto espressione](../library/techniques/shake-transform-espressione/previews/espressione/confronto.json)
- [confronto intenso](../library/techniques/shake-transform-espressione/previews/intenso/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9978 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/shake-transform-espressione/previews/default/foglio.jpg) · [espressione](../library/techniques/shake-transform-espressione/previews/espressione/foglio.jpg) · [intenso](../library/techniques/shake-transform-espressione/previews/intenso/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
