---
id: motion-048
slug: stack-finitura-vignette-grana
name: Stack di finitura: vignetta, grana, posterize
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 7 video (voce di catalogo «stack-finitura-vignette-grana»)"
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
keywords: ["stack","finitura","vignetta","grana","posterize","vignette"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Stack di finitura: vignetta, grana, posterize

## Ricerca · stack finitura vignetta grana posterize vignette

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-048`, categoria effetto. Più livelli di regolazione sovrapposti danno un look sporco e cinematografico finale: vignetta ai bordi, grana (noise 10%, non a colori) che cambia a scatti, ombre tirate al blu, shake leggero e Posterize Time.

## 2. Obiettivo visivo
Più adjustment layer sovrapposti (vignette, noise 10, curves, posterize time, shake, ombre blu) danno un look sporco e cinematografico finale.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena pulita, senza vignetta, grana né tinta blu.
- Fine: Scena con vignetta ai bordi, grana monocromatica che cambia a scatti, ombre tirate al blu e leggero shake.

## 5. Riferimenti e provenienza
- I Spilled My 3D Editing Secrets (bart-vfx) — https://www.youtube.com/watch?v=Nf586dnwrl8&t=280s (4:40–5:02)
- Making Animation in 10 minutes (Editing Challenge) (bart-vfx) — https://www.youtube.com/watch?v=BMkp7LLVqvY&t=282s (4:42–5:02)
- How to Make Documentary Editing Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=feVFs8OMfmg&t=651s (10:51–11:35)
- ChatGPT told me what to EDIT in only 15 minutes (bart-vfx) — https://www.youtube.com/watch?v=gqNfYCC_J7k&t=703s (11:43–12:05)
- How to Edit that Cinematic Chart  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=mMkDoQKY8VE&t=473s (7:53–8:17)
- Edit Like Iman Gadzhi in 2025 (bart-vfx) — https://www.youtube.com/watch?v=oEPz3vCSvGo&t=328s (5:28–5:50)

In After Effects (dalla fonte):
- Adjustment Layer 'vignette' con effetto Vignette
- Secondo Adjustment Layer rinominato 'noise' con effetto rumore
- Amount del rumore al 10%; deselezionare 'Use Color Noise'
- Motion blur attivo sul layer delle banconote
- Aggiungi shake alla composizione
- Vignette su adjustment layer
- Livello 'curves': abbassare le ombre, tenere i mezzi toni sulla linea
- Livello 'vignette' con CC Vignette
- Livello 'radial blur': ellisse, maschera invertita, feather alto, Amount a 5
- Livello di regolazione con Vignette

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fxGrana` (filter, dentro `frame`)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `tinta` (shape, dentro `frame`)
- `vignetta` (shape, dentro `frame`)
- `granaLivello` (shape, dentro `frame`)

## 7. Principio di animazione
Più adjustment layer sovrapposti (vignette, noise 10, curves, posterize time, shake, ombre blu) danno un look sporco e cinematografico finale.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35); movimento a scatti con `posterizeFps`.

## 9. Keyframe e trasformazioni
- `scena.wiggle`: t=`0` → [`ampiezzaShake`, `ampiezzaShake`, `4`, `0.3`]; t=`1` → [`ampiezzaShake`, `ampiezzaShake`, `4`, `0.3`]
- `vignetta.opacity`: t=`0` → `0`; t=`0.8` → `intensitaVignetta` (`easing`); t=`1` → `intensitaVignetta`
- `tinta.opacity`: t=`0` → `0`; t=`0.8` → `intensitaBlu` (`easing`); t=`1` → `intensitaBlu`
- `granaLivello.opacity`: t=`0` → `0`; t=`0.8` → `rumore` (`easing`); t=`1` → `rumore`
- `fxGrana.baseFrequency`: t=`0` → `grana`; t=`1` → `grana`
- `fxGrana.seed`: t=`0` → `1`; t=`1` → `durationInFrames`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FINISH" | Testo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing dell'entrata degli effetti |
| `intensitaVignetta` | number | 0.85 | Intensità della vignetta (0-1) |
| `inizioVignetta` | number | 40 | Inizio della vignetta (% dal centro) |
| `rumore` | number | 10 | Noise Amount (%) |
| `grana` | number | 0.8 | Finezza della grana (frequenza) |
| `coloreOmbre` | color | "#1d3f9b" | Colore nelle ombre (blu) |
| `intensitaBlu` | number | 0.3 | Intensità del blu nelle ombre (0-1) |
| `shake` | boolean | true | Shake leggero |
| `ampiezzaShake` | number | 5 | Ampiezza dello shake (px) |
| `posterizeFps` | number | 13 | Posterize Time (fps; 0 = continuo) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `color` | color | "#f1e2bf" | Colore del testo |
| `coloreChiaro` | color | "#7a6a55" | Colore della scena (alto) |
| `coloreScuro` | color | "#3b3027" | Colore della scena (basso) |
| `background` | color | "#000000" | Sfondo |

## 13. Limitazioni tecniche
- I livelli di regolazione sono tre sovrapposizioni sopra la scena: tinta blu con fusione lighten (alza le ombre verso il blu, come color-grade-ombre-blu), vignetta (gradiente radiale) e grana (filtro SVG feTurbulence monocromatico con fusione overlay); lo shake è un wiggle sulla sola scena.
- Il seme della grana avanza di circa 1 a fotogramma e Posterize Time (13 fps, valore di Bart) lo campiona a scatti: la grana cambia solo a ogni passo. Posterize vale anche per lo shake e per l'entrata degli effetti (che si fermano al 80% della durata proprio perché il campionamento a scatti non cada fuori dal valore finale).
- Valori di Bart: Noise 10% senza colore, Radial Blur Amount 5, Posterize Time 13, Lumetri con blu nelle ombre. L'intensità reale della grana (opacità = Noise × 0,06) e quella della vignetta/tinta sono stimate, perché la grana procedurale e il Noise di After Effects non hanno la stessa scala.
- Non modellati: Curves (ombre abbassate), Radial Blur con maschera ellittica invertita, wiggle dell'esposizione (10, 0,3), motion blur sulle banconote. La vignetta non conserva le alte luci. Colori, testo e scena sono dimostrativi.
- Il filtro grana ha regione limitata al livello che lo usa (a tutto quadro).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `stack-finitura-vignette-grana`, `stack-finitura-vignette-grana--pesante`, `stack-finitura-vignette-grana--pulito-continuo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/stack-finitura-vignette-grana/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/stack-finitura-vignette-grana/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/stack-finitura-vignette-grana/previews/default/confronto.json)
- [confronto pesante](../library/techniques/stack-finitura-vignette-grana/previews/pesante/confronto.json)
- [confronto pulito-continuo](../library/techniques/stack-finitura-vignette-grana/previews/pulito-continuo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9896 · 12 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori; SSIM sotto soglia per antialiasing e grana) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/stack-finitura-vignette-grana/previews/default/foglio.jpg) · [pesante](../library/techniques/stack-finitura-vignette-grana/previews/pesante/foglio.jpg) · [pulito-continuo](../library/techniques/stack-finitura-vignette-grana/previews/pulito-continuo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
