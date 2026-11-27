---
id: motion-080
slug: glitch-displacement
name: Glitch con displacement
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «glitch-displacement»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
  - posterize-time-scatti
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["glitch","con","displacement","orizzontale"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Glitch con displacement

## Ricerca · glitch con displacement orizzontale

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-080`, categoria effetto. Una mappa di rumore sposta i pixel del testo con picchi da 0 al massimo in due fotogrammi e movimento a scatti (Posterize Time). Il seme del rumore cambia a ogni scatto, così il glitch cambia aspetto; un'aberrazione cromatica lo accompagna.

## 2. Obiettivo visivo
Una mappa (fractal noise a blocchi o texture) o un Turbulent Displace orizzontale spostano i pixel di testo e frame a scatti; posterizeTime sull'evoluzione e picchi da 0 a 75 in due frame danno il glitch. Wave Warp noise vibra l'immagine, con un Transform per nascondere i bordi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo integro (spostamento 0).
- Fine: Testo integro dopo il secondo picco di glitch.

## 5. Riferimenti e provenienza
- This Editing Niche is Underrated | After Effects (bart-vfx) — https://www.youtube.com/watch?v=Oc9OO2oStQQ&t=691s (11:31–18:35)
- Glitch Effect Made Easy (bart-vfx) — https://www.youtube.com/watch?v=W_bqdpP8TEM&t=20s (0:20–2:21)
- How to Create Expensive Looking Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=hHrHLDZt5aE&t=506s (8:26–8:47)
- Stop Making Flat Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=nLrhFft-lS8&t=367s (6:07–8:18)

In After Effects (dalla fonte):
- Adjustment layer 'partial glitch' con Rectangle tool, Transform scale 125, Invert, Glow con raggio alzato
- Turbulent Displace: Size 30, Displacement orizzontale, Complexity 10
- Alt+clic sullo stopwatch dell'Offset e scrivere: posterize time(8); poi wiggle(200,800)
- Seed random: riga aggiunta con un numero casuale per cambiare l'aspetto
- Trim a circa 5 frame
- Variante full glitch: copia del Turbulent Displace su adjustment layer a schermo intero, tenuto per 2 frame
- Variante sulla corona: Amount e Size a 13, Evolution con espressione time*6
- Nuovo solid 'fractal noise' con effetto Fractal Noise: Fractal Type dynamic, Noise Type block
- Transform: deseleziona Uniform Scaling, aumenta scala in altezza e leggermente in larghezza
- Aumenta il contrasto

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `cr` (filter, dentro `frame`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Una mappa (fractal noise a blocchi o texture) o un Turbulent Displace orizzontale spostano i pixel di testo e frame a scatti; posterizeTime sull'evoluzione e picchi da 0 a 75 in due frame danno il glitch. Wave Warp noise vibra l'immagine, con un Transform per nascondere i bordi.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29); movimento a scatti con `posterizeFps`.

## 9. Keyframe e trasformazioni
- `fx.displaceScale`: t=`0` → `0`; t=`0.07` → `ampiezza` (`power2.out`); t=`0.4` → `0` (`easing`); t=`0.57` → `ampiezza` (`power2.out`); t=`0.7` → `0` (`easing`); t=`1` → `0`
- `fx.baseFrequency`: t=`0` → `frequenza`; t=`1` → `frequenza`
- `fx.seed`: t=`0` → `1`; t=`1` → `24`
- `cr.shift`: t=`0` → `0`; t=`0.07` → `aberrazione` (`power2.out`); t=`0.4` → `0` (`easing`); t=`0.57` → `aberrazione` (`power2.out`); t=`0.7` → `0` (`easing`); t=`1` → `0`

## 10. Curve di easing
- `easing`: power3.out (alternative: expo.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "GLITCH" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `ampiezza` | number | 75 | Spostamento massimo (px) |
| `frequenza` | number | 0.03 | Frequenza del rumore (valore basso = blocchi grandi) |
| `scatti` | integer | 10 | Scatti al secondo (Posterize Time) |
| `aberrazione` | number | 8 | Aberrazione cromatica al picco (px) |
| `easing` | easing | "power3.out" | Easing del ritorno |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- feTurbulence + feDisplacementMap: lo spostamento è sui canali R e G, quindi non è solo orizzontale come il Turbulent Displace con Displacement «Horizontal» di AE (approssimazione dichiarata).
- Posterize Time 8-12 del lotto = parametro scatti (10, stimato); wiggle(200,800) sostituito dal seme che avanza linearmente ed è campionato a scatti.
- Fractal Noise a blocchi, Wave Warp noise, adjustment layer parziale con maschera rettangolare e Transform 125 per nascondere i bordi non sono modellati: il filtro agisce sul testo.
- Due picchi di circa 2 fotogrammi (0-0,07 di 30): il lotto cita 2 fotogrammi (full) e 5 (partial).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `glitch-displacement`, `glitch-displacement--forte`, `glitch-displacement--sottile`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/glitch-displacement/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/glitch-displacement/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[posterize-time-scatti]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/glitch-displacement/previews/default/confronto.json)
- [confronto forte](../library/techniques/glitch-displacement/previews/forte/confronto.json)
- [confronto sottile](../library/techniques/glitch-displacement/previews/sottile/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9861 · 1 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori; SSIM sotto soglia per antialiasing e grana) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/glitch-displacement/previews/default/foglio.jpg) · [forte](../library/techniques/glitch-displacement/previews/forte/foglio.jpg) · [sottile](../library/techniques/glitch-displacement/previews/sottile/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
