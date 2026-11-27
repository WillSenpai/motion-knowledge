---
id: motion-096
slug: hold-keyframe-stepped-motion
name: Hold Keyframe Stepped Motion
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «hold-keyframe-stepped-motion»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - low-frame-rate-stepped-motion
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["keyframe","hold","per","salti","netti","stepped","motion"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Hold Keyframe Stepped Motion

## Ricerca · keyframe hold per salti netti stepped motion

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-096`, categoria effetto. Toggle Hold Keyframe: il valore salta senza interpolazione. Un taglio secco di scala sul titolo, un cursore su una guida e una barra che scattano da una posizione all'altra ogni 3 fotogrammi, come un clic su interfaccia. Ogni salto avviene in un solo fotogramma e il valore resta fermo fino al salto successivo.

## 2. Obiettivo visivo
Toggle Hold Keyframe fa saltare il valore senza interpolazione: tagli secchi di scala, o cursori e barre che scattano da una posizione all'altra ogni circa 3 frame come un clic su interfaccia.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cursore a sinistra della guida, barra in basso, titolo a scala 1.
- Fine: Cursore all'ottavo scatto, barra salita di tre passi, titolo a scala 1 dopo il taglio.

## 5. Riferimenti e provenienza
- Use these Effects to create Banger Animations (bart-vfx) — https://www.youtube.com/watch?v=BcqgBZDSzKQ&t=258s (4:18–4:39)
- Glitch Effect Made Easy (bart-vfx) — https://www.youtube.com/watch?v=W_bqdpP8TEM&t=141s (2:21–2:21)
- How to make iMessage Text Bubble Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=gr-znnBnhpk&t=743s (12:23–13:05)
- How to actually make Viral UI Animations | After Effects (bart-vfx) — https://www.youtube.com/watch?v=ogPJfbh9W5c&t=778s (12:58–13:22)

In After Effects (dalla fonte):
- Creare un keyframe di scala e zoomare a circa un frame di distanza
- Tasto destro sul keyframe, Toggle Hold Keyframe
- Estendere il keyframe per mantenere lo stato dopo il salto
- Seleziona tutti i keyframe, clic destro > Toggle Hold Keyframe
- Livello 'vertical bar' con keyframe di Position posti a ogni lettera
- Selezionare i keyframe e attivare Toggle Hold Keyframe per lo scatto
- Creare un keyframe di Position all'inizio del livello di selezione.
- Spostarsi di tre frame e salire, poi altri tre frame e salire ancora.
- Selezionare i keyframe, click destro, Toggle Hold Keyframe.

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `guida` (shape, dentro `scena`)
- `cursore` (shape, dentro `guida`)
- `barra` (shape, dentro `scena`)
- `titolo` (text, dentro `scena`)

## 7. Principio di animazione
Toggle Hold Keyframe fa saltare il valore senza interpolazione: tagli secchi di scala, o cursori e barre che scattano da una posizione all'altra ogni circa 3 frame come un clic su interfaccia.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `cursore.translate`: t=`0` → [`passo`, `0`]; t=`0.068966` → [`passo`, `0`]; t=`0.103448` → [`passo`, `0`]; t=`0.172414` → [`passo`, `0`]; t=`0.206897` → [`passo`, `0`]; t=`0.275862` → [`passo`, `0`]; t=`0.310345` → [`passo`, `0`]; t=`0.37931` → [`passo`, `0`]; t=`0.413793` → [`passo`, `0`]; t=`0.482759` → [`passo`, `0`]; t=`0.517241` → [`passo`, `0`]; t=`0.586207` → [`passo`, `0`]; t=`0.62069` → [`passo`, `0`]; t=`0.689655` → [`passo`, `0`]; t=`0.724138` → [`passo`, `0`]; t=`0.793103` → [`passo`, `0`]; t=`0.827586` → [`passo`, `0`]; t=`1` → [`passo`, `0`]
- `barra.translate`: t=`0` → [`0`, `passoY`]; t=`0.172414` → [`0`, `passoY`]; t=`0.206897` → [`0`, `passoY`]; t=`0.275862` → [`0`, `passoY`]; t=`0.310345` → [`0`, `passoY`]; t=`0.37931` → [`0`, `passoY`]; t=`0.413793` → [`0`, `passoY`]; t=`1` → [`0`, `passoY`]
- `titolo.scale`: t=`0` → `1`; t=`0.37931` → `1`; t=`0.413793` → `scalaTaglio`; t=`0.689655` → `scalaTaglio`; t=`0.724138` → `1`; t=`1` → `1`

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "CUT" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `passo` | number | 90 | Passo del cursore (px) |
| `passoY` | number | 30 | Passo della barra in verticale (px) |
| `scalaTaglio` | number | 1.35 | Scala del taglio secco |
| `coloreForma` | color | "#ffb27a" | Colore del cursore |
| `coloreGuida` | color | "#4a4458" | Colore della guida |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Hold Keyframe = due keyframe a un fotogramma di distanza (fotogramma f-1 con il valore vecchio, f con il nuovo) e valore costante fino al salto successivo: nessuna interpolazione visibile. Nei tutorial si seleziona tutto, clic destro, Toggle Hold Keyframe.
- Il ritmo di Bart è un salto ogni circa 3 fotogrammi: cursore sui fotogrammi 3, 6, … 24, barra su 6, 9, 12, taglio di scala sul 12 e di ritorno sul 21. I fotogrammi sono fissi per durata 30 (t = f / 29): con una durata maggiore, il ritmo si dilata e i salti non sono più di un solo fotogramma (durata minima 30).
- Posizioni dei cursori, passi, scala del taglio e colori sono stimati: nei tutorial i keyframe sono posti a ogni lettera (barra verticale) o ogni 3 fotogrammi (selezione che sale).
- Alternativa con passo regolare: posterize-time-scatti e low-frame-rate-stepped-motion campionano il tempo (posterizeFps) invece di tenere posizioni scelte.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `hold-keyframe-stepped-motion`, `hold-keyframe-stepped-motion--colori-diversi`, `hold-keyframe-stepped-motion--passo-corto-taglio-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/hold-keyframe-stepped-motion/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/hold-keyframe-stepped-motion/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[low-frame-rate-stepped-motion]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto colori-diversi](../library/techniques/hold-keyframe-stepped-motion/previews/colori-diversi/confronto.json)
- [confronto default](../library/techniques/hold-keyframe-stepped-motion/previews/default/confronto.json)
- [confronto passo-corto-taglio-forte](../library/techniques/hold-keyframe-stepped-motion/previews/passo-corto-taglio-forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9977 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [colori-diversi](../library/techniques/hold-keyframe-stepped-motion/previews/colori-diversi/foglio.jpg) · [default](../library/techniques/hold-keyframe-stepped-motion/previews/default/foglio.jpg) · [passo-corto-taglio-forte](../library/techniques/hold-keyframe-stepped-motion/previews/passo-corto-taglio-forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
