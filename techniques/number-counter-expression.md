---
id: motion-147
slug: number-counter-expression
name: Contatore numerico con espressione
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «number-counter-expression»)"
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
keywords: ["contatore","numerico","con","espressione","number","counter","expression"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Contatore numerico con espressione

## Ricerca · contatore numerico con espressione number counter expression

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-147`, categoria testo. Un numero scorre da un valore a un altro senza ricostruire il testo: in After Effects uno Slider Control pilota l'espressione sul Source Text, con keyframe a picco a sinistra (partenza veloce, arrivo morbido). Qui il valore è una traccia `counter` che aggiorna il testo a ogni fotogramma.

## 2. Obiettivo visivo
Uno Slider Control pilota l'espressione sul Source Text: i keyframe dello slider (curva a picco) fanno scorrere il numero (da 1 a 50 o da 23 in giù) senza ricostruire il testo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Il numero mostra il valore iniziale.
- Fine: Il numero mostra il valore finale.

## 5. Riferimenti e provenienza
- How I Edited 3D Smooth Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=8GgQYioIewc&t=23s (0:23–1:05)
- How to actually make Apple UI Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=e8PBPn6G73w&t=1085s (18:05–19:31)

In After Effects (dalla fonte):
- Creare un testo di 50, centrarlo e ingrandirlo
- Aggiungere l'effetto Slider Control
- Alt+clic sullo stopwatch del Source Text e incollare l'espressione dai commenti del video
- Impostare il valore dello slider a 50 con keyframe, selezionare i keyframe ed usare F9 e il Graph Editor per un picco a sinistra
- Sostituire l'ultimo numero con 49 e rimuovere lo Slider Control per la versione finale
- Testo con 23, colore bianco
- Effect > Slider Control, rinominato minutes
- Alt+click sul cronometro di Source Text e incollare la terza espressione dai commenti
- Valore finale 23.01

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `numero` (text, dentro `frame`)

## 7. Principio di animazione
Uno Slider Control pilota l'espressione sul Source Text: i keyframe dello slider (curva a picco) fanno scorrere il numero (da 1 a 50 o da 23 in giù) senza ricostruire il testo.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `numero.counter`: t=`0` → `da`; t=`1` → `a` (`easing`)

## 10. Curve di easing
- `easing`: power4.out (alternative: expo.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `da` | number | 1 | Valore iniziale |
| `a` | number | 50 | Valore finale |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `easing` | easing | "power4.out" | Easing dello scorrimento (picco a sinistra) |
| `color` | color | "#ffffff" | Colore del numero |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 420 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Default dai valori del video: da 1 a 50 (e conto alla rovescia da 23). Durata e curva sono stimate: il video usa un picco a sinistra nel Graph Editor (F9), qui power4.out.
- Il numero è arrotondato a intero (decimals 0). La variante a 23.01 con decimali del video non è parametrizzata: i decimali sono fissi nella traccia.
- Lo Slider Control e l'espressione non esistono nel motore: la traccia `counter` interpola direttamente il valore mostrato.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `number-counter-expression`, `number-counter-expression--centinaia`, `number-counter-expression--conto-alla-rovescia`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/number-counter-expression/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/number-counter-expression/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto centinaia](../library/techniques/number-counter-expression/previews/centinaia/confronto.json)
- [confronto conto-alla-rovescia](../library/techniques/number-counter-expression/previews/conto-alla-rovescia/confronto.json)
- [confronto default](../library/techniques/number-counter-expression/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9984 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [centinaia](../library/techniques/number-counter-expression/previews/centinaia/foglio.jpg) · [conto-alla-rovescia](../library/techniques/number-counter-expression/previews/conto-alla-rovescia/foglio.jpg) · [default](../library/techniques/number-counter-expression/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
