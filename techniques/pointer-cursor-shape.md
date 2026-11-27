---
id: motion-118
slug: pointer-cursor-shape
name: Forma del cursore a freccia
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «pointer-cursor-shape»)"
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
keywords: ["forma","del","cursore","freccia","pointer","cursor","shape"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Forma del cursore a freccia

## Ricerca · forma del cursore freccia pointer cursor shape

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-118`, categoria ui. Puntatore a freccia: un triangolo con tre punti e angoli arrotondati, riempimento bianco, contorno scuro sottile e ombra morbida (poca distanza, molta sfumatura), scala di circa 75%. Il puntatore compare con un piccolo pop. In After Effects: Star tool, Convert to Bezier Path, Round Corners 5, Drop Shadow.

## 2. Obiettivo visivo
Un triangolo da Star tool (rotazione 180) viene convertito in Bezier, ridotto di punti e arrotondato: puntatore bianco con contorno scuro sottile e ombra morbida, scala circa 75%.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Puntatore invisibile (scala 0).
- Fine: Puntatore bianco con contorno scuro e ombra morbida, scala `scala`.

## 5. Riferimenti e provenienza
- Banger Animation Step by Step | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=EGbdyIUKCgk&t=248s (4:08–5:13)
- Steal that Interactive UI Animation! (bart-vfx) — https://www.youtube.com/watch?v=PInsfrmov2s&t=289s (4:49–5:52)
- Your Edits need that Trending UI style (bart-vfx) — https://www.youtube.com/watch?v=dxObKpp2_3o&t=214s (3:34–4:37)

In After Effects (dalla fonte):
- Star tool per un triangolo, Rotation 180
- Right click sul Polystar Path > Convert to Bezier Path
- Eliminare punti con il tool G e trasformare con Ctrl+T
- Add > Round Corners = 40
- Drop Shadow con distance ridotta e softness aumentata
- Creare una stella (poligono) tenendo Shift e rinominare il livello pointer.
- Impostare la rotazione a 180.
- Click destro sul percorso, Convert to Bezier Path, eliminare due punti e alzare il terzo.
- Aggiungere Round Corners nei contenuti con raggio circa 5.
- Attivare il fill bianco e impostare lo stroke quasi nero con larghezza ridotta.

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `puntatore` (svg, dentro `frame`)
- `sagoma` (path, dentro `puntatore`)

## 7. Principio di animazione
Un triangolo da Star tool (rotazione 180) viene convertito in Bezier, ridotto di punti e arrotondato: puntatore bianco con contorno scuro sottile e ombra morbida, scala circa 75%.

## 8. Scomposizione temporale
Default: 24 fotogrammi a 30 fps (0-23).

## 9. Keyframe e trasformazioni
- `puntatore.scale`: t=`0` → `0`; t=`1` → `scala` (`easing`)
- `puntatore.opacity`: t=`0` → `0`; t=`0.2` → `1` (`power2.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: back.out(1.4) (alternative: expo.out, power4.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 24 | Durata (fotogrammi) |
| `scala` | number | 0.75 | Scala finale (Bart: circa 75%) |
| `coloreCursore` | color | "#ffffff" | Colore del riempimento |
| `coloreBordo` | color | "#1a1a1a" | Colore del contorno (quasi nero) |
| `spessoreBordo` | number | 2.5 | Spessore del contorno (unità del disegno) |
| `ombraDistanza` | number | 5 | Distanza dell'ombra (px) |
| `ombraSfocatura` | number | 12 | Morbidezza dell'ombra (px) |
| `dimensione` | number | 480 | Dimensione del disegno prima della scala (px) |
| `easing` | easing | "back.out(1.4)" | Easing del pop |
| `background` | color | "#3b4a6b" | Sfondo |

## 13. Limitazioni tecniche
- Triangolo a tre punti, già ruotato come il puntatore finale (il Rotation 180 del Star tool è incorporato nel disegno).
- Round Corners 5 di After Effects è reso con strokeLinejoin round sul contorno: gli angoli del riempimento restano appuntiti sotto lo spessore del contorno. Approssimazione dichiarata.
- Scala 75% dal video; spessore del contorno, distanza e morbidezza dell'ombra, colori e dimensione sono stimati.
- Per il movimento del cursore usare pointer-cursor-move.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `pointer-cursor-shape`, `pointer-cursor-shape--grande-piatto`, `pointer-cursor-shape--ombra-profonda`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/pointer-cursor-shape/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/pointer-cursor-shape/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/pointer-cursor-shape/previews/default/confronto.json)
- [confronto grande-piatto](../library/techniques/pointer-cursor-shape/previews/grande-piatto/confronto.json)
- [confronto ombra-profonda](../library/techniques/pointer-cursor-shape/previews/ombra-profonda/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9997 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/pointer-cursor-shape/previews/default/foglio.jpg) · [grande-piatto](../library/techniques/pointer-cursor-shape/previews/grande-piatto/foglio.jpg) · [ombra-profonda](../library/techniques/pointer-cursor-shape/previews/ombra-profonda/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
