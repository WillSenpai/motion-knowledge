---
id: motion-076
slug: text-gradient-fill
name: Gradiente sul testo
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «text-gradient-fill»)"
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
keywords: ["gradiente","sul","testo","text","gradient","fill"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Gradiente sul testo

## Ricerca · gradiente sul testo text gradient fill

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-076`, categoria testo. Un gradiente verticale (bianco → blu) colora il testo come Gradient Overlay o Gradient Ramp di After Effects. Il «blend with original» è modellato con la copia a gradiente che sale di opacità da 0 a 1 sopra il testo piatto.

## 2. Obiettivo visivo
Un gradiente (Gradient Overlay a -90 gradi, opacità 30%, o Gradient Ramp e 4-Color Gradient) colora il testo con effetto metallico o morbido; il blend with original può animarsi verso il 100%.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo piatto, gradiente non visibile (blend 0).
- Fine: Testo con gradiente verticale alla piena intensità.

## 5. Riferimenti e provenienza
- How to make Viral SAAS Editing Style (bart-vfx) — https://www.youtube.com/watch?v=-vOouetMTno&t=654s (10:54–12:01)
- This animation opens Iman Gadzhi�s most popular video (bart-vfx) — https://www.youtube.com/watch?v=ERzbAhSttC4&t=532s (8:52–9:13)
- Use These 3 Text Effects to Grab Attention! (bart-vfx) — https://www.youtube.com/watch?v=SjHOJHyC4QM&t=58s (0:58–1:22)
- Use These 3 Text Effects for Your Videos (bart-vfx) — https://www.youtube.com/watch?v=ZUD77on2az0&t=0s (0:00–0:59)
- Minimalistic Animation: Less, but Better (bart-vfx) — https://www.youtube.com/watch?v=ebimcRpbSQg&t=89s (1:29–1:53)

In After Effects (dalla fonte):
- Applicare l'effetto Gradient Ramp al testo del numero
- Impostare il colore iniziale e quello finale del ramp, poi spostare i punti: il colore finale all'inizio del testo e quello iniziale alla fine
- Keyframe su Blend with Original, da 0% a 100% sul secondo keyframe
- Applicare il preset Flow "mid graph" a tutti i keyframe
- Layer Styles, Gradient Overlay sul testo
- Opacità 30
- Angolo -90
- Ctrl+T, scrivere 'gradient', sostituire Fill
- clic destro > Layer Styles > Gradient Overlay
- Opacity 30%, Angle -90 gradi

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `blocco` (group, dentro `frame`)
- `base` (text, dentro `blocco`)
- `gradiente` (text, dentro `blocco`)

## 7. Principio di animazione
Un gradiente (Gradient Overlay a -90 gradi, opacità 30%, o Gradient Ramp e 4-Color Gradient) colora il testo con effetto metallico o morbido; il blend with original può animarsi verso il 100%.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `gradiente.opacity`: t=`0` → `0`; t=`1` → `opacitaFinale` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "editing" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `colore1` | color | "#ffffff" | Colore in basso del gradiente |
| `colore2` | color | "#2f6bff" | Colore in alto del gradiente |
| `opacitaFinale` | number | 1 | Intensità finale del gradiente (blend with original 0-1) |
| `color` | color | "#f4efe6" | Colore del testo piatto |
| `easing` | easing | "power2.inOut" | Easing del blend |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 260 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il gradiente è ritagliato sul testo (background-clip: text). Angolo −90° di AE = dal basso verso l'alto (0deg in CSS).
- Valori del lotto: opacità 30% del Gradient Overlay e opacità gradiente 66 sono stime: qui l'intensità è il parametro opacitaFinale (default 1 = blend with original 100).
- Il 4-Color Gradient e il preset Flow «mid graph» non sono modellati: due colori e un easing.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `text-gradient-fill`, `text-gradient-fill--caldo`, `text-gradient-fill--metallico-debole`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/text-gradient-fill/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/text-gradient-fill/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto caldo](../library/techniques/text-gradient-fill/previews/caldo/confronto.json)
- [confronto default](../library/techniques/text-gradient-fill/previews/default/confronto.json)
- [confronto metallico-debole](../library/techniques/text-gradient-fill/previews/metallico-debole/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9979 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [caldo](../library/techniques/text-gradient-fill/previews/caldo/foglio.jpg) · [default](../library/techniques/text-gradient-fill/previews/default/foglio.jpg) · [metallico-debole](../library/techniques/text-gradient-fill/previews/metallico-debole/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
