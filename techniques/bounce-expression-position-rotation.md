---
id: motion-063
slug: bounce-expression-position-rotation
name: Rimbalzo via espressione su posizione e rotazione
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «bounce-expression-position-rotation»)"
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
keywords: ["rimbalzo","via","espressione","posizione","rotazione","bounce","expression","position","rotation"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Rimbalzo via espressione su posizione e rotazione

## Ricerca · rimbalzo via espressione posizione rotazione bounce expression position rotation

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-063`, categoria effetto. Un null controller muove in blocco tre icone: il gruppo arriva dal basso con un rimbalzo smorzato e una piccola rotazione (da -5° a -3,5°) che si assesta, mentre le icone al suo interno hanno un secondo rimbalzo sfalsato di 2 fotogrammi, che rende l'insieme più naturale. Approssima l'espressione di bounce di After Effects applicata a Position e Rotation del controller.

## 2. Obiettivo visivo
Dopo un keyframe di posizione (o piccola rotazione di pochi gradi che torna a zero) un'espressione di bounce aggiunge oscillazione smorzata, più ampia quanto più veloce è l'arrivo; applicata su un null controller muove tutti i figli. Icone sfalsate di 2 frame rendono il rimbalzo più naturale.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Controller e icone in basso e invisibili, inclinati di -5°.
- Fine: Tre icone ferme al centro, controller inclinato di -3,5°.

## 5. Riferimenti e provenienza
- I made SPOTIFY AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=4Bv00LnTXQ4&t=376s (6:16–7:20)
- Create Once. Reuse Forever. Folder Template for AE Projects (bart-vfx) — https://www.youtube.com/watch?v=8n2GSK9ZZLk&t=228s (3:48–4:51)
- Steal that Interactive UI Animation! (bart-vfx) — https://www.youtube.com/watch?v=PInsfrmov2s&t=127s (2:07–2:47)
- When You Make Apple Style Dynamic (bart-vfx) — https://www.youtube.com/watch?v=qwCMFqPTF88&t=528s (8:48–10:23)
- How to create Animated Messages for Instagram | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=wKRW5QTLs7k&t=408s (6:48–7:08)

In After Effects (dalla fonte):
- Selezionare tutte le icone, P per position, keyframe e poi cinque frame dopo con valore più in basso
- Alt+clic sullo stopwatch e incollare l'espressione di rimbalzo dai commenti del video (il testo non è nel parlato)
- Keyframe sfasati di circa due frame tra le icone
- P per il keyframe di Position, sposta il playhead all'inizio e cambia Y
- Alt+clic sul cronometro di Position e incolla l'espressione (il testo dell'espressione non è nel digest)
- Track matte cambiato sul Folder BG per risolvere il fuori-cornice
- Keyframe Position sul precomp Folder, poi sposta Y più in basso
- Alt+clic sul cronometro e incolla l'espressione; l'intensità è stata aumentata (il digest non dà valori)
- Keyframe di opacità per la dissolvenza in entrata; F9 sui due keyframe
- Motion blur sul livello, poi nuovo precomp Folder

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `controller` (group, dentro `frame`)
- `icona1` (shape, dentro `controller`)
- `icona2` (shape, dentro `controller`)
- `icona3` (shape, dentro `controller`)

## 7. Principio di animazione
Dopo un keyframe di posizione (o piccola rotazione di pochi gradi che torna a zero) un'espressione di bounce aggiunge oscillazione smorzata, più ampia quanto più veloce è l'arrivo; applicata su un null controller muove tutti i figli. Icone sfalsate di 2 frame rendono il rimbalzo più naturale.

## 8. Scomposizione temporale
Default: 31 fotogrammi a 30 fps (0-30).

## 9. Keyframe e trasformazioni
- `controller.translate`: t=`0` → [`0`, `distanza`]; t=`1` → [`0`, `0`] (`easing`)
- `controller.rotate`: t=`0` → `rotazioneIniziale`; t=`1` → `rotazioneFinale` (`easing`)
- `controller.opacity`: t=`0` → `0`; t=`0.2` → `1` (`power2.out`)
- `icona1.translate`: t=`0` → [`0`, `distanzaIcone`]; t=`sfasamento` → [`0`, `distanzaIcone`]; t=`1` → [`0`, `0`] (`easing`)
- `icona1.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`); t=`1` → `1`
- `icona2.translate`: t=`0` → [`0`, `distanzaIcone`]; t=`sfasamento` → [`0`, `distanzaIcone`]; t=`1` → [`0`, `0`] (`easing`)
- `icona2.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`); t=`1` → `1`
- `icona3.translate`: t=`0` → [`0`, `distanzaIcone`]; t=`sfasamento` → [`0`, `distanzaIcone`]; t=`1` → [`0`, `0`] (`easing`)
- `icona3.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: spring(0.5) (alternative: spring(0.4), spring(0.6), back.out(1.5), back.out(1.7)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 31 | Durata (fotogrammi) |
| `distanza` | number | 520 | Partenza del controller in basso (px) |
| `distanzaIcone` | number | 140 | Rimbalzo aggiuntivo delle icone (px) |
| `rotazioneIniziale` | number | -5 | Rotazione di partenza (gradi) |
| `rotazioneFinale` | number | -3.5 | Rotazione finale (gradi) |
| `easing` | easing | "spring(0.5)" | Rimbalzo (approssima l'espressione di Bart) |
| `sfasamento` | number | 0.0667 | Sfasamento tra icone (frazione della durata; 0,0667 = 2 fotogrammi a durata 31) |
| `coloreIcona1` | color | "#ff4d6d" | Colore icona 1 |
| `coloreIcona2` | color | "#ffb347" | Colore icona 2 |
| `coloreIcona3` | color | "#4dc3ff" | Colore icona 3 |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- L'espressione di rimbalzo (testo incollato dai commenti del video, non nel parlato) è approssimata da spring(0.4-0.6) o back.out(1.4-1.7): approssimazione dichiarata. Il rimbalzo è più ampio quanto più veloce è l'arrivo, come nell'originale, perché lo spring parte da una distanza maggiore.
- Il controller è un gruppo (null): le icone ereditano posizione e rotazione. Lo sfasamento di 2 fotogrammi (valore di Bart) è una frazione della durata: a durata D vale 2/(D-1).
- Stimati: distanza 520 px, rimbalzo icone 140 px, forme e colori delle icone. La rotazione d'impatto di 8° detta nel video non è un keyframe a parte: lo spring oltrepassa il valore finale da solo.
- Il motion blur sul livello e il track matte sul Folder BG non sono modellati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `bounce-expression-position-rotation`, `bounce-expression-position-rotation--morbido-lento`, `bounce-expression-position-rotation--secco-back`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/bounce-expression-position-rotation/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/bounce-expression-position-rotation/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/bounce-expression-position-rotation/previews/default/confronto.json)
- [confronto morbido-lento](../library/techniques/bounce-expression-position-rotation/previews/morbido-lento/confronto.json)
- [confronto secco-back](../library/techniques/bounce-expression-position-rotation/previews/secco-back/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9979 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/bounce-expression-position-rotation/previews/default/foglio.jpg) · [morbido-lento](../library/techniques/bounce-expression-position-rotation/previews/morbido-lento/foglio.jpg) · [secco-back](../library/techniques/bounce-expression-position-rotation/previews/secco-back/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
