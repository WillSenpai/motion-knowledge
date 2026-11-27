---
id: motion-055
slug: vetro-distorsione-displacement
name: Vetro con rifrazione ai bordi
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 6 video (voce di catalogo «vetro-distorsione-displacement»)"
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
keywords: ["vetro","con","rifrazione","bordi","distorsione","displacement"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Vetro con rifrazione ai bordi

## Ricerca · vetro con rifrazione bordi distorsione displacement

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-055`, categoria ui. Una barra di vetro si apre sullo sfondo: dentro la barra lo sfondo è sfocato, più luminoso, ingrandito (scala 110-125%) e deformato da una mappa di displacement, con un bordo chiaro (Inner Glow). In After Effects: adjustment layer con Fast Box Blur, Exposure, Noise, Transform e Displacement Map ricavata dai bordi bianchi della forma. Qui la distorsione è una mappa di rumore applicata a tutta la superficie (vedi constraints).

## 2. Obiettivo visivo
Un adjustment layer con blur, esposizione, noise e scala 110-125 deforma lo sfondo con una Displacement Map ricavata dai bordi bianchi della forma (barra, cestino, testo): solo il contorno rifrange, con bordo più chiaro e distorto. Può includere Wave Warp per onde.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Nessuna barra: si vede solo lo sfondo nitido.
- Fine: Barra di vetro aperta alla larghezza scelta: sfondo sfocato, schiarito, ingrandito e distorto, bordo chiaro.

## 5. Riferimenti e provenienza
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=201iywIy74c&t=773s (12:53–15:41)
- I made PlayStation AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=KIwWPYDEMsc&t=409s (6:49–8:13)
- How to create Glass Effect in Apple Style (bart-vfx) — https://www.youtube.com/watch?v=Pcpr6hhqB_M&t=130s (2:10–3:36)
- How to make iMessage Text Bubble Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=gr-znnBnhpk&t=946s (15:46–16:47)
- 5 Text Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=oveMo0zgiqI&t=481s (8:01–10:33)
- Master UI Animations in Apple Style (bart-vfx) — https://www.youtube.com/watch?v=ybI9bjMJgqE&t=1301s (21:41–25:39)

In After Effects (dalla fonte):
- Round rectangle nero rinominato bar; duplicare con Ctrl+D come edge
- Collegare la size di entrambi con il pick whip, poi deselezionare constraint proportions per cambiare solo X
- Keyframe di size e picco a sinistra nel graph editor
- Inner Glow dagli Layer Styles di edge, con size aumentato e colore bianco
- Bar come adjustment layer e Fast Box Blur con radius 9, poi Exposure a 0.5
- Displacement Map con layer edge; Max Horizontal Displacement 70, Max Vertical Displacement 45
- Testo bianco e preset di animazione da Motion Essence (blur up)
- Forma a onda, applicare Wave Warp con valore -180, pinning centrale, velocità 3,5
- Precomporre e aggiungere Exposure -1,5, Transform 125, Noise 8, Gaussian Blur 30
- Trasformare il livello in livello di regolazione

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `scena` (group, dentro `frame`)
- `scenaSfondo` (shape, dentro `scena`)
- `scenaCerchioAlto` (shape, dentro `scena`)
- `scenaCerchioBasso` (shape, dentro `scena`)
- `scenaTesto` (text, dentro `scena`)
- `barra` (shape, dentro `frame`)
- `copia` (shape, dentro `barra`)
- `copiaSfondo` (shape, dentro `copia`)
- `copiaCerchioAlto` (shape, dentro `copia`)
- `copiaCerchioBasso` (shape, dentro `copia`)
- `copiaTesto` (text, dentro `copia`)
- `bordo` (shape, dentro `barra`)

## 7. Principio di animazione
Un adjustment layer con blur, esposizione, noise e scala 110-125 deforma lo sfondo con una Displacement Map ricavata dai bordi bianchi della forma (barra, cestino, testo): solo il contorno rifrange, con bordo più chiaro e distorto. Può includere Wave Warp per onde.

## 8. Scomposizione temporale
Default: 40 fotogrammi a 30 fps (0-39).

## 9. Keyframe e trasformazioni
- `barra.width`: t=`0` → `0`; t=`1` → `larghezzaBarra` (`easing`)
- `copia.scale`: t=`0` → `1`; t=`1` → `scala` (`easing`)
- `fx.displaceScale`: t=`0` → `0`; t=`1` → `distorsione` (`easing`)
- `fx.baseFrequency`: t=`0` → `frequenza`; t=`1` → `frequenza`

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "GLASS" | Testo |
| `durationInFrames` | integer | 40 | Durata (fotogrammi) |
| `larghezzaBarra` | number | 880 | Larghezza della barra (px) |
| `altezzaBarra` | number | 360 | Altezza della barra (px) |
| `raggio` | number | 120 | Raggio degli angoli (px) |
| `sfocatura` | number | 9 | Sfocatura dello sfondo (Fast Box Blur, px) |
| `esposizione` | number | 1.4 | Luminosità dello sfondo (brightness: 1,4 ≈ Exposure +0,5) |
| `scala` | number | 1.15 | Scala dello sfondo sotto il vetro (110-125%) |
| `distorsione` | number | 40 | Distorsione (scala della displacement map, px) |
| `frequenza` | number | 0.008 | Frequenza della mappa di distorsione (valore basso = onde ampie) |
| `bagliore` | number | 20 | Bagliore interno del bordo (Inner Glow size, px) |
| `easing` | easing | "expo.out" | Easing dell'apertura |
| `colore1` | color | "#ff5a3c" | Sfondo: colore 1 |
| `colore2` | color | "#3a2bd6" | Sfondo: colore 2 |
| `coloreCerchio` | color | "#ffe14a" | Colore dei cerchi dimostrativi |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- APPROSSIMAZIONE: in After Effects la Displacement Map è ricavata dai bordi bianchi della forma, quindi rifrange solo il contorno. Qui non esiste una mappa da una forma: si usa feTurbulence + feDisplacementMap su tutta la superficie interna e un bordo chiaro (inset box-shadow) per il contorno. Wave Warp (-180, velocità 3,5) non è modellato.
- Niente backdrop-filter (non disegnato da Remotion): dentro la barra c'è una copia dello sfondo allineata al quadro (margini negativi), sfocata con blur(), schiarita con brightness() e ingrandita con scala; la barra la ritaglia con overflow hidden e angoli arrotondati. Per uno sfondo diverso duplicare gli elementi di «scena» dentro «copia» (stessi elementi, stesso ordine).
- Valori del tutorial: Fast Box Blur 9-20, Exposure 0,5-3 (1 per default), Max Horizontal/Vertical Displacement 70/45, Transform 110-130, Noise 3, Inner Glow size 20. Il Noise non è modellato; esposizione in CSS (1,4 ≈ +0,5 stop), distorsione, frequenza, colori e scena dimostrativa sono stimati.
- La barra è centrata nel quadro e la sua larghezza si anima da 0: l'altezza è fissa. Il filtro displace agisce sulla copia e la sua ampiezza cresce con la barra.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `vetro-distorsione-displacement`, `vetro-distorsione-displacement--forte`, `vetro-distorsione-displacement--pillola`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/vetro-distorsione-displacement/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/vetro-distorsione-displacement/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/vetro-distorsione-displacement/previews/default/confronto.json)
- [confronto forte](../library/techniques/vetro-distorsione-displacement/previews/forte/confronto.json)
- [confronto pillola](../library/techniques/vetro-distorsione-displacement/previews/pillola/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9946 · 2 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/vetro-distorsione-displacement/previews/default/foglio.jpg) · [forte](../library/techniques/vetro-distorsione-displacement/previews/forte/foglio.jpg) · [pillola](../library/techniques/vetro-distorsione-displacement/previews/pillola/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
