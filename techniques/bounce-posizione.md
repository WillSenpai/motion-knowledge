---
id: motion-059
slug: bounce-posizione
name: Rimbalzo elastico sulla posizione
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 6 video (voce di catalogo «bounce-posizione»)"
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
keywords: ["rimbalzo","elastico","sulla","posizione","bounce"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Rimbalzo elastico sulla posizione

## Ricerca · rimbalzo elastico sulla posizione bounce

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-059`, categoria testo. Testo, avatar e fumetto salgono (o scendono) con un movimento di posizione rigido e un rimbalzo smorzato, sfalsati di due fotogrammi tra loro: le lettere entrano una dopo l'altra, poi avatar e fumetto. Approssima l'espressione di rimbalzo applicata a Position in After Effects.

## 2. Obiettivo visivo
Un movimento di posizione con pochi keyframe (anche rigido, senza ease) più un'espressione di rimbalzo fa salire o scendere testo, bolle, avatar e icone con oscillazione smorzata; gli elementi possono essere sfalsati di due frame.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Elementi fuori posto di `distanza` verso `direzione`, invisibili.
- Fine: Elementi in posizione, dopo l'oscillazione smorzata.

## 5. Riferimenti e provenienza
- How to Animate IPhone Calendar (bart-vfx) — https://www.youtube.com/watch?v=BVfJAGPIvG0&t=310s (5:10–5:32)
- That Text Bubble Animation will Save You Hours  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=IsViVfqfEkc&t=229s (3:49–4:14)
- These Minimalistic Animations Take Over Instagram! | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=WD1fG3W21Ps&t=255s (4:15–4:59)
- How to make iMessage Text Bubble Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=gr-znnBnhpk&t=392s (6:32–7:13)
- 3 Editing Tricks to Hook Viewers (bart-vfx) — https://www.youtube.com/watch?v=tHhk8QhImQA&t=287s (4:47–5:28)
- How to actually make UI Editing Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=gD-ypLsKls4&t=533s (8:53–10:37)

In After Effects (dalla fonte):
- Keyframe di posizione e spostamento verso il basso
- Alt+click sullo stopwatch di Position e incolla l'espressione (dal commento del video, non nel digest)
- Comprimi i keyframe per un movimento più intenso
- Keyframe di Position con movimento verso l'alto dal basso, non si applica ease
- Comprimi i keyframe per un movimento più rapido
- Keyframe di Position, avatar spostato in basso
- Alt+click sullo stopwatch e incolla l'espressione dal commento (non nel digest)
- Keyframe di Position: giu e a sinistra
- Alt+click sullo stopwatch e incollare l'espressione di rimbalzo fornita nei commenti del video
- Keyframe di posizione a 3 frame in avanti

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `avatar` (image, dentro `scena`)
- `titolo` (text-split, dentro `scena`)
- `fumetto` (shape, dentro `scena`)
- `testoFumetto` (text, dentro `fumetto`)

## 7. Principio di animazione
Un movimento di posizione con pochi keyframe (anche rigido, senza ease) più un'espressione di rimbalzo fa salire o scendere testo, bolle, avatar e icone con oscillazione smorzata; gli elementi possono essere sfalsati di due frame.

## 8. Scomposizione temporale
Default: 31 fotogrammi a 30 fps (0-30).

## 9. Keyframe e trasformazioni
- `titolo.translate` (stagger): t=`0` → `distanza`; t=`1` → [`0`, `0`] (`easing`)
- `titolo.opacity` (stagger): t=`0` → `0`; t=`0.12` → `1` (`power2.out`); t=`1` → `1`
- `avatar.translate`: t=`0` → `distanza`; t=`sfasamento` → `distanza`; t=`1` → [`0`, `0`] (`easing`)
- `avatar.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`); t=`1` → `1`
- `fumetto.translate`: t=`0` → `distanza`; t=`sfasamento` → `distanza`; t=`1` → [`0`, `0`] (`easing`)
- `fumetto.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: spring(0.5) (alternative: spring(0.4), spring(0.6), back.out(1.5), back.out(1.7)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 31 | Durata (fotogrammi) |
| `direzione` | enum | "up" | Direzione di arrivo (da dove parte) |
| `distanza` | number | 300 | Distanza di partenza (px) |
| `easing` | easing | "spring(0.5)" | Rimbalzo (approssima l'espressione di Bart) |
| `sfasamento` | number | 0.0667 | Sfasamento tra gli elementi (frazione della durata; 0,0667 = 2 fotogrammi a 31) |
| `text` | string | "SALTA SU" | Titolo |
| `testoFumetto` | string | "Ciao!" | Testo del fumetto |
| `staggerFrames` | integer | 2 | Sfasamento delle lettere (fotogrammi) |
| `dimensioneAvatar` | number | 240 | Dimensione dell'avatar (px) |
| `immagine` | string | "" | Immagine dell'avatar (vuoto = gradiente) |
| `coloreFumetto` | color | "#2a2f45" | Colore del fumetto |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- L'espressione di rimbalzo (dal commento del video, non riportata) è approssimata da spring(0.4-0.6) o back.out(1.4-1.7). Approssimazione dichiarata: non è l'oscillazione esatta dell'espressione.
- Valori di Bart: keyframe di posizione a 3 fotogrammi (qui comprimibile abbassando la durata), sfasamento di 2 fotogrammi tra gli elementi. L'arrivo è rigido (nessun ease) e il rimbalzo viene tutto dall'easing finale.
- Lo sfasamento di avatar e fumetto è una frazione della durata (0,0667 = 2 fotogrammi a durata 31): se si cambia la durata, adeguarlo (2 / (durata - 1)). Le lettere usano invece uno stagger in fotogrammi interi.
- Distanze, dimensioni, colori e testi sono dimostrativi (stimati).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `bounce-posizione`, `bounce-posizione--da-sinistra-morbido`, `bounce-posizione--dall-alto-back`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/bounce-posizione/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/bounce-posizione/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto da-sinistra-morbido](../library/techniques/bounce-posizione/previews/da-sinistra-morbido/confronto.json)
- [confronto dall-alto-back](../library/techniques/bounce-posizione/previews/dall-alto-back/confronto.json)
- [confronto default](../library/techniques/bounce-posizione/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9997 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [da-sinistra-morbido](../library/techniques/bounce-posizione/previews/da-sinistra-morbido/foglio.jpg) · [dall-alto-back](../library/techniques/bounce-posizione/previews/dall-alto-back/foglio.jpg) · [default](../library/techniques/bounce-posizione/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
