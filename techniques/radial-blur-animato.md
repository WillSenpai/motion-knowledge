---
id: motion-072
slug: radial-blur-animato
name: Radial blur animato (spin, zoom burst)
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «radial-blur-animato»)"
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
keywords: ["radial","blur","animato","spin","zoom","burst"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Radial blur animato (spin, zoom burst)

## Ricerca · radial blur animato spin zoom burst

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-072`, categoria effetto. CC Radial Blur con Amount che sale da 0 a un valore piccolo e torna a 0 mentre il soggetto si muove: spin (rotazione) o zoom burst (scala). Resa con tre copie fantasma del soggetto, via via più scalate o ruotate, la cui opacità sale al picco e svanisce a fine corsa: l'effetto compare nel movimento e scompare quando il soggetto è fermo.

## 2. Obiettivo visivo
CC Radial (Fast) Blur con Amount keyframato da 0 a un valore piccolo (2-20) e poi di nuovo a 0, o con zoom su Brightest, dà un effetto spin o zoom burst durante il movimento e svanisce a fine corsa.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Soggetto piccolo (zoom) o ruotato (spin), copie invisibili.
- Fine: Soggetto fermo e nitido, copie di nuovo a opacità 0: nessun blur residuo.

## 5. Riferimenti e provenienza
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=579g9MPOkBs&t=1225s (20:25–26:06)
- Banger Animation Step by Step | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=EGbdyIUKCgk&t=1196s (19:56–20:19)
- I made NETFLIX AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=gCE4T6ebYy8&t=1097s (18:17–19:02)
- How to actually make Banger Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=gyo7An-3XrM&t=183s (3:03–3:23)
- How to edit a Banger Hook for Instagram (bart-vfx) — https://www.youtube.com/watch?v=levu6s1YWS4&t=439s (7:19–8:03)

In After Effects (dalla fonte):
- Adjustment layer 'CC Radial Fast Blur', zoom Brightest, Amount keyframato da 0 al valore voluto
- F9 sul keyframe e picco spostato a sinistra nel Graph Editor
- Scena 2: CC Radial Fast Blur su soggetto (Ctrl+D), Amount 60, zoom Brightest, modalità Add, keyframe a 0 per il picco
- Sfondo: Tint, poi Vignette con Angle of View intorno a 80
- Motion Tile sullo sfondo
- Adjustment layer blur con effetto Radial Blur
- Amount = 20
- Keyframe iniziale e finale impostati a 0
- Livello di regolazione 'Radial blur' con l'effetto Radial Blur
- Keyframe di Amount da 0 a 5 (con U)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `soggetto` (group, dentro `frame`)
- `copia1` (group, dentro `soggetto`)
- `copia1Anello` (shape, dentro `copia1`)
- `copia1Testo` (text, dentro `copia1`)
- `copia2` (group, dentro `soggetto`)
- `copia2Anello` (shape, dentro `copia2`)
- `copia2Testo` (text, dentro `copia2`)
- `copia3` (group, dentro `soggetto`)
- `copia3Anello` (shape, dentro `copia3`)
- `copia3Testo` (text, dentro `copia3`)
- `nitido` (group, dentro `soggetto`)
- `nitidoAnello` (shape, dentro `nitido`)
- `nitidoTesto` (text, dentro `nitido`)

## 7. Principio di animazione
CC Radial (Fast) Blur con Amount keyframato da 0 a un valore piccolo (2-20) e poi di nuovo a 0, o con zoom su Brightest, dà un effetto spin o zoom burst durante il movimento e svanisce a fine corsa.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `soggetto.scale`: t=`0` → `modo` (per opzione); t=`1` → `1` (`easingMoto`)
- `soggetto.rotate`: t=`0` → `modo` (per opzione); t=`1` → `0` (`easingMoto`)
- `copia1.opacity`: t=`0` → `0`; t=`picco` → `opacitaCopie` (`easingIn`); t=`1` → `0` (`easingOut`)
- `copia1.scale`: t=`0` → `1`; t=`picco` → `modo` (per opzione) (`easingIn`); t=`1` → `1` (`easingOut`)
- `copia1.rotate`: t=`0` → `0`; t=`picco` → `modo` (per opzione) (`easingIn`); t=`1` → `0` (`easingOut`)
- `copia2.opacity`: t=`0` → `0`; t=`picco` → `opacitaCopie` (`easingIn`); t=`1` → `0` (`easingOut`)
- `copia2.scale`: t=`0` → `1`; t=`picco` → `modo` (per opzione) (`easingIn`); t=`1` → `1` (`easingOut`)
- `copia2.rotate`: t=`0` → `0`; t=`picco` → `modo` (per opzione) (`easingIn`); t=`1` → `0` (`easingOut`)
- `copia3.opacity`: t=`0` → `0`; t=`picco` → `opacitaCopie` (`easingIn`); t=`1` → `0` (`easingOut`)
- `copia3.scale`: t=`0` → `1`; t=`picco` → `modo` (per opzione) (`easingIn`); t=`1` → `1` (`easingOut`)
- `copia3.rotate`: t=`0` → `0`; t=`picco` → `modo` (per opzione) (`easingIn`); t=`1` → `0` (`easingOut`)

## 10. Curve di easing
- `easingMoto`: expo.out (alternative: power4.out, power2.inOut)
- `easingIn`: power2.out (alternative: expo.out, sine.out)
- `easingOut`: power3.in (alternative: power2.in, sine.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SPIN" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 230 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |
| `modo` | enum | "zoom" | Tipo di radial blur |
| `picco` | number | 0.35 | Momento del picco dell'Amount (0-1; Bart: picco spostato a sinistra nel grafico) |
| `opacitaCopie` | number | 0.45 | Opacità della prima copia al picco (0-1) |
| `zoom1` | number | 1.03 | Zoom burst: scala della copia 1 al picco |
| `zoom2` | number | 1.06 | Zoom burst: scala della copia 2 al picco |
| `zoom3` | number | 1.1 | Zoom burst: scala della copia 3 al picco |
| `gradi` | number | 3 | Spin: gradi di rotazione per copia al picco (copia 2 = 2×, copia 3 = 3×) |
| `scalaIniziale` | number | 0.6 | Zoom burst: scala iniziale del soggetto |
| `rotazioneIniziale` | number | -120 | Spin: rotazione iniziale del soggetto (gradi) |
| `easingMoto` | easing | "expo.out" | Easing del movimento del soggetto |
| `easingIn` | easing | "power2.out" | Easing della salita dell'Amount |
| `easingOut` | easing | "power3.in" | Easing della discesa dell'Amount a 0 |
| `coloreAnello` | color | "#ff5a3c" | Colore dell'anello |

## 13. Limitazioni tecniche
- CC Radial Blur non esiste come filtro nei motori: è approssimato con tre copie semitrasparenti del soggetto (scalate per lo zoom burst, ruotate per lo spin) che stanno dietro al soggetto nitido. Con soggetto semplice (testo e anello) il risultato è una scia radiale; su immagini complesse i gradini delle copie si vedrebbero.
- Valori di Bart: Amount 2,5-20 per la versione leggera, 60 con zoom Brightest e modalità Add nella scena 2 (non modellati: «Brightest» e «Add»), Amount iniziale e finale a 0 con picco spostato a sinistra nel Graph Editor. Qui Amount = opacità e scala delle copie: stimati 0,45 di opacità, scale 1,03 / 1,06 / 1,10, 3° per copia.
- Il picco a 0,35 (a sinistra) riproduce lo spostamento del picco nel Graph Editor; per l'arrivo si usa un easing di coda lunga sul movimento (expo.out), per la discesa dell'Amount power3.in.
- Vignette (Angle of View 80), Tint e Motion Tile dello sfondo della scena 2 non sono modellati.
- Le copie sono figlie di un gruppo «soggetto»: ne ereditano scala e rotazione. Il tipo di movimento («modo») cambia sia le copie che il soggetto.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `radial-blur-animato`, `radial-blur-animato--spin`, `radial-blur-animato--zoom-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/radial-blur-animato/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/radial-blur-animato/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/radial-blur-animato/previews/default/confronto.json)
- [confronto spin](../library/techniques/radial-blur-animato/previews/spin/confronto.json)
- [confronto zoom-forte](../library/techniques/radial-blur-animato/previews/zoom-forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9972 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/radial-blur-animato/previews/default/foglio.jpg) · [spin](../library/techniques/radial-blur-animato/previews/spin/foglio.jpg) · [zoom-forte](../library/techniques/radial-blur-animato/previews/zoom-forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
