---
id: motion-049
slug: bounce-expression-ui
name: Elementi UI con rimbalzo da espressione
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 7 video (voce di catalogo «bounce-expression-ui»)"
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
keywords: ["elementi","con","rimbalzo","espressione","bounce","expression","ui"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Elementi UI con rimbalzo da espressione

## Ricerca · elementi con rimbalzo espressione bounce expression ui

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-049`, categoria ui. Pulsante, card e miniatura entrano dal basso con la stessa curva di rimbalzo, con tempi sfasati di pochi fotogrammi e una piccola rotazione di assestamento. Approssima l'espressione di rimbalzo copiata tra le proprietà in After Effects.

## 2. Obiettivo visivo
Posizione, Size, scala o rotazione di pulsanti, card e miniature oscillano con la stessa espressione di rimbalzo copiata, con tempi sfasati di pochi frame.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Nessun elemento visibile (opacità 0, fuori posto).
- Fine: Pulsante, card e miniatura in colonna, ognuno assestato dopo il rimbalzo.

## 5. Riferimenti e provenienza
- Your Edits Look CHEAP? Watch This | After Effects (bart-vfx) — https://www.youtube.com/watch?v=6NzEuOXCS10&t=784s (13:04–14:47)
- How to make Trending UI Animations in After Effects (bart-vfx) — https://www.youtube.com/watch?v=8xRhfmUNeRU&t=773s (12:53–13:35)
- Every Editor Uses that Bounce Effect - You Should Too (bart-vfx) — https://www.youtube.com/watch?v=JgQrFKR6LGk&t=219s (3:39–4:28)
- How to actually make Trending UI Animations in After Effects! (bart-vfx) — https://www.youtube.com/watch?v=YXOSnWXWo_I&t=783s (13:03–17:56)
- How to actually make UI Editing Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=gD-ypLsKls4&t=1041s (17:21–20:10)
- This animation is not for beginners (bart-vfx) — https://www.youtube.com/watch?v=hrMDzK2v2bA&t=23s (0:23–1:08)

In After Effects (dalla fonte):
- Disegnare un rettangolo arrotondato per il bottone, rinominarlo button e applicare l'espressione di rimbalzo alla posizione copiandola dal livello artista
- Creare una precomp con bottone e testo (tasto destro > Precompose)
- Nel testo del bottone impostare Animator 1 Y a -100 per una animazione piu' sottile rispetto a quella del titolo
- Collegare il testo al bottone tramite Pattern and Link (Parent and Link)
- Applicare un keyframe di opacita' da 0% a 100% con easy ease
- Creare un rettangolo con Rounded Rectangle Tool e deselezionare Constrain Proportions
- Keyframe della scala in X a un valore maggiore
- Copiare l'espressione di scala dal navigatore 1 e incollarla con Alt+clic sullo stopwatch
- Eliminare l'effetto Round Corners quando il rettangolo si allunga e impostare un keyframe di posizione
- Mascherare la miniatura con angoli arrotondati

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `pulsante` (shape, dentro `scena`)
- `testoPulsante` (text, dentro `pulsante`)
- `card` (shape, dentro `scena`)
- `testoCard` (text, dentro `card`)
- `miniatura` (image, dentro `scena`)

## 7. Principio di animazione
Posizione, Size, scala o rotazione di pulsanti, card e miniature oscillano con la stessa espressione di rimbalzo copiata, con tempi sfasati di pochi frame.

## 8. Scomposizione temporale
Default: 48 fotogrammi a 30 fps (0-47).

## 9. Keyframe e trasformazioni
- `pulsante.translate`: t=`0` → [`0`, `offset1`]; t=`1` → [`0`, `0`] (`easing`)
- `pulsante.rotate`: t=`0` → `rotazione`; t=`1` → `0` (`easing`)
- `pulsante.opacity`: t=`0` → `0`; t=`sfasamento` → `1` (`power2.out`); t=`1` → `1`
- `card.translate`: t=`0` → [`0`, `offset2`]; t=`sfasamento` → [`0`, `offset2`]; t=`1` → [`0`, `0`] (`easing`)
- `card.rotate`: t=`0` → `rotazioneCard`; t=`sfasamento` → `rotazioneCard`; t=`1` → `0` (`easing`)
- `card.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`); t=`1` → `1`
- `miniatura.translate`: t=`0` → [`0`, `offset3`]; t=`sfasamento` → [`0`, `offset3`]; t=`1` → [`0`, `0`] (`easing`)
- `miniatura.rotate`: t=`0` → `rotazione`; t=`sfasamento` → `rotazione`; t=`1` → `0` (`easing`)
- `miniatura.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: spring(0.5) (alternative: spring(0.4), spring(0.6), back.out(1.5), back.out(1.7), expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text1` | string | "GET STARTED" | Testo del pulsante |
| `text2` | string | "UI CARD" | Testo della card |
| `durationInFrames` | integer | 48 | Durata (fotogrammi) |
| `easing` | easing | "spring(0.5)" | Easing del rimbalzo |
| `sfasamento` | number | 0.045 | Sfasamento tra gli elementi (frazione della durata; 0,045 ≈ 2 fotogrammi a 48) |
| `offset1` | number | 200 | Partenza Y del pulsante (px) |
| `offset2` | number | 400 | Partenza Y della card (px) |
| `offset3` | number | 600 | Partenza Y della miniatura (px) |
| `rotazione` | number | 3 | Rotazione iniziale di pulsante e miniatura (gradi) |
| `rotazioneCard` | number | 5 | Rotazione iniziale della card (gradi) |
| `ombra` | number | 0.3 | Opacità dell'ombra (0-1) |
| `larghezza` | number | 650 | Larghezza (px) |
| `altezzaPulsante` | number | 190 | Altezza del pulsante (px) |
| `roundness` | number | 72 | Angoli arrotondati (px) |
| `immagine` | string | "" | Miniatura: file o URL (vuoto = gradiente) |
| `colorePulsante` | color | "#d97757" | Colore del pulsante |
| `coloreCard` | color | "#f4efe6" | Colore della card |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 64 | Dimensione (px) |
| `color` | color | "#1a1614" | Colore del testo |
| `background` | color | "#1d2a3d" | Sfondo |

## 13. Limitazioni tecniche
- L'espressione di rimbalzo di After Effects (oscillazione smorzata copiata tra proprietà) è approssimata dall'easing spring(0.5) sullo spostamento e sulla rotazione di assestamento: approssimazione dichiarata, non l'espressione reale. back.out(1.5-1.7) è l'alternativa con un solo sorpasso.
- Sfasamento di 2 fotogrammi (valore di Bart) tra gli elementi: è espresso come frazione della durata, perché i keyframe sono normalizzati (0,045 ≈ 2 fotogrammi a 48): se si cambia la durata, adeguarlo (2 ÷ (durata − 1)).
- Valori di Bart: partenze Y 200/400/600, rotazione di picco 3° (5° per l'elemento centrale), ombra 30%, 650×190 per il pulsante con angoli 72. Stimati: dimensioni di card e miniatura (380 e 420 px di altezza), colori, testi, durata.
- Non modellati: Animator Y del testo del bottone (-100), Parent and Link, Size/scala X della card che si allunga e Round Corners rimosso, motion blur della miniatura. La miniatura usa un'immagine opzionale con gradiente di ripiego.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `bounce-expression-ui`, `bounce-expression-ui--back-lento`, `bounce-expression-ui--spring-morbido`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/bounce-expression-ui/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/bounce-expression-ui/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto back-lento](../library/techniques/bounce-expression-ui/previews/back-lento/confronto.json)
- [confronto default](../library/techniques/bounce-expression-ui/previews/default/confronto.json)
- [confronto spring-morbido](../library/techniques/bounce-expression-ui/previews/spring-morbido/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9989 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [back-lento](../library/techniques/bounce-expression-ui/previews/back-lento/foglio.jpg) · [default](../library/techniques/bounce-expression-ui/previews/default/foglio.jpg) · [spring-morbido](../library/techniques/bounce-expression-ui/previews/spring-morbido/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
