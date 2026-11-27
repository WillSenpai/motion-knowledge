---
id: motion-244
slug: callout-punto-linea-etichette
name: Callout: punto, linee guida ed etichette che si aprono
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «callout-punto-linea-etichette»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["callout","punto","linee","guida","etichette","che","aprono","linea","etichetta","linea guida","didascalia","label","indicatore","barra","lower third"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Callout: punto, linee guida ed etichette che si aprono

## Ricerca · callout punto linee guida etichette che aprono linea etichetta linea guida didascalia label indicatore barra lower third

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-244`, categoria ui. Callout infografico: un cerchio e due linee spezzate si disegnano in sequenza (Trim Paths), poi due barre piene si aprono dal lato della linea e il testo sale dal basso restando visibile solo dentro la barra (equivalente del Set Matte).

## 2. Obiettivo visivo
Un cerchio (stroke 5) e due linee spezzate si disegnano con trim End 0 → 100% in 10 frame, sfasati di 5; due barre piene (400×90) crescono in larghezza dal lato della linea e i testi salgono dal basso dentro di loro (visibili solo dentro la barra); tutto in 2 s, testi con picco a sinistra.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Quadro vuoto: tratti non disegnati e barre chiuse.
- Fine: Cerchio e linee completi, due barre aperte con il testo al centro.

## 5. Riferimenti e provenienza
- Callout Title Tutorial in After Effects | Animated Call Out Title | Motion Track (smertimba-testi) — https://www.youtube.com/watch?v=8x2bGXbKvgk&t=0s (0:00–7:50)

In After Effects (dalla fonte):
- Ellisse stroke 5 al centro
- Pen: line 1 e line 2
- Rettangoli ph1/ph2 400x90, anchor verso la linea
- Trim Paths End 0 → 100 in 10 f: dot 0, line1 5 f, line2 10 f
- ph1 a 15 f: scala X 0 → 100 in 10 f; testo Y dal basso
- ph2 a 20 f stessa cosa
- Set Matte testo = suo rettangolo
- Alt+trascina keyframe fino a 2 s, F9, testi maniglie a sinistra

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `disegno` (svg, dentro `frame`)
- `punto` (path, dentro `disegno`)
- `linea1` (path, dentro `disegno`)
- `linea2` (path, dentro `disegno`)
- `barra1` (shape, dentro `frame`)
- `etichetta1` (text, dentro `barra1`)
- `barra2` (shape, dentro `frame`)
- `etichetta2` (text, dentro `barra2`)

## 7. Principio di animazione
Un cerchio (stroke 5) e due linee spezzate si disegnano con trim End 0 → 100% in 10 frame, sfasati di 5; due barre piene (400×90) crescono in larghezza dal lato della linea e i testi salgono dal basso dentro di loro (visibili solo dentro la barra); tutto in 2 s, testi con picco a sinistra.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `punto.trim`: t=`0` → [`0`, `0`]; t=`0.3333` → [`0`, `1`] (`easingLinee`)
- `linea1.trim`: t=`0.1667` → [`0`, `0`]; t=`0.5` → [`0`, `1`] (`easingLinee`)
- `linea2.trim`: t=`0.3333` → [`0`, `0`]; t=`0.6667` → [`0`, `1`] (`easingLinee`)
- `barra1.clip`: t=`0.5` → [`0`, `100`, `0`, `0`]; t=`0.8333` → [`0`, `0`, `0`, `0`] (`easingBarre`)
- `etichetta1.translate`: t=`0.5` → [`0`, `90`]; t=`0.8333` → [`0`, `0`] (`easingTesto`)
- `barra2.clip`: t=`0.6667` → [`0`, `0`, `0`, `100`]; t=`1` → [`0`, `0`, `0`, `0`] (`easingBarre`)
- `etichetta2.translate`: t=`0.6667` → [`0`, `90`]; t=`1` → [`0`, `0`] (`easingTesto`)

## 10. Curve di easing
- `easingLinee`: power2.inOut (alternative: power3.inOut, linear)
- `easingBarre`: power2.inOut (alternative: power3.inOut, expo.out)
- `easingTesto`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `testo1` | string | "PUNTO UNO" | Etichetta superiore |
| `testo2` | string | "PUNTO DUE" | Etichetta inferiore |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `easingLinee` | easing | "power2.inOut" | Easing delle linee |
| `easingBarre` | easing | "power2.inOut" | Easing delle barre |
| `easingTesto` | easing | "expo.out" | Easing del testo (picco a sinistra) |
| `spessore` | number | 5 | Spessore del tratto (px) |
| `coloreLinea` | color | "#f4efe6" | Colore di cerchio e linee |
| `coloreBarra` | color | "#ff7a2f" | Colore delle barre |
| `coloreTesto` | color | "#101318" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 46 | Dimensione del testo (px) |
| `background` | color | "#101318" | Sfondo |

## 13. Limitazioni tecniche
- Tempi normalizzati sulla durata: 60 fotogrammi (2 s) = schema AE di 10 f con sfasamento di 5 f, stirato fino a 2 s.
- Geometria di cerchio, linee e barre (400x90) fissa nello spazio 1080x1920; posizioni, colori, raggio 36 e corpo 46 sono stime.
- Il testo è ritagliato dal clip della sua barra (equivalente di Set Matte): testi più lunghi di 400 px vengono tagliati.
- Easing F9 reso con power2.inOut; picco a sinistra del testo con expo.out.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `callout-punto-linea-etichette`, `callout-punto-linea-etichette--chiaro`, `callout-punto-linea-etichette--lento`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/callout-punto-linea-etichette/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/callout-punto-linea-etichette/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto chiaro](../library/techniques/callout-punto-linea-etichette/previews/chiaro/confronto.json)
- [confronto default](../library/techniques/callout-punto-linea-etichette/previews/default/confronto.json)
- [confronto lento](../library/techniques/callout-punto-linea-etichette/previews/lento/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio guardato; cerchio e linee guida si disegnano, poi le due etichette arancioni si aprono con il testo) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [chiaro](../library/techniques/callout-punto-linea-etichette/previews/chiaro/foglio.jpg) · [default](../library/techniques/callout-punto-linea-etichette/previews/default/foglio.jpg) · [lento](../library/techniques/callout-punto-linea-etichette/previews/lento/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
