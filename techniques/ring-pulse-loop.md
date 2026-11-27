---
id: motion-123
slug: ring-pulse-loop
name: Ring Pulse Loop
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «ring-pulse-loop»)"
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
keywords: ["anello","che","espande","svanisce","ring","pulse","loop"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Ring Pulse Loop

## Ricerca · anello che espande svanisce ring pulse loop

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-123`, categoria effetto. Anello bianco (solo stroke) che cresce da zero fino a uscire dal quadro mentre l'opacità cala: onda d'urto o indicatore live. Il loopOut() di After Effects è approssimato con 2 cicli fissi scritti nei keyframe.

## 2. Obiettivo visivo
Un anello o bolla bianca cresce da zero mentre l'opacità cala (100 poi circa 20 o 0) e loopOut lo ripete, come onda d'urto o indicatore live.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Anello a scala 0 e opacità piena; punto al 60%.
- Fine: Anello a fine del secondo ciclo, ingrandito e con opacità finale.

## 5. Riferimenti e provenienza
- You need this Premium Effect from Apple | After Effects (bart-vfx) — https://www.youtube.com/watch?v=VUbcW_Y2dKM&t=109s (1:49–2:31)
- These Minimalistic Animations Take Over Instagram! | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=WD1fG3W21Ps&t=417s (6:57–8:25)
- Watch Me Edit with New After Effects BETA (much faster) (bart-vfx) — https://www.youtube.com/watch?v=_x-8yElZwkY&t=63s (1:03–2:52)

In After Effects (dalla fonte):
- Ellipse tool al centro con Shift; fill disattivato, stroke grande
- Keyframe di Scale a circa 2 secondi, scala aumentata fino a uscire dallo schermo; primo keyframe a 0
- Ellisse piccola, poi una seconda ellisse più piccola, bianca, in basso a sinistra
- Keyframe di Opacity: da 0 a 100 e poi 20
- Alt+click sullo stopwatch di Opacity, espressione loopOut()
- Ellisse con fill blu come dot; duplicare l'ellisse dentro lo stesso layer con stroke e fill disattivato
- Keyframe di scala e opacita sull'anello; cresce e poi la curva a picco a sinistra
- Opacita da 0 a 100%, copiare i keyframe e invertirli nel tempo (Time Reverse Keyframes) per la dissolvenza
- Alt+click sul cronometro della scala e opacita, espressione loopOut() per la ripetizione

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `anello` (shape, dentro `frame`)
- `dot` (shape, dentro `frame`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Un anello o bolla bianca cresce da zero mentre l'opacità cala (100 poi circa 20 o 0) e loopOut lo ripete, come onda d'urto o indicatore live.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `anello.scale`: t=`0` → `0`; t=`0.48` → `scalaFinale` (`easing`); t=`0.5` → `0` (`linear`); t=`0.98` → `scalaFinale` (`easing`); t=`1` → `scalaFinale`
- `anello.opacity`: t=`0` → `1`; t=`0.48` → `opacitaFinale` (`power2.out`); t=`0.5` → `1` (`linear`); t=`0.98` → `opacitaFinale` (`power2.out`); t=`1` → `opacitaFinale`
- `dot.scale`: t=`0` → `0.6`; t=`0.25` → `1` (`sine.inOut`); t=`0.5` → `0.6` (`sine.inOut`); t=`0.75` → `1` (`sine.inOut`); t=`1` → `0.6` (`sine.inOut`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LIVE" | Testo al centro (vuoto = nessuno) |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `diametro` | number | 300 | Diametro iniziale (px) |
| `spessore` | number | 150 | Spessore stroke (px) |
| `scalaFinale` | number | 8 | Scala finale (esce dallo schermo) |
| `opacitaFinale` | number | 0 | Opacità a fine ciclo (0-1) |
| `easing` | easing | "expo.out" | Easing della crescita |
| `coloreAnello` | color | "#ffffff" | Colore anello |
| `coloreDot` | color | "#2b6bff" | Colore del punto centrale |
| `dotDiametro` | number | 90 | Diametro punto (px, 0 = nascosto) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 90 | Dimensione (px) |
| `color` | color | "#ffffff" | Colore testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Valori dichiarati dal tutorial: diametro 300, stroke 150, opacità 0→100→(20|0). Scala finale 8 e fine ciclo a opacità 0 sono stimati.
- loopOut() di After Effects approssimato con 2 cicli fissi (il secondo riparte da scala 0 a metà durata): non è un loop infinito. Per più cicli allungare la durata e duplicare i keyframe.
- L'«ellisse blu come dot» è un punto centrale che pulsa a ciclo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `ring-pulse-loop`, `ring-pulse-loop--dissolvenza-20`, `ring-pulse-loop--piccolo-blu`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/ring-pulse-loop/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/ring-pulse-loop/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/ring-pulse-loop/previews/default/confronto.json)
- [confronto dissolvenza-20](../library/techniques/ring-pulse-loop/previews/dissolvenza-20/confronto.json)
- [confronto piccolo-blu](../library/techniques/ring-pulse-loop/previews/piccolo-blu/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9992 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/ring-pulse-loop/previews/default/foglio.jpg) · [dissolvenza-20](../library/techniques/ring-pulse-loop/previews/dissolvenza-20/foglio.jpg) · [piccolo-blu](../library/techniques/ring-pulse-loop/previews/piccolo-blu/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
