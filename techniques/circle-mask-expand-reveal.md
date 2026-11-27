---
id: motion-078
slug: circle-mask-expand-reveal
name: Rivelazione con maschera circolare
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «circle-mask-expand-reveal»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["rivelazione","con","maschera","circolare","circle","mask","expand","reveal"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Rivelazione con maschera circolare

## Ricerca · rivelazione con maschera circolare circle mask expand reveal

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-078`, categoria transizione. Un cerchio mascherato si espande dal centro verso i bordi e rivela il contenuto (Mask Expansion o Mask Path di After Effects) con curva a picco a sinistra. Il cerchio finale supera la diagonale del quadro.

## 2. Obiettivo visivo
Un cerchio mascherato (anche invertito) si espande con Mask Expansion o Mask Path dal centro verso i bordi, rivelando il contenuto, con curva a picco a sinistra.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo lo sfondo: il cerchio ha raggio 0.
- Fine: Contenuto interamente visibile.

## 5. Riferimenti e provenienza
- How to Edit Premium UI Animations (Starbucks Edition)  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=Y_ySbQJ-kEE&t=22s (0:22–2:09)
- Complex 3D Edit Made Easy (bart-vfx) — https://www.youtube.com/watch?v=ZdTzeKZKWKI&t=258s (4:18–5:20)
- How to Make Documentary Editing Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=feVFs8OMfmg&t=175s (2:55–3:43)
- ChatGPT told me what to EDIT in only 15 minutes (bart-vfx) — https://www.youtube.com/watch?v=gqNfYCC_J7k&t=444s (7:24–7:44)
- 12 FPS for 3D Editing is Epic (Part 2 of Recreating Intro) (bart-vfx) — https://www.youtube.com/watch?v=m59_0u0J7Kc&t=287s (4:47–5:28)

In After Effects (dalla fonte):
- Strumento ellisse dal centro; posizione P con keyframe, spostare avanti e muovere verso l'alto; F9 e Easy Ease; Graph Editor con picco a sinistra
- Duplicare il layer circle in circle mask; Modes > Track Matte della tazza su circle mask
- Ellipse path convertito in Bezier path; penna sul punto superiore, estendere con Shift per rivelare la parte superiore della tazza
- Colore del cerchio di base con codice hex
- Solido rosso con cerchio ellittico al centro, poi Mask Expansion a keyframe
- Pixel aumentati per l'impatto; grafico con picco a sinistra, poi motion blur
- Creare un'ellisse con Shift, poi doppio click sulla maschera
- Keyframe su Mask Path, tornare indietro e comprimere la maschera, poi spostarla piu in basso
- Allineare i keyframe della maschera a quelli di posizione e applicare F9 e la stessa curva
- Ellisse sul livello come maschera

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `contenuto` (group, dentro `frame`)
- `fondo` (shape, dentro `contenuto`)
- `testo` (text, dentro `contenuto`)
- `angolo` (text, dentro `contenuto`)

## 7. Principio di animazione
Un cerchio mascherato (anche invertito) si espande con Mask Expansion o Mask Path dal centro verso i bordi, rivelando il contenuto, con curva a picco a sinistra.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `contenuto.clipCircle`: t=`0` → [`0`, `centroX`, `centroY`]; t=`1` → [`raggioFinale`, `centroX`, `centroY`] (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "REVEAL" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `raggioFinale` | number | 75 | Raggio finale del cerchio (% del riferimento: 75 copre gli angoli) |
| `centroX` | number | 50 | Centro X (%) |
| `centroY` | number | 50 | Centro Y (%) |
| `easing` | easing | "expo.out" | Easing |
| `colore1` | color | "#ff3b30" | Contenuto: colore 1 |
| `colore2` | color | "#ffcc00" | Contenuto: colore 2 |
| `color` | color | "#ffffff" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- clip-path: circle(r% at x% y%): il raggio è in % del riferimento sqrt((w²+h²)/2) ≈ 1553 px, quindi circa 71% copre l'angolo dal centro: il default 75 lascia margine.
- La variante invertita (cerchio che si apre dentro una copertura) non è modellata a parte.
- Il motion blur citato non è modellato. I punti Bézier (parte superiore della tazza) non sono modellati: la forma è sempre un cerchio.
- Il centro è parametrico: nel lotto è il centro del quadro o un punto più in basso.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `circle-mask-expand-reveal`, `circle-mask-expand-reveal--centro-basso`, `circle-mask-expand-reveal--lento`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/circle-mask-expand-reveal/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/circle-mask-expand-reveal/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto centro-basso](../library/techniques/circle-mask-expand-reveal/previews/centro-basso/confronto.json)
- [confronto default](../library/techniques/circle-mask-expand-reveal/previews/default/confronto.json)
- [confronto lento](../library/techniques/circle-mask-expand-reveal/previews/lento/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9950 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [centro-basso](../library/techniques/circle-mask-expand-reveal/previews/centro-basso/foglio.jpg) · [default](../library/techniques/circle-mask-expand-reveal/previews/default/foglio.jpg) · [lento](../library/techniques/circle-mask-expand-reveal/previews/lento/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
