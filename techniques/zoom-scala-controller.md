---
id: motion-028
slug: zoom-scala-controller
name: Zoom Scala Controller
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 10 video (voce di catalogo «zoom-scala-controller»)"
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
keywords: ["zoom","con","scala","adjustment","layer","null","controller"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Zoom Scala Controller

## Ricerca · zoom con scala adjustment layer null controller

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-028`, categoria effetto. Zoom in o zoom out dell'intera scena con un controller (adjustment layer con Transform o null master): la scala passa tra 1 e un valore maggiore con una curva a picco a sinistra (scatto rapido e frenata, easy ease con Graph Editor a L). Un leggero blur di movimento, più forte all'inizio, accompagna lo scatto.

## 2. Obiettivo visivo
Un adjustment layer con Transform o un null master anima la scala (zoom in o out) con easy ease e picco ripido a sinistra o al centro: scatto iniziale rapido e frenata. Spesso accompagna una transizione o la chiusura della scena, con motion blur.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena alla scala di partenza (1 per lo zoom in, scala per lo zoom out), con il blur di movimento.
- Fine: Scena alla scala di arrivo, nitida.

## 5. Riferimenti e provenienza
- Animation That Works for You Forever | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=5nX_ru8QBqA&t=676s (11:16–11:39)
- Perfect Transition for 3D Editing (bart-vfx) — https://www.youtube.com/watch?v=6LUWine037A&t=140s (2:20–2:42)
- Make Them Watch (3 Editing Tips) (bart-vfx) — https://www.youtube.com/watch?v=UCd-IDwv5tg&t=186s (3:06–3:28)
- Graphs Explained (Key to Smooth Edits) (bart-vfx) — https://www.youtube.com/watch?v=XUhVorNjIGE&t=216s (3:36–4:47)
- How to actually make Trending UI Animations in After Effects! (bart-vfx) — https://www.youtube.com/watch?v=YXOSnWXWo_I&t=412s (6:52–7:34)
- You need these seamless transition for UI Animations (bart-vfx) — https://www.youtube.com/watch?v=YyWOrPP9plg&t=560s (9:20–11:20)

In After Effects (dalla fonte):
- Motion blur attivato su tutti i layer
- Velocità del movimento accelerata leggermente
- Effetto di zoom out applicato all'animazione finale
- Applicare un effetto zoom in in ingresso alla seconda scena, subito dopo il punto di transizione
- Nuovo adjustment layer, effetto Transform, keyframe di scala all'inizio della clip
- Sposta avanti nel tempo e aumenta il valore di scala; seleziona i keyframe, F9, Graph Editor con picco a sinistra e keyframe distanziati
- Variante zoom out: elimina i keyframe, crea un keyframe di scala più avanti, poi all'inizio imposta la scala a 115; seleziona entrambi, F9, picco a sinistra
- Premere S per la scala, creare un keyframe all'inizio del layer e uno piu avanti con scala maggiore
- Selezionare i due keyframe e applicare Easy Ease
- Nel Graph Editor creare un picco molto netto a sinistra (forma di L) per lo zoom in

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `controller` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `controller`)
- `cardAlta` (shape, dentro `controller`)
- `testo` (text, dentro `controller`)
- `cardBassa` (shape, dentro `controller`)

## 7. Principio di animazione
Un adjustment layer con Transform o un null master anima la scala (zoom in o out) con easy ease e picco ripido a sinistra o al centro: scatto iniziale rapido e frenata. Spesso accompagna una transizione o la chiusura della scena, con motion blur.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `controller.scale`: t=`0` → `direzione` (per opzione); t=`1` → `direzione` (per opzione) (`easing`)
- `controller.blur`: t=`0` → `sfocaturaMovimento`; t=`1` → `0` (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "ZOOM" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `direzione` | enum | "zoom-in" | Direzione dello zoom |
| `scala` | number | 1.15 | Scala dello zoom (Bart: zoom out da 115) |
| `easing` | easing | "expo.out" | Easing (picco a sinistra) |
| `sfocaturaMovimento` | number | 3 | Blur di movimento all'inizio dello scatto (px, 0 = nessuno) |
| `coloreA` | color | "#6a3df0" | Scena: colore in alto |
| `coloreB` | color | "#1b1140" | Scena: colore in basso |
| `coloreCard` | color | "#ffb347" | Colore delle card ai bordi |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Le card in alto e in basso sono contenuto dimostrativo ai bordi: con lo zoom si vedono uscire dal quadro.
- Il motion blur di After Effects (direzionale, legato alla velocità) è approssimato da un blur isotropico che parte da sfocaturaMovimento e scende a 0 con la stessa curva; con 0 non c'è.
- Valore di Bart: scala 115 per lo zoom out. La stessa scala è usata per lo zoom in (stimata). Un movimento più sottile si ottiene con scala vicina a 1 e easing meno ripido (power3.out o power2.inOut).
- sfondoScena ha zIndex -1: un elemento position:absolute coprirebbe card e testo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `zoom-scala-controller`, `zoom-scala-controller--sottile`, `zoom-scala-controller--zoom-out`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/zoom-scala-controller/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/zoom-scala-controller/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/zoom-scala-controller/previews/default/confronto.json)
- [confronto sottile](../library/techniques/zoom-scala-controller/previews/sottile/confronto.json)
- [confronto zoom-out](../library/techniques/zoom-scala-controller/previews/zoom-out/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9932 · 8 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/zoom-scala-controller/previews/default/foglio.jpg) · [sottile](../library/techniques/zoom-scala-controller/previews/sottile/foglio.jpg) · [zoom-out](../library/techniques/zoom-scala-controller/previews/zoom-out/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
