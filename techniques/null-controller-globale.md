---
id: motion-068
slug: null-controller-globale
name: Null controller globale per muovere tutto
category: flusso-di-lavoro
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «null-controller-globale»)"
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
keywords: ["null","controller","globale","per","muovere","tutto"]
tags: [motion-design, after-effects-inspired, flusso-di-lavoro]
generated_by: genera-note
updated: 2026-11-27
---
# Null controller globale per muovere tutto

## Ricerca · null controller globale per muovere tutto

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-068`, categoria flusso-di-lavoro. Tutti i livelli (tre card e un testo) sono figli di un unico null controller; lo sfondo resta fuori. Spostare, scalare (fino a 140%) e inclinare leggermente il null muove l'intera composizione in blocco: drift verso l'alto con picco a sinistra, rotazione che passa per un valore negativo al centro e torna a zero, senza che i livelli si intersechino.

## 2. Obiettivo visivo
Tutti i livelli sono parentati a un null unico: spostarlo, scalarlo (140%) o ruotarlo leggermente muove l'intera composizione in blocco con easing (drift lento, bounce, tilt), senza intersezioni tra i livelli.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Composizione intera al centro, scala 100%, senza rotazione.
- Fine: Composizione intera spostata in alto di 140 px e ingrandita al 140%, rotazione tornata a 0.

## 5. Riferimenti e provenienza
- Slow It Down (3D Editing) (bart-vfx) — https://www.youtube.com/watch?v=H5rGPLmVjhs&t=141s (2:21–2:46)
- How to create Glass Effect in Apple Style (bart-vfx) — https://www.youtube.com/watch?v=Pcpr6hhqB_M&t=284s (4:44–5:32)
- Learn Apple Style Motion Graphics in 20 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=cpQzSKuEAkM&t=1166s (19:26–20:27)
- How to Make Documentary Editing Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=feVFs8OMfmg&t=269s (4:29–5:36)
- How to make iMessage Text Bubble Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=gr-znnBnhpk&t=1149s (19:09–19:53)

In After Effects (dalla fonte):
- Nuovo null, selezione dei livelli e parent al null
- Conversione in 3D e scala del null a 140
- Creare un null chiamato bin controller e parentarvi i livelli del cestino (escludendo quelli disattivati).
- Creare un keyframe di Position e spostarlo verso l'alto in un secondo momento.
- Selezionare i keyframe, F9, Graph Editor, picco a sinistra.
- Tenere il cestino al centro perché la luce è posizionata lì.
- Creare un null all one e parentarvi tutti i livelli non ancora collegati, tranne lo sfondo
- Tasto R per i keyframe di Rotation
- Espressione presa da una fonte esterna, applicata con Alt+click
- Keyframe centrale con rotazione negativa

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `sfondoFisso` (shape, dentro `frame`)
- `controller` (group, dentro `frame`)
- `card1` (shape, dentro `controller`)
- `card2` (shape, dentro `controller`)
- `testo` (text, dentro `controller`)
- `card3` (shape, dentro `controller`)

## 7. Principio di animazione
Tutti i livelli sono parentati a un null unico: spostarlo, scalarlo (140%) o ruotarlo leggermente muove l'intera composizione in blocco con easing (drift lento, bounce, tilt), senza intersezioni tra i livelli.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `controller.translate`: t=`0` → [`0`, `0`]; t=`1` → [`0`, `spostamento`] (`easingDrift`)
- `controller.scale`: t=`0` → `1`; t=`1` → `scala` (`easing`)
- `controller.rotate`: t=`0` → `0`; t=`0.5` → `rotazioneCentro` (`easing`); t=`1` → `0` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power3.inOut)
- `easingDrift`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "ALL" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `spostamento` | number | 140 | Spostamento verso l'alto (px) |
| `scala` | number | 1.4 | Scala finale del controller (Bart: 140%) |
| `rotazioneCentro` | number | -3 | Rotazione al keyframe centrale (gradi, negativa) |
| `easing` | easing | "power2.inOut" | Easing di scala e rotazione |
| `easingDrift` | easing | "expo.out" | Easing dello spostamento (picco a sinistra) |
| `coloreCard1` | color | "#ff4d6d" | Card 1 |
| `coloreCard2` | color | "#ffb347" | Card 2 |
| `coloreCard3` | color | "#4dc3ff" | Card 3 |
| `sfondoA` | color | "#241a3d" | Sfondo (fuori dal controller): colore in alto |
| `sfondoB` | color | "#0b0909" | Sfondo (fuori dal controller): colore in basso |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Colore del quadro |

## 13. Limitazioni tecniche
- Il controller è un gruppo (null object): tutti i figli seguono lo spostamento, la scala e la rotazione. Lo sfondo, come nel tutorial («tranne lo sfondo»), è fuori dal gruppo e non si muove.
- Valori di Bart: scala 140% (detta, spesso «leggero» in altre fonti), keyframe centrale di rotazione negativo, picco a sinistra sul movimento. Stimati: spostamento 140 px, rotazione -3°, dimensioni e colori delle card, il testo.
- A scala 1,4 le card da 700 px diventano 980 px e restano nel quadro; per scale più alte ridurre la larghezza delle card.
- Motion blur (shutter angle 100, phase -50) e l'espressione esterna applicata con Alt+clic non sono modellati. Il bounce si ottiene impostando easingDrift su spring(0.5) o back.out(1.5).
- sfondoFisso ha zIndex -1: un elemento position:absolute coprirebbe i fratelli non posizionati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `null-controller-globale`, `null-controller-globale--bounce-e-tilt`, `null-controller-globale--drift-lieve`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/null-controller-globale/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/null-controller-globale/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto bounce-e-tilt](../library/techniques/null-controller-globale/previews/bounce-e-tilt/confronto.json)
- [confronto default](../library/techniques/null-controller-globale/previews/default/confronto.json)
- [confronto drift-lieve](../library/techniques/null-controller-globale/previews/drift-lieve/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9948 · 3 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori; SSIM sotto soglia per antialiasing e grana) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [bounce-e-tilt](../library/techniques/null-controller-globale/previews/bounce-e-tilt/foglio.jpg) · [default](../library/techniques/null-controller-globale/previews/default/foglio.jpg) · [drift-lieve](../library/techniques/null-controller-globale/previews/drift-lieve/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
