---
id: motion-027
slug: light-sweep-passaggio
name: Light Sweep Passaggio
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 11 video (voce di catalogo «light-sweep-passaggio»)"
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
keywords: ["passaggio","luce","scena","elemento","light","sweep"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Light Sweep Passaggio

## Ricerca · passaggio luce scena elemento light sweep

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-027`, categoria effetto. Passaggio di luce su una scena con un elemento UI (pulsante): una banda luminosa inclinata attraversa il quadro con il centro che si sposta (CC Light Sweep su un adjustment layer, Center keyframato da fuori campo). L'intensità sale da 0 e torna a 0; nel gesto di click il pulsante scende all'80% in sincronia con il picco della luce.

## 2. Obiettivo visivo
Un light sweep su adjustment layer o su un elemento (pulsante, miniatura, segno di spunta, barra) attraversa la scena con il centro keyframato, spesso partendo fuori campo e con easing a picco a sinistra. Nei gesti di click l'intensità sale e scende in sincronia con la pressione (scala a 80%).

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena e pulsante fermi, luce spenta e banda fuori campo.
- Fine: Banda uscita dal lato opposto, luce a 0, pulsante a scala 1.

## 5. Riferimenti e provenienza
- Animation That Works for You Forever | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=5nX_ru8QBqA&t=572s (9:32–10:12)
- How to Smoothly Slide Out Assets (bart-vfx) — https://www.youtube.com/watch?v=N1Eu8GK40R8&t=330s (5:30–5:52)
- Watch Me Edit 3D Animation From Scratch: BartVFX (bart-vfx) — https://www.youtube.com/watch?v=UzSu6cfVEC8&t=651s (10:51–11:11)
- How to actually make Trending UI Animations in After Effects! (bart-vfx) — https://www.youtube.com/watch?v=YXOSnWXWo_I&t=1229s (20:29–22:14)
- Use that Viral Editing Trick for Instagram Reels (bart-vfx) — https://www.youtube.com/watch?v=cxLqNIKZnMU&t=173s (2:53–3:58)
- I made NETFLIX AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=gCE4T6ebYy8&t=1249s (20:49–21:11)

In After Effects (dalla fonte):
- Adjustment layer 'light sweep' con CC Light Sweep: Sweep Intensity e Width aumentati, shape smooth
- Keyframe del Center completamente a destra, poi spostato a sinistra
- Velocità aumentata e timing allineato
- CC Light Sweep sul fronte
- Colore campionato da una zona vicina
- Keyframe di center, spostamento lungo il fronte
- Easy ease e Graph Editor per sfumare alla fine
- Motion blur attivato
- Nuovo adjustment layer, effetto CC Light Sweep
- Stopwatch su Center e spostare verso destra per farlo passare

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `pulsante` (shape, dentro `scena`)
- `testo` (text, dentro `pulsante`)
- `luceSweep` (shape, dentro `frame`)

## 7. Principio di animazione
Un light sweep su adjustment layer o su un elemento (pulsante, miniatura, segno di spunta, barra) attraversa la scena con il centro keyframato, spesso partendo fuori campo e con easing a picco a sinistra. Nei gesti di click l'intensità sale e scende in sincronia con la pressione (scala a 80%).

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `luceSweep.bgPos`: t=`0` → `verso` (per opzione); t=`1` → `verso` (per opzione) (`easing`)
- `luceSweep.opacity`: t=`0` → `0`; t=`0.5` → `intensita` (`sine.out`); t=`1` → `0` (`sine.in`)
- `pulsante.scale`: t=`0` → `1`; t=`0.5` → `scalaPressione` (`power2.out`); t=`1` → `1` (`power2.inOut`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power4.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "PLAY" | Testo del pulsante |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing del passaggio |
| `verso` | enum | "destra-sinistra" | Verso del passaggio (Bart: centro da destra verso sinistra) |
| `angolo` | number | 60 | Inclinazione della banda (° CSS: 90 = banda verticale, 60 = 30° di inclinazione) |
| `intensita` | number | 0.5 | Intensità al picco (0-1, Sweep Intensity 50) |
| `bandaInizio` | number | 40 | Inizio della banda (% del gradiente, largo il triplo del quadro) |
| `bandaFine` | number | 60 | Fine della banda (%) |
| `click` | boolean | true | Gesto di click: il pulsante scende in sincronia con il picco |
| `scalaPressione` | number | 0.8 | Scala alla pressione (Bart: 80%) |
| `luce` | color | "#fff1dc" | Colore della luce |
| `coloreA` | color | "#2a3f6b" | Scena: colore in alto |
| `coloreB` | color | "#10151f" | Scena: colore in basso |
| `coloreBottone` | color | "#e8a33d" | Colore del pulsante |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione (px) |
| `color` | color | "#1a1208" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Approssimazione di CC Light Sweep: gradiente lineare inclinato largo il 300% del quadro, sovrapposto con fusione screen; il centro si sposta con background-position (da un lato all'altro). Niente Light Reception composite né Edge Thickness: per il solo bordo c'è light-sweep-bordo, per il testo light-sweep-text.
- Valori di Bart: direzione 30° (e 0°), Sweep Intensity 50 con intensità iniziale 0, scala di pressione 80%. Larghezza della banda (40-60%), colore della luce, scena e pulsante sono valori stimati.
- Non espresso: il motion blur attivato sul livello e la sfumatura finale del Graph Editor oltre l'easing scelto. Il centro che parte esattamente fuori campo e la banda fissa all'inclinazione data (senza rotazione nel tempo).
- sfondoScena ha zIndex -1 (un elemento position:absolute coprirebbe il pulsante).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `light-sweep-passaggio`, `light-sweep-passaggio--sinistra-destra-verticale`, `light-sweep-passaggio--veloce-expo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/light-sweep-passaggio/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/light-sweep-passaggio/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/light-sweep-passaggio/previews/default/confronto.json)
- [confronto sinistra-destra-verticale](../library/techniques/light-sweep-passaggio/previews/sinistra-destra-verticale/confronto.json)
- [confronto veloce-expo](../library/techniques/light-sweep-passaggio/previews/veloce-expo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9936 · 7 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/light-sweep-passaggio/previews/default/foglio.jpg) · [sinistra-destra-verticale](../library/techniques/light-sweep-passaggio/previews/sinistra-destra-verticale/foglio.jpg) · [veloce-expo](../library/techniques/light-sweep-passaggio/previews/veloce-expo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
