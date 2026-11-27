---
id: motion-157
slug: grid-background
name: Sfondo a griglia
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «grid-background»)"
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
keywords: ["sfondo","griglia","grid","background"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Sfondo a griglia

## Ricerca · sfondo griglia grid background

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-157`, categoria forma. Griglia sottile (effetto Grid, Border 2) su un duplicato del solido di sfondo, a opacità 50% e con colore quasi uguale al fondo: struttura lo sfondo senza distrarre dal soggetto. Compare in dissolvenza dietro il testo.

## 2. Obiettivo visivo
Una griglia sottile (Effetto Grid, Border 2) semitrasparente o di colore quasi uguale allo sfondo struttura il fondo senza distrarre.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo il fondo e il testo: la griglia è invisibile.
- Fine: Griglia sottile e discreta dietro il testo, opacità finale dai parametri.

## 5. Riferimenti e provenienza
- Crispy Editing Style You Need. (bart-vfx) — https://www.youtube.com/watch?v=GlARDZv3ZAI&t=22s (0:22–0:44)
- 5 Design Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=Sw9Mm78dKlo&t=160s (2:40–2:40)

In After Effects (dalla fonte):
- Duplicare il solid di sfondo e aggiungere Effetti > Generate > Grid
- Angolo della griglia spostato a sinistra, Border a 2
- Opacita del livello a 50%
- creare alcune linee sottili
- colore quasi uguale allo sfondo
- griglia regolabile con espressioni (link nella descrizione del video, non mostrata)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `griglia` (shape, dentro `frame`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Una griglia sottile (Effetto Grid, Border 2) semitrasparente o di colore quasi uguale allo sfondo struttura il fondo senza distrarre.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `griglia.opacity`: t=`0` → `0`; t=`1` → `opacita` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "GRID" | Testo dimostrativo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `passo` | number | 60 | Passo della griglia (px) |
| `border` | number | 2 | Spessore delle linee (px; Border) |
| `opacita` | number | 0.5 | Opacità del livello (0-1; 50% nel tutorial) |
| `coloreGriglia` | color | "#2e3345" | Colore delle linee (quasi uguale allo sfondo) |
| `easing` | easing | "power2.inOut" | Easing della comparsa |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 240 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#1a1d29" | Sfondo |

## 13. Limitazioni tecniche
- Valori dal tutorial: Border 2, opacità 50%. Il passo (60 px), i colori e la durata della comparsa sono stimati.
- L'angolo della griglia spostato a sinistra e la griglia regolabile con espressioni (link non mostrato) non sono modellati: la griglia parte dall'angolo in basso a sinistra.
- Il colore delle linee è volutamente vicino allo sfondo: per vederla di più dare un colore più chiaro.
- Esiste già griglia-sfondo (griglia con maschera ellittica e Rough Edges): questa è la versione piatta, a tutto quadro.
- Il livello griglia ha zIndex -1: sta dietro il testo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `grid-background`, `grid-background--griglia-evidente`, `grid-background--griglia-fitta-chiara`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/grid-background/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/grid-background/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/grid-background/previews/default/confronto.json)
- [confronto griglia-evidente](../library/techniques/grid-background/previews/griglia-evidente/confronto.json)
- [confronto griglia-fitta-chiara](../library/techniques/grid-background/previews/griglia-fitta-chiara/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9976 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/grid-background/previews/default/foglio.jpg) · [griglia-evidente](../library/techniques/grid-background/previews/griglia-evidente/foglio.jpg) · [griglia-fitta-chiara](../library/techniques/grid-background/previews/griglia-fitta-chiara/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
