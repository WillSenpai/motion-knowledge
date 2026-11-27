---
id: motion-064
slug: overlay-jitter-pellicola
name: Overlay jitter e rumore animato
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «overlay-jitter-pellicola»)"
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
keywords: ["overlay","jitter","rumore","animato","pellicola"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Overlay jitter e rumore animato

## Ricerca · overlay jitter rumore animato pellicola

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-064`, categoria effetto. Una texture di graffi e un rumore animato (jitter) sovrapposti alla scena in modalità Screen aggiungono polvere e segni di pellicola. Il rumore cambia seme a scatti (time*6 = 6 variazioni al secondo); la texture dei graffi può essere sostituita da un'immagine reale.

## 2. Obiettivo visivo
Una texture animata di graffi o macchie (jitter, Turbulent Noise scalato in verticale) in Screen aggiunge polvere e segni di pellicola; si ruota per il formato e si può rivelare dietro track matte.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena pulita, texture e rumore a opacità 0.
- Fine: Scena con graffi in Screen (50%) e rumore jitter (20%); il rumore cambia a ogni seme.

## 5. Riferimenti e provenienza
- Making Animation in 10 minutes (Editing Challenge) (bart-vfx) — https://www.youtube.com/watch?v=BMkp7LLVqvY&t=260s (4:20–4:42)
- This animation opens Iman Gadzhi�s most popular video (bart-vfx) — https://www.youtube.com/watch?v=ERzbAhSttC4&t=322s (5:22–6:06)
- How to actually edit in Documentary Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=PbBBClzQDUE&t=781s (13:01–13:42)
- Steal My Editing Workflow (bart-vfx) — https://www.youtube.com/watch?v=ghKIjJfIGyo&t=667s (11:07–11:28)
- How to Create Custom Overlays in After Effects (bart-vfx) — https://www.youtube.com/watch?v=eGm6hGCRC80&t=0s (0:00–0:59)

In After Effects (dalla fonte):
- Livello jitter convertito in 3D, messo sopra e spostato in Z
- Rotazione Z di 90 gradi e offset leggero
- Overlay da un pacchetto di texture, ruotato per il formato verticale, opacità 20%
- Duplica BG e chiamalo BG cover
- Nei modi del layer, track matte impostata su BG cover
- Aggiungere l'asset animato Jitter dal pacchetto e ruotarlo se serve.
- Impostare la modalità di fusione su Screen.
- Abbassare l'Opacity a 50%.
- Posizionarlo sotto il livello blinds per ricevere il colore.
- Texture jitter dal Pre-Edit Pack sopra la scena

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fxJitter` (filter, dentro `frame`)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `graffi` (image, dentro `scena`)
- `jitter` (shape, dentro `scena`)

## 7. Principio di animazione
Una texture animata di graffi o macchie (jitter, Turbulent Noise scalato in verticale) in Screen aggiunge polvere e segni di pellicola; si ruota per il formato e si può rivelare dietro track matte.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29); movimento a scatti con `posterizeFps`.

## 9. Keyframe e trasformazioni
- `graffi.opacity`: t=`0` → `0`; t=`1` → `opacitaTexture` (`easing`)
- `jitter.opacity`: t=`0` → `0`; t=`1` → `opacitaRumore` (`easing`)
- `fxJitter.baseFrequency`: t=`0` → `grana`; t=`1` → `grana`
- `fxJitter.seed`: t=`0` → `0`; t=`1` → `variazioni`

## 10. Curve di easing
- `easing`: power2.out (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FILM" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `immagine` | string | "" | Texture graffi/macchie: file o URL (vuoto = graffi procedurali) |
| `opacitaTexture` | number | 0.5 | Opacità della texture (0-1; Bart 20% o 50%) |
| `opacitaRumore` | number | 0.2 | Opacità del rumore jitter (0-1; stimata) |
| `grana` | number | 0.35 | Frequenza del rumore (più alta = più fine) |
| `variazioni` | integer | 6 | Cambi di seme nella durata (time*6: 6 al secondo) |
| `posterizeFps` | integer | 0 | Movimento a scatti (fps, 0 = continuo) |
| `easing` | easing | "power2.out" | Easing della dissolvenza |
| `coloreScena1` | color | "#3a2a52" | Scena: colore in alto |
| `coloreScena2` | color | "#14101f" | Scena: colore in basso |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 250 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#000000" | Sfondo |

## 13. Limitazioni tecniche
- Nessuna texture reale è inclusa (viene dal pacchetto di Bart): senza immagine i graffi sono procedurali (linee verticali sottili e macchie in CSS). Per usarne una vera passare il file in «immagine»; se è orizzontale ruotarla prima (Rotazione Z 90 nel tutorial: le linee del fallback sono già verticali per il 9:16).
- Il jitter è rumore fractalNoise uniforme con seed a scatti. Il Turbulent Noise di After Effects scalato in verticale (Scale Height 300, fractal type turbulent sharp) non è riprodotto: il filtro ha la stessa frequenza nei due assi.
- Con posterizeFps > 0 l'ultimo fotogramma non coincide con quello finale (il movimento resta sull'ultimo scatto): i check finali valgono a posterizeFps 0. Il seed va da 0 a «variazioni» nella durata (time*6 = 6 cambi al secondo, perciò 6 su 30 fotogrammi); con durate più lunghe aumentare in proporzione. In HyperFrames usa il campionatore.
- Valori di Bart: modalità Screen; opacità 20% o 50% per la texture; l'opacità del rumore (20%) è stimata. Track matte su BG cover, 3D con spostamento in Z e solido «overlay» non sono modellati.
- Un elemento position:absolute viene disegnato sopra i fratelli non posizionati: sfondoScena ha zIndex -1 e le texture stanno sopra il testo di proposito.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `overlay-jitter-pellicola`, `overlay-jitter-pellicola--a-scatti-12fps`, `overlay-jitter-pellicola--discreto-20`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/overlay-jitter-pellicola/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/overlay-jitter-pellicola/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto a-scatti-12fps](../library/techniques/overlay-jitter-pellicola/previews/a-scatti-12fps/confronto.json)
- [confronto default](../library/techniques/overlay-jitter-pellicola/previews/default/confronto.json)
- [confronto discreto-20](../library/techniques/overlay-jitter-pellicola/previews/discreto-20/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9905 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori; SSIM sotto soglia per antialiasing e grana) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [a-scatti-12fps](../library/techniques/overlay-jitter-pellicola/previews/a-scatti-12fps/foglio.jpg) · [default](../library/techniques/overlay-jitter-pellicola/previews/default/foglio.jpg) · [discreto-20](../library/techniques/overlay-jitter-pellicola/previews/discreto-20/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
