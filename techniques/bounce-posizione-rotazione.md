---
id: motion-060
slug: bounce-posizione-rotazione
name: Rimbalzo su posizione e rotazione
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 6 video (voce di catalogo «bounce-posizione-rotazione»)"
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
keywords: ["rimbalzo","posizione","rotazione","bounce"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Rimbalzo su posizione e rotazione

## Ricerca · rimbalzo posizione rotazione bounce

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-060`, categoria forma. Lo stesso rimbalzo smorzato su Position, Scale e Rotation insieme: una scheda e un cuore entrano dal basso ruotando e crescendo, con oscillazione elastica e due fotogrammi di sfasamento (cuore, bottoni, cartelle, flick). Approssima l'espressione copiata tra le tre proprietà in After Effects.

## 2. Obiettivo visivo
La stessa espressione di rimbalzo su Position, Scale e Rotation (copiata dai commenti) con keyframe a intervalli irregolari e picco nel graph editor dà un movimento elastico e vivo, per cuori, bottoni, cartelle e flick.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scheda e cuore invisibili, in basso, rimpiccioliti e ruotati.
- Fine: Scheda e cuore in posizione, scala 1, rotazione 0.

## 5. Riferimenti e provenienza
- Master Viral Apple Motion Graphics in 20 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=2qYGJ_xTGiQ&t=112s (1:52–4:55)
- How to Animate IPhone Calendar (bart-vfx) — https://www.youtube.com/watch?v=BVfJAGPIvG0&t=428s (7:08–7:50)
- The actual breakdown of Apple UI Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=cXbcQuS2frM&t=148s (2:28–3:35)
- Every Editor Should Know This | After Effects (bart-vfx) — https://www.youtube.com/watch?v=vYrYocFsONw&t=240s (4:00–4:43)
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=x25TWuXAn1E&t=154s (2:34–4:29)
- When You Make Apple Style Dynamic (bart-vfx) — https://www.youtube.com/watch?v=qwCMFqPTF88&t=88s (1:28–2:18)

In After Effects (dalla fonte):
- Pick whip dal cuore al frame
- Espressione di rimbalzo copiata dal materiale del tutorial, incollata con Alt+clic sullo stopwatch di rotation, scale e position del frame, e rotation e position del cuore
- Position: keyframe più avanti, Y più in basso all'inizio
- Keyframe Assistant > Easy Ease; Graph Editor: handle spinto a sinistra e sollevato
- Rotation e scale: F9, picco spostato a sinistra e sollevato
- Cuore: rotation copiata dal frame, position con keyframe più in basso; keyframe spostati di due frame
- Keyframe di Rotation sul flick: spostamento a sinistra e ritorno a zero
- Espressione di Position copiata con Alt+click su Rotation
- Seleziona i primi due keyframe di rotazione e applica F9
- Alt+click sul cronometro di Position, Scale e Rotation

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `scheda` (shape, dentro `scena`)
- `testoScheda` (text, dentro `scheda`)
- `cuore` (svg, dentro `scena`)
- `cuorePath` (path, dentro `cuore`)

## 7. Principio di animazione
La stessa espressione di rimbalzo su Position, Scale e Rotation (copiata dai commenti) con keyframe a intervalli irregolari e picco nel graph editor dà un movimento elastico e vivo, per cuori, bottoni, cartelle e flick.

## 8. Scomposizione temporale
Default: 31 fotogrammi a 30 fps (0-30).

## 9. Keyframe e trasformazioni
- `scheda.translate`: t=`0` → [`0`, `distanza`]; t=`sfasamento` → [`0`, `distanza`]; t=`1` → [`0`, `0`] (`easing`)
- `scheda.scale`: t=`0` → `scalaIniziale`; t=`sfasamento` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `scheda.rotate`: t=`0` → `rotazione`; t=`sfasamento` → `rotazione`; t=`1` → `0` (`easing`)
- `scheda.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`); t=`1` → `1`
- `cuore.translate`: t=`0` → [`0`, `distanza`]; t=`sfasamento` → [`0`, `distanza`]; t=`1` → [`0`, `0`] (`easing`)
- `cuore.scale`: t=`0` → `scalaIniziale`; t=`sfasamento` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `cuore.rotate`: t=`0` → `rotazione`; t=`sfasamento` → `rotazione`; t=`1` → `0` (`easing`)
- `cuore.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: spring(0.5) (alternative: spring(0.4), spring(0.6), back.out(1.5), back.out(1.7)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LIKE" | Testo della scheda |
| `durationInFrames` | integer | 31 | Durata (fotogrammi) |
| `distanza` | number | 420 | Partenza in basso (px) |
| `rotazione` | number | 14 | Rotazione di partenza (gradi) |
| `scalaIniziale` | number | 0.6 | Scala di partenza |
| `easing` | easing | "spring(0.5)" | Rimbalzo (approssima l'espressione di Bart) |
| `sfasamento` | number | 0.0667 | Sfasamento del cuore (frazione della durata; 0,0667 = 2 fotogrammi a 31) |
| `coloreScheda` | color | "#2a2f45" | Colore della scheda |
| `coloreCuore` | color | "#ff4d6d" | Colore del cuore |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- L'espressione di rimbalzo (copiata dai commenti del video, non riportata) agisce su tre proprietà: qui è approssimata da spring(0.4-0.6) o back.out(1.4-1.7) sui tre movimenti insieme. Approssimazione dichiarata.
- Il ritmo a gradini (keyframe a intervalli irregolari, picco spostato nel Graph Editor) non è modellato: tutte le proprietà partono dallo stesso fotogramma e usano la stessa curva. Il cuore parte con 2 fotogrammi di sfasamento (valore di Bart) e ruota in verso opposto.
- Lo sfasamento è una frazione della durata (0,0667 = 2 fotogrammi a durata 31): se si cambia la durata, adeguarlo (2 / (durata - 1)).
- Pick whip tra cuore e cornice non modellato. Distanze, rotazione di partenza (14 gradi), scala di partenza, colori e forme sono stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `bounce-posizione-rotazione`, `bounce-posizione-rotazione--morbido`, `bounce-posizione-rotazione--rapido-back`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/bounce-posizione-rotazione/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/bounce-posizione-rotazione/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/bounce-posizione-rotazione/previews/default/confronto.json)
- [confronto morbido](../library/techniques/bounce-posizione-rotazione/previews/morbido/confronto.json)
- [confronto rapido-back](../library/techniques/bounce-posizione-rotazione/previews/rapido-back/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9976 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/bounce-posizione-rotazione/previews/default/foglio.jpg) · [morbido](../library/techniques/bounce-posizione-rotazione/previews/morbido/foglio.jpg) · [rapido-back](../library/techniques/bounce-posizione-rotazione/previews/rapido-back/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
