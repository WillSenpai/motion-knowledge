---
id: motion-100
slug: camera-loop-ripartenza
name: Movimento di camera in loop
category: camera
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «camera-loop-ripartenza»)"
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
keywords: ["movimento","camera","loop","ripartenza"]
tags: [motion-design, after-effects-inspired, camera]
generated_by: genera-note
updated: 2026-11-27
---
# Movimento di camera in loop

## Ricerca · movimento camera loop ripartenza

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-100`, categoria camera. Il movimento di camera (corsa verso il basso con zoom-out al centro) torna esattamente alla posizione e alla scala iniziali nell'ultimo fotogramma: l'ultimo cam control, duplicato e parentato ai precedenti, annulla il percorso, così la fine si ricollega all'inizio e l'animazione si ripete senza salto.

## 2. Obiettivo visivo
Un ultimo cam control duplicato, parentato ai precedenti, riporta la camera (uscita verso il basso o zoom-out finale con picco al centro) sulla posizione iniziale, così la fine si ricollega all'inizio e l'animazione può ripetersi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Camera nella posizione iniziale.
- Fine: Camera di nuovo nella posizione e scala iniziali: fotogramma finale identico al primo (loop).

## 5. Riferimenti e provenienza
- I made After Effects AD and showed you how (Full Tutorial) (bart-vfx) — https://www.youtube.com/watch?v=hG32mk5VVp4&t=741s (12:21–12:42)
- Creating UI Animation that feels 3D (bart-vfx) — https://www.youtube.com/watch?v=jczP2euorYc&t=735s (12:15–12:35)
- Master 3D Editing Under 20 Minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=sebd9Y_g3g4&t=1046s (17:26–17:46)

In After Effects (dalla fonte):
- Keyframe di Position sul controller e spostamento verso il basso in Y
- Graph Editor in modalita Speed con picco al centro, esteso e accelerato alla fine
- Duplicato di 'cam control 1', ultimo keyframe eliminato
- Keyframe al centro; parent di 1 a 2
- Mid-graph, spostamento più in basso per compensare il movimento della penna
- Loop verificato con anteprima
- Ctrl+D su cam control 2, U, eliminare l'ultimo keyframe, parentare 2 a 3
- Grafico a picco nel centro, spostare avanti per il loop

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `camera` (group, dentro `frame`)
- `testo` (text, dentro `camera`)
- `cerchio` (shape, dentro `camera`)
- `barra` (shape, dentro `camera`)

## 7. Principio di animazione
Un ultimo cam control duplicato, parentato ai precedenti, riporta la camera (uscita verso il basso o zoom-out finale con picco al centro) sulla posizione iniziale, così la fine si ricollega all'inizio e l'animazione può ripetersi.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `camera.translate`: t=`0` → [`0`, `0`]; t=`0.5` → [`0`, `distanza`] (`easing`); t=`1` → [`0`, `0`] (`easing`)
- `camera.scale`: t=`0` → `1`; t=`0.5` → `scalaPicco` (`easing`); t=`1` → `1` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LOOP" | Testo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing |
| `distanza` | number | 420 | Corsa della camera verso il basso (px; il contenuto sale) |
| `scalaPicco` | number | 0.85 | Scala della camera al picco (1 = nessuno zoom) |
| `colorAccento` | color | "#ff5a3c" | Colore degli elementi |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 260 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- La camera è un gruppo (Null di After Effects) che trasla e scala tutti i figli; andata e ritorno sono due segmenti con easing power2.inOut. La fonte descrive un grafico di velocità a picco al centro e keyframe spostati a mano: qui la velocità si azzera al picco di spostamento (stima, nessun valore citato).
- Per il loop perfetto il primo e l'ultimo fotogramma coincidono: una durata D occupa 0..D-1 e il ciclo successivo riparte da 0 (un fotogramma ripetuto nel passaggio, come in After Effects con i keyframe finali uguali).
- Corsa 420 px, scala al picco 0.85 e posizioni degli elementi sono dimostrativi (stimati: la fonte non cita valori). L'uscita verso il basso e lo zoom-out sono riportati nello stesso percorso.
- Non modellati i parent in cascata tra cam control: è un solo gruppo con keyframe composti.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `camera-loop-ripartenza`, `camera-loop-ripartenza--lento`, `camera-loop-ripartenza--zoom-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/camera-loop-ripartenza/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/camera-loop-ripartenza/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/camera-loop-ripartenza/previews/default/confronto.json)
- [confronto lento](../library/techniques/camera-loop-ripartenza/previews/lento/confronto.json)
- [confronto zoom-forte](../library/techniques/camera-loop-ripartenza/previews/zoom-forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9976 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/camera-loop-ripartenza/previews/default/foglio.jpg) · [lento](../library/techniques/camera-loop-ripartenza/previews/lento/foglio.jpg) · [zoom-forte](../library/techniques/camera-loop-ripartenza/previews/zoom-forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
