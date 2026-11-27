---
id: motion-008
slug: light-sweep-text
name: Light Sweep Text
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 12 video (voce di catalogo «light-sweep-testo-logo»)"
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
keywords: ["attraversa","banda","brillantezza","lettere","light","logo","luce","luminosa","passaggio","riflesso","scintillio","sweep","testo","text"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Light Sweep Text

## Ricerca · attraversa banda brillantezza lettere light logo luce luminosa passaggio riflesso scintillio sweep testo text

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-008`, categoria effetto. Una banda di luce attraversa le lettere da un lato all'altro: il testo è riempito con un gradiente (base, luce, base) più largo del testo, e se ne sposta la posizione. Equivalente a CC Light Sweep con Light Reception su Cutout (si illuminano solo le lettere).

## 2. Obiettivo visivo
Una banda di luce morbida (CC Light Sweep o Shine Shimmer) attraversa lettere o logo con forma Smooth e bordo a zero; con Light Reception su Cutout si illuminano solo le lettere. Il centro viene animato da un lato all'altro, a volte in ping-pong con loopOut, per dare lucentezza.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Banda di luce fuori dal testo, a destra.
- Fine: Banda di luce uscita a sinistra; il testo torna del colore base.

## 5. Riferimenti e provenienza
- Boost Your Edits with This Must-Have Effect (bart-vfx) — https://www.youtube.com/watch?v=4BqeKvrP-N8&t=254s (4:14–5:19)
- Creating 3D Scene from Scratch (bart-vfx) — https://www.youtube.com/watch?v=7uu3rbpD2vM&t=323s (5:23–5:46)
- Documentary Editing + 3D is Insane! | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=ACz18GHdbjI&t=1150s (19:10–19:52)
- Your Edits Look Cheap? Let's fix it (bart-vfx) — https://www.youtube.com/watch?v=DTKFn7jA6_4&t=64s (1:04–2:08)
- How To Edit Perfect Visual Hooks for Instagram in 2025 (bart-vfx) — https://www.youtube.com/watch?v=AKuqqPuciy0&t=216s (3:36–4:20)
- I made a FAKE APPLE AD for Severance and showed you how (bart-vfx) — https://www.youtube.com/watch?v=OGGCp4Q6S6Q&t=529s (8:49–10:12)

In After Effects (dalla fonte):
- Precomp del logo
- CC Light Sweep con il centro al centro del logo
- Aumentare Width
- Edge Thickness a 2
- Aumentare il radius del Glow o del Deep Glow
- Exposure a 0.3
- Grow Bounds sopra per eliminare le linee prima e dopo
- Keyframe di exposure con U, portato a 0 nel momento della rottura
- Applicare CC Light Sweep al livello di testo 3D
- Impostare Light Reception su Cut Out

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Una banda di luce morbida (CC Light Sweep o Shine Shimmer) attraversa lettere o logo con forma Smooth e bordo a zero; con Light Reception su Cutout si illuminano solo le lettere. Il centro viene animato da un lato all'altro, a volte in ping-pong con loopOut, per dare lucentezza.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `testo.bgPos`: t=`0` → [`100`, `50`]; t=`1` → [`0`, `50`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power3.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SHINE" | Testo |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing del passaggio |
| `colore` | color | "#b9b2a8" | Colore del testo |
| `luce` | color | "#ffffff" | Colore della luce |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |
| `bandaInizio` | number | 42 | Inizio della banda (% del gradiente: il testo ne occupa un terzo) |
| `bandaFine` | number | 58 | Fine della banda (%) |

## 13. Limitazioni tecniche
- Il gradiente è largo il 300% del testo: con background-position da 100% a 0% la banda lo attraversa tutto.
- Per un passaggio continuo (loopOut ping-pong) usare due segmenti in una ricetta.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `light-sweep-text`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/light-sweep-text/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/light-sweep-text/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/light-sweep-text/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 0 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 1 casi × 5 fotogrammi per motore | SSIM minimo 0.9995 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (fogli default: la banda attraversa le lettere da sinistra a destra, identica nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/light-sweep-text/previews/default/foglio.jpg)

## 19. Problemi noti
- Banda singola: il ping-pong con loopOut va fatto con due segmenti in una ricetta.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
