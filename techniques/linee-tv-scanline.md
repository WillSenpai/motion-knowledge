---
id: motion-043
slug: linee-tv-scanline
name: Linee TV e scanline
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 7 video (voce di catalogo «linee-tv-scanline»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["linee","scanline","tv"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Linee TV e scanline

## Ricerca · linee scanline tv

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-043`, categoria effetto. Righe orizzontali sottili (o griglia di puntini CRT) sopra la scena: in After Effects un solido con Grid o Venetian Blinds in Overlay o Soft Light al 35-50%. Qui un livello con repeating-linear-gradient in mix-blend-mode, che compare in dissolvenza.

## 2. Obiettivo visivo
Solid con Grid compresso in verticale o Venetian Blinds (completion 10-50%, width 3) in Overlay o Soft Light al 50% crea righe orizzontali sottili o puntini CRT sopra la scena.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena senza righe.
- Fine: Scena con righe sottili in fusione, opacità dal parametro.

## 5. Riferimenti e provenienza
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=579g9MPOkBs&t=1016s (16:56–17:38)
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=9LRSmiTwqwY&t=497s (8:17–9:20)
- I Will Recreate the First Reel That Pops Up on my Instagram Feed (bart-vfx) — https://www.youtube.com/watch?v=PIVW7eS1kZ8&t=260s (4:20–5:04)
- How to actually edit in Documentary Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=PbBBClzQDUE&t=695s (11:35–11:58)
- My Effects for 3D Editing (bart-vfx) — https://www.youtube.com/watch?v=Raq-YU0e-Go&t=48s (0:48–1:57)
- How to actually edit Viral 3D Reels (bart-vfx) — https://www.youtube.com/watch?v=aBG8Or7xBng&t=811s (13:31–13:52)

In After Effects (dalla fonte):
- Solido bianco chiamato 'Venetian Blinds'
- Effetto Venetian Blinds: Transition Completion 88%, Direction 90 gradi, Width 7, Feather 1.4
- Modalità del layer: Soft Light
- Creare un livello di regolazione chiamato grid e applicare Grid
- Impostare la modalita' di fusione su Overlay
- Cambiare Size From da Corner Point a Width Slider
- Impostare Width a 6 e Border a 6.2
- Impostare Feather Width e Height a 1 e invertire la griglia
- Impostare il colore su nero e Opacity a 50%
- New solid chiamato TV lines, effetto Generate > Grid

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `linee` (shape, dentro `scena`)

## 7. Principio di animazione
Solid con Grid compresso in verticale o Venetian Blinds (completion 10-50%, width 3) in Overlay o Soft Light al 50% crea righe orizzontali sottili o puntini CRT sopra la scena.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `linee.opacity`: t=`0` → `0`; t=`1` → `opacita` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "CRT" | Testo della scena |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `tipo` | enum | "linee" | Righe orizzontali o griglia di puntini |
| `passo` | number | 6 | Passo delle righe (px; Width 6 nel tutorial) |
| `spessore` | number | 3 | Spessore della riga (px) |
| `coloreLinee` | color | "#000000" | Colore delle righe |
| `modalita` | enum | "overlay" | Metodo di fusione |
| `opacita` | number | 0.5 | Opacità finale (0-1) |
| `easing` | easing | "power2.inOut" | Easing della dissolvenza |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 300 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `colorSfondo1` | color | "#8d9bb2" | Scena: colore alto |
| `colorSfondo2` | color | "#3a465f" | Scena: colore basso |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Valori di Bart per le righe: Width 6, Border 6,2, Feather 1, opacità 35-50% (Grid), oppure Venetian Blinds width 3-7, completion 10-88%, Soft Light 50%. Qui passo 6 px e spessore 3 px sono stime su 1080x1920 (il tutorial lavora su HD: i px non sono proporzionali).
- Il tipo «griglia» incrocia righe orizzontali e verticali dello stesso spessore: approssima i puntini CRT, che nel tutorial hanno bordo e feather diversi.
- Colore nero in Overlay/Multiply scurisce: la scena ha un fondo medio per far vedere l'effetto. Con righe bianche usare Soft Light.
- Il rumore (80%) del tutorial e la sfocatura delle righe (Feather) non sono modellati.
- sfondoScena ha zIndex -1: un elemento position:absolute viene disegnato sopra i fratelli non posizionati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `linee-tv-scanline`, `linee-tv-scanline--griglia-soft-light`, `linee-tv-scanline--righe-fitte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/linee-tv-scanline/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/linee-tv-scanline/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/linee-tv-scanline/previews/default/confronto.json)
- [confronto griglia-soft-light](../library/techniques/linee-tv-scanline/previews/griglia-soft-light/confronto.json)
- [confronto righe-fitte](../library/techniques/linee-tv-scanline/previews/righe-fitte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9935 · 7 fotogrammi diversi |
| Estetica | fogli guardati | sì (Ritaglio a piena risoluzione guardato (23/11): righe visibili e identiche nei due motori; invisibili solo a scala ridotta) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/linee-tv-scanline/previews/default/foglio.jpg) · [griglia-soft-light](../library/techniques/linee-tv-scanline/previews/griglia-soft-light/foglio.jpg) · [righe-fitte](../library/techniques/linee-tv-scanline/previews/righe-fitte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
