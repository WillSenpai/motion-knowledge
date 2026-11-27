---
id: motion-044
slug: shake-preset-libreria
name: Shake da preset o plugin
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 7 video (voce di catalogo «shake-preset-libreria»)"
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
keywords: ["shake","preset","plugin","libreria"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Shake da preset o plugin

## Ricerca · shake preset plugin libreria

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-044`, categoria effetto. Shake da pacchetto (Motion Boost, H4K, Universe handheld, vertical shake) su un adjustment layer: ampiezza X maggiore di Y e intensità che cala verso la fine; duplicare lo shake ne raddoppia l'impatto (secondo livello di rumore sovrapposto con seme diverso). Riprodotto con wiggle deterministico sulla posizione di due gruppi annidati.

## 2. Obiettivo visivo
Un adjustment layer con uno shake da pacchetto (Motion Boost, H4K, Universe handheld, vertical shake) applicato alla scena o al taglio, con ampiezza X maggiore di Y; duplicare lo shake ne raddoppia l'impatto. Riproducibile con noise/wiggle sulla posizione.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena scalata e già in tremolio con ampiezza piena.
- Fine: Stesso tremolio con ampiezza ridotta (50% per default).

## 5. Riferimenti e provenienza
- Use these Effects to create Banger Animations (bart-vfx) — https://www.youtube.com/watch?v=BcqgBZDSzKQ&t=771s (12:51–13:13)
- Steal that Interactive UI Animation! (bart-vfx) — https://www.youtube.com/watch?v=PInsfrmov2s&t=1234s (20:34–21:20)
- Make Them Watch (3 Editing Tips) (bart-vfx) — https://www.youtube.com/watch?v=UCd-IDwv5tg&t=254s (4:14–4:14)
- Draw Attention with that Text Animation (bart-vfx) — https://www.youtube.com/watch?v=ZnvVvjPYshs&t=130s (2:10–2:10)
- Stand Out in 2025 as a Video Editor With This Technique! (bart-vfx) — https://www.youtube.com/watch?v=_Og2AEXD0-8&t=183s (3:03–3:03)
- How to actually edit Viral 3D Reels (bart-vfx) — https://www.youtube.com/watch?v=aBG8Or7xBng&t=510s (8:30–9:30)

In After Effects (dalla fonte):
- Creare un livello di regolazione sotto il Displacer e chiamarlo shake
- Applicare uno shake dalla libreria H4K (subtle breeze)
- Posizionare lo shake esattamente al momento della transizione
- Creare un adjustment layer e applicare uno shake dal pacchetto (il video cita 'sallow breeze').
- Nella camera, Transform, Alt+clic sullo stopwatch di Point of Interest e scrivere wiggle(1,12).
- Dal pack di preset: Shake, Full HD, Vertical shake
- Copia il layer e incollalo sopra la clip con zoom
- Dal proprio preset: Vertical, copia e incolla sulla clip
- Copia lo shake dal proprio preset e incollalo sul layer
- Creare un livello di regolazione chiamato shake

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `shake1` (group, dentro `frame`)
- `shake2` (group, dentro `shake1`)
- `scena` (group, dentro `shake2`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `barra` (shape, dentro `scena`)

## 7. Principio di animazione
Un adjustment layer con uno shake da pacchetto (Motion Boost, H4K, Universe handheld, vertical shake) applicato alla scena o al taglio, con ampiezza X maggiore di Y; duplicare lo shake ne raddoppia l'impatto. Riproducibile con noise/wiggle sulla posizione.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `shake1.scale`: t=`0` → `scala`; t=`1` → `scala`
- `shake1.wiggle`: t=`0` → [`ampiezzaX`, `ampiezzaY`, `frequenza`, `rotazione`]; t=`1` → [`ampiezzaXFinale`, `ampiezzaYFinale`, `frequenza`, `rotazione`] (`easing`)
- `shake2.wiggle`: t=`0` → [`ampiezzaX`, `ampiezzaY`, `frequenza`, `rotazione`]; t=`1` → [`ampiezzaXFinale`, `ampiezzaYFinale`, `frequenza`, `rotazione`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: linear, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SHAKE" | Testo |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `frequenza` | number | 1.3 | Oscillazioni al secondo (1,3 nel tutorial) |
| `ampiezzaX` | number | 50 | Ampiezza X iniziale (px) |
| `ampiezzaY` | number | 10 | Ampiezza Y iniziale (px) |
| `ampiezzaXFinale` | number | 25 | Ampiezza X finale (px; 50% dell'iniziale) |
| `ampiezzaYFinale` | number | 5 | Ampiezza Y finale (px) |
| `rotazione` | number | 0 | Ampiezza della rotazione (°) |
| `duplica` | boolean | false | Shake duplicato (impatto doppio) |
| `scala` | number | 112 | Scala della scena (%, per non scoprire i bordi) |
| `easing` | easing | "power2.inOut" | Easing del calo di intensità |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `colorScena` | color | "#1f2a3a" | Colore della scena |
| `colorAccento` | color | "#ff8a3d" | Colore della barra |
| `background` | color | "#000000" | Sfondo dietro la scena |

## 13. Limitazioni tecniche
- Il preset reale (H4K, Motion Boost, Universe) non è disponibile: è un wiggle deterministico con rumore a seme, identico nei due motori. Si equivale a wiggle(1,12) di Point of Interest quando ampiezza X = Y = 12 e frequenza 1.
- Valori: ampiezza X 50 e Y 10, frequenza 1,3 vengono dal tutorial; l'ampiezza finale al 50% e la durata di 45 fotogrammi sono stime. Rotazione 0 è una stima.
- Vincolo di copertura: (scala - 100) / 100 x 540 deve superare l'ampiezza X, altrimenti si scopre lo sfondo. Con duplica attivo l'ampiezza si somma: portare scala a 125.
- La scala sta sul gruppo esterno, il secondo shake sul gruppo interno: il rumore dei due ha semi diversi, quindi non si annullano.
- Il motion blur degli shake dei pacchetti non è modellato.
- sfondoScena ha zIndex -1: un elemento position:absolute viene disegnato sopra i fratelli non posizionati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `shake-preset-libreria`, `shake-preset-libreria--camera-poi`, `shake-preset-libreria--duplicato`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/shake-preset-libreria/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/shake-preset-libreria/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto camera-poi](../library/techniques/shake-preset-libreria/previews/camera-poi/confronto.json)
- [confronto default](../library/techniques/shake-preset-libreria/previews/default/confronto.json)
- [confronto duplicato](../library/techniques/shake-preset-libreria/previews/duplicato/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9962 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [camera-poi](../library/techniques/shake-preset-libreria/previews/camera-poi/foglio.jpg) · [default](../library/techniques/shake-preset-libreria/previews/default/foglio.jpg) · [duplicato](../library/techniques/shake-preset-libreria/previews/duplicato/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
