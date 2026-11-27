---
id: motion-011
slug: rounded-rect-expand
name: Rounded Rect Expand
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 15 video (voce di catalogo «rounded-rect-size-expand»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["allarga","allargare","angoli","arrotondato","che","con","cornice","cresce","espande","espansione","expand","pannello","rect","rettangolo","riquadro","rounded","scatola","size"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Rounded Rect Expand

## Ricerca · allarga allargare angoli arrotondato che con cornice cresce espande espansione expand pannello rect rettangolo riquadro rounded scatola size

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-011`, categoria forma. Un rettangolo arrotondato cresce da 0 alle dimensioni finali: prima la larghezza, poi l'altezza, con curva a picco; gli angoli restano arrotondati. È la base del pannello UI in stile Apple che si apre (Size con Constrain Proportions disattivato in After Effects).

## 2. Obiettivo visivo
Un rettangolo arrotondato cambia Size con Constrain Proportions disattivato (prima X, poi Y) e Position, con curva a picco a sinistra o centro; il testo o il logo si sposta in sincronia e il contenuto sembra deformarsi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Pannello di dimensione 0.
- Fine: Pannello larghezza × altezza con angoli arrotondati.

## 5. Riferimenti e provenienza
- Steal that one Animation and Save Hours of Editing | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=-YOQbrIcdKU&t=21s (0:21–1:28)
- Master Viral Apple Motion Graphics in 20 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=2qYGJ_xTGiQ&t=319s (5:19–7:40)
- How to Animate IPhone Calendar (bart-vfx) — https://www.youtube.com/watch?v=BVfJAGPIvG0&t=110s (1:50–2:54)
- Top 1% of Video Editors Use This Method | After Effects (bart-vfx) — https://www.youtube.com/watch?v=DWvQGvRl1lI&t=63s (1:03–1:53)
- Your animations don't feel smooth? Watch This. (bart-vfx) — https://www.youtube.com/watch?v=DZ8wARtYT1A&t=384s (6:24–7:26)
- Make your Edits look Premium (Editing Starbucks AD)  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=N4PYgoJudbk&t=351s (5:51–6:33)

In After Effects (dalla fonte):
- Rounded rectangle tool, poi arrotondare gli angoli e rinominare il livello bar
- A inizio movimento: keyframe di size e di position (tasto P)
- Size a 0 e position spostata a sinistra
- Selezionare tutti i keyframe e premere F9, poi nel graph editor creare un picco al centro (flow)
- Accelerare il movimento accorciando la distanza tra i keyframe
- Cuore: keyframe di scale e position, P poi Shift+S
- Frame: Size con Constraint Proportions disattivato
- Keyframe di position del frame, con espressione copiata
- Size X a 1330; scala del cuore a 16
- F9 e mid-graph: picco schiacciato verso il centro; curva X (rossa) alzata nel Graph Editor

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `pannello` (shape, dentro `frame`)

## 7. Principio di animazione
Un rettangolo arrotondato cambia Size con Constrain Proportions disattivato (prima X, poi Y) e Position, con curva a picco a sinistra o centro; il testo o il logo si sposta in sincronia e il contenuto sembra deformarsi.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `pannello.width`: t=`0` → `0`; t=`0.65` → `larghezza` (`easing`)
- `pannello.height`: t=`0` → `0`; t=`0.3` → `raggio`; t=`1` → `altezza` (`easing`)

## 10. Curve di easing
- `easing`: power4.out (alternative: expo.out, power3.inOut, spring(0.8)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `larghezza` | number | 760 | Larghezza finale (px) |
| `altezza` | number | 420 | Altezza finale (px) |
| `raggio` | number | 46 | Raggio degli angoli (px) |
| `easing` | easing | "power4.out" | Easing |
| `color` | color | "#f4efe6" | Colore |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Larghezza e altezza animate in px (non in scala): gli angoli non si deformano, a differenza di una scala non uniforme.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `rounded-rect-expand`, `rounded-rect-expand--pillola`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/rounded-rect-expand/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/rounded-rect-expand/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/rounded-rect-expand/previews/default/confronto.json)
- [confronto pillola](../library/techniques/rounded-rect-expand/previews/pillola/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 1 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi per motore | SSIM minimo 0.9987 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (foglio pillola: prima larghezza poi altezza, angoli non deformati, identici nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/rounded-rect-expand/previews/default/foglio.jpg) · [pillola](../library/techniques/rounded-rect-expand/previews/pillola/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
