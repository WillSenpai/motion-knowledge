---
id: motion-023
slug: texture-overlay-blend
name: Texture in blend mode
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 12 video (voce di catalogo «texture-overlay-blend»)"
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
keywords: ["texture","blend","mode","overlay"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Texture in blend mode

## Ricerca · texture blend mode overlay

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-023`, categoria effetto. Due texture (carta, grunge, polvere, halftone) sopra la scena in modalità di fusione (Screen, Overlay, Multiply, Add, Hard Light, Soft Light) con opacità bassa: aggiungono grana e aspetto da poster senza coprire il soggetto. Senza immagini fornite usa texture procedurali in CSS (grana per la prima, retino per la seconda).

## 2. Obiettivo visivo
Texture di carta, grunge, polvere o halftone sopra la scena in Screen, Overlay, Multiply, Add o Hard Light, con opacità 18-50% e Curves, aggiungono grana e aspetto da poster senza coprire il soggetto.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena senza texture (opacità 0).
- Fine: Scena con le due texture in blend mode alle opacità scelte.

## 5. Riferimenti e provenienza
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=3dCImrHBHD0&t=1595s (26:35–27:18)
- Master Realistic Edits in 10 Minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=3yMu6A5u4Kc&t=641s (10:41–11:02)
- This Transition Makes Your Edits 10x Better | After Effects (bart-vfx) — https://www.youtube.com/watch?v=5BUKcZuUNP4&t=808s (13:28–13:51)
- My Secret Editing Sauce | After Effects (bart-vfx) — https://www.youtube.com/watch?v=63GQXtRq3f4&t=85s (1:25–2:35)
- How to Actually Stylize Your Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=8w9MPl3e9lE&t=554s (9:14–10:17)
- This will improve your editing by 50% (bart-vfx) — https://www.youtube.com/watch?v=NK_GsVsSauk&t=305s (5:05–6:33)

In After Effects (dalla fonte):
- Texture scaricata da un sito di texture gratuite: opacità 40%, modalità Screen, poi Curves con ombre alzate
- Seconda texture sopra, modalità Multiply, opacità 18%
- Adjustment layer con Lumetri Color sopra tutto
- Texture gratuita trascinata sopra, modalità overlay
- Opacità ridotta a 50
- Drop shadow sul soggetto con distanza e softness aumentate
- Texture gratuita (sito Texture Labs) trascinata sulla timeline, modalità overlay
- Curves: ombre abbassate, alte luci alzate
- Opacità della texture al 50%
- Altre modalità o texture (graffi, retini) possono essere provate al posto del grunge

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `texture1` (image, dentro `scena`)
- `texture2` (image, dentro `scena`)

## 7. Principio di animazione
Texture di carta, grunge, polvere o halftone sopra la scena in Screen, Overlay, Multiply, Add o Hard Light, con opacità 18-50% e Curves, aggiungono grana e aspetto da poster senza coprire il soggetto.

## 8. Scomposizione temporale
Default: 20 fotogrammi a 30 fps (0-19).

## 9. Keyframe e trasformazioni
- `texture1.opacity`: t=`0` → `0`; t=`1` → `opacita` (`easing`)
- `texture2.opacity`: t=`0` → `0`; t=`1` → `opacita2` (`easing`)

## 10. Curve di easing
- `easing`: power2.out (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "POSTER" | Testo |
| `durationInFrames` | integer | 20 | Durata (fotogrammi) |
| `immagine` | string | "" | Texture 1: file o URL (vuoto = grana procedurale) |
| `modalita` | enum | "screen" | Modalità di fusione della texture 1 |
| `opacita` | number | 0.4 | Opacità della texture 1 (0-1) |
| `immagine2` | string | "" | Texture 2: file o URL (vuoto = retino procedurale) |
| `modalita2` | enum | "multiply" | Modalità di fusione della texture 2 |
| `opacita2` | number | 0.18 | Opacità della texture 2 (0 = nascosta) |
| `easing` | easing | "power2.out" | Easing della dissolvenza |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 230 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `coloreScena1` | color | "#3a2a52" | Colore della scena (alto) |
| `coloreScena2` | color | "#14101f" | Colore della scena (basso) |
| `background` | color | "#000000" | Sfondo del quadro |

## 13. Limitazioni tecniche
- Nessuna texture reale è inclusa (le texture dei tutorial vengono da siti esterni): senza immagine i livelli mostrano una grana e un retino procedurali in CSS. Per usarne una vera, passare il file in 'immagine' / 'immagine2'.
- Add di After Effects = mix-blend-mode plus-lighter.
- Valori del tutorial: texture 1 Screen al 40% e texture 2 Multiply al 18% (poi anche Overlay 50%, Add 70%, Soft Light 20%). Il ritocco con Curves e la drop shadow del soggetto non sono modellati; il livello Lumetri finale neppure.
- Le texture sono statiche: nessuna animazione di scorrimento o di opacità oltre alla dissolvenza iniziale (la variante 14% → 10% con Radial Blur non è modellata).
- Il retino della texture 2 è un gradiente radiale ripetuto (28 px) con fondo bianco: in Multiply scurisce solo i punti.
- sfondoScena ha zIndex -1: un elemento position:absolute viene disegnato sopra i fratelli non posizionati (il testo) a prescindere dall'ordine nel documento; le texture stanno sopra il testo di proposito.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `texture-overlay-blend`, `texture-overlay-blend--add-solo`, `texture-overlay-blend--overlay-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/texture-overlay-blend/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/texture-overlay-blend/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto add-solo](../library/techniques/texture-overlay-blend/previews/add-solo/confronto.json)
- [confronto default](../library/techniques/texture-overlay-blend/previews/default/confronto.json)
- [confronto overlay-forte](../library/techniques/texture-overlay-blend/previews/overlay-forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9909 · 9 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [add-solo](../library/techniques/texture-overlay-blend/previews/add-solo/foglio.jpg) · [default](../library/techniques/texture-overlay-blend/previews/default/foglio.jpg) · [overlay-forte](../library/techniques/texture-overlay-blend/previews/overlay-forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
