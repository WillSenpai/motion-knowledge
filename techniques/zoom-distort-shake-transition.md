---
id: motion-127
slug: zoom-distort-shake-transition
name: Zoom, distorsione e shake di transizione
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «zoom-distort-shake-transition»)"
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
keywords: ["zoom","distorsione","shake","transizione","distort","transition"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Zoom, distorsione e shake di transizione

## Ricerca · zoom distorsione shake transizione distort transition

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-127`, categoria transizione. Per pochi fotogrammi la scena viene scalata (~115%) con distorsione turbolenta e wiggle sulla posizione: scatto secco di cambio scena. Prima e dopo lo scatto la scena è a riposo; a metà impatto il contenuto passa dalla scena A alla B.

## 2. Obiettivo visivo
Per 1-3 frame un adjustment layer scala la scena (circa 115%) con wave warp o glitch, eventualmente limitato da una maschera a striscia e con wiggle sulla posizione per l'impatto: scatto di cambio scena molto secco.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena A a riposo, scala 100%.
- Fine: Scena B a riposo, scala 100%.

## 5. Riferimenti e provenienza
- Make your Edits look Premium (Editing Starbucks AD)  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=N4PYgoJudbk&t=663s (11:03–11:26)
- This Editing Niche is Underrated | After Effects (bart-vfx) — https://www.youtube.com/watch?v=Oc9OO2oStQQ&t=1602s (26:42–29:30)
- How to Create Expensive Looking Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=hHrHLDZt5aE&t=86s (1:26–1:52)

In After Effects (dalla fonte):
- Creare un adjustment layer.
- Applicare il plugin BCC con l'effetto glitch (il video cita 'cross glitch obsolete') e regolarne i parametri fino al punto giusto.
- Adjustment layer 'zoom' con Transform: scala aumentata
- Rettangolo mascherato su una parte del layer, trim a circa 3 frame (o 2)
- Adjustment layer 'shake' di pochi frame: Transform scala aumentata; Position con espressione wiggle(15,10)
- Posizione del soggetto 2 con wiggle(1,10) per un leggero movimento
- Nuovo adjustment layer, trim a 1 frame, Ctrl+D e spostato di 1 frame
- Effects > Transform: scala 115
- Wave Warp (detto 'wave orb'): direzione 0 gradi

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `scena` (group, dentro `frame`)
- `gruppoA` (group, dentro `scena`)
- `fondoA` (shape, dentro `gruppoA`)
- `testoA` (text, dentro `gruppoA`)
- `gruppoB` (group, dentro `scena`)
- `fondoB` (shape, dentro `gruppoB`)
- `testoB` (text, dentro `gruppoB`)

## 7. Principio di animazione
Per 1-3 frame un adjustment layer scala la scena (circa 115%) con wave warp o glitch, eventualmente limitato da una maschera a striscia e con wiggle sulla posizione per l'impatto: scatto di cambio scena molto secco.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `scena.scale`: t=`0` → `1`; t=`0.4` → `1`; t=`0.45` → `scala` (`easing`); t=`0.55` → `scala`; t=`0.6` → `1` (`power2.out`); t=`1` → `1`
- `scena.wiggle`: t=`0` → [`0`, `0`, `frequenza`, `0`]; t=`0.4` → [`0`, `0`, `frequenza`, `0`]; t=`0.45` → [`ampiezza`, `ampiezza`, `frequenza`, `0`]; t=`0.55` → [`ampiezza`, `ampiezza`, `frequenza`, `0`]; t=`0.6` → [`0`, `0`, `frequenza`, `0`]; t=`1` → [`0`, `0`, `frequenza`, `0`]
- `fx.displaceScale`: t=`0` → `0`; t=`0.4` → `0`; t=`0.45` → `distorsione`; t=`0.55` → `distorsione`; t=`0.6` → `0`; t=`1` → `0`
- `fx.baseFrequency`: t=`0` → `0.01`; t=`1` → `0.01`
- `gruppoA.opacity`: t=`0` → `1`; t=`0.5` → `1`; t=`0.51` → `0` (`linear`); t=`1` → `0`
- `gruppoB.opacity`: t=`0` → `0`; t=`0.5` → `0`; t=`0.51` → `1` (`linear`); t=`1` → `1`

## 10. Curve di easing
- `easing`: power3.in (alternative: power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `testoA` | string | "PRIMA" | Testo scena A |
| `testoB` | string | "DOPO" | Testo scena B |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `scala` | number | 115 | Scala durante lo scatto (%) |
| `ampiezza` | number | 15 | Ampiezza wiggle (px) |
| `frequenza` | number | 10 | Frequenza wiggle (Hz) |
| `distorsione` | number | 40 | Intensità distorsione |
| `easing` | easing | "power3.in" | Easing di entrata nello scatto |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `colorA` | color | "#f4efe6" | Colore testo A |
| `colorB` | color | "#ff8a3d" | Colore testo B |
| `sfondoA` | color | "#1f2a3a" | Sfondo scena A |
| `sfondoB` | color | "#3a1f2a" | Sfondo scena B |

## 13. Limitazioni tecniche
- Valori dichiarati: scala 115%, durata scatto 1-3 fotogrammi, wiggle(15,10) sulla posizione, Wave Warp direzione 0°.
- Il momento dell'impatto (t=0,45-0,55) è fisso nei keyframe: con durata maggiore lo scatto si allunga proporzionalmente (a 30 fotogrammi dura circa 3).
- Il wiggle(15,10) di AE è reso come ampiezza 15 px e frequenza 10 Hz (stima della coppia).
- Il plugin BCC cross glitch e la maschera a striscia non sono modellati: la distorsione è un displacement turbolento (SVG feTurbulence).
- Il glow citato nelle capacità non è modellato.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `zoom-distort-shake-transition`, `zoom-distort-shake-transition--scatto-lungo`, `zoom-distort-shake-transition--solo-zoom`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/zoom-distort-shake-transition/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/zoom-distort-shake-transition/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/zoom-distort-shake-transition/previews/default/confronto.json)
- [confronto scatto-lungo](../library/techniques/zoom-distort-shake-transition/previews/scatto-lungo/confronto.json)
- [confronto solo-zoom](../library/techniques/zoom-distort-shake-transition/previews/solo-zoom/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9977 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/zoom-distort-shake-transition/previews/default/foglio.jpg) · [scatto-lungo](../library/techniques/zoom-distort-shake-transition/previews/scatto-lungo/foglio.jpg) · [solo-zoom](../library/techniques/zoom-distort-shake-transition/previews/solo-zoom/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
