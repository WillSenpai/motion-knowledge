---
id: motion-052
slug: card-3d-entrata-sfasata
name: Card 3D con keyframe di posizione sfasati
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 6 video (voce di catalogo «card-3d-entrata-sfasata»)"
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
keywords: ["card","con","keyframe","posizione","sfasati","entrata","sfasata","3d"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Card 3D con keyframe di posizione sfasati

## Ricerca · card con keyframe posizione sfasati entrata sfasata 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-052`, categoria 3d. Quattro copie di una card (banconote, loghi, fogli, polaroid) partono sovrapposte al centro e si aprono a ventaglio in direzioni diverse: posizione, rotazione Z/Y e profondità hanno keyframe sfasati, ogni copia entra in un momento diverso e crea una scia. Livelli 3D con keyframe di Position e Rotation in After Effects.

## 2. Obiettivo visivo
Più copie di un elemento (banconote, loghi, fogli, polaroid, icone) partono sovrapposte e si aprono in direzioni diverse con keyframe di posizione e rotazione sfasati, anche invertiti; ogni copia entra in un momento diverso e crea una scia o un ventaglio.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Una sola pila: le quattro copie coincidono al centro (solo la prima visibile).
- Fine: Le quattro copie aperte a ventaglio: direzioni, rotazioni e profondità diverse, ognuna arrivata con il proprio ritardo.

## 5. Riferimenti e provenienza
- Steal that Viral 3D Editing Technique (bart-vfx) — https://www.youtube.com/watch?v=490urb9DaxU&t=596s (9:56–11:26)
- How I Edited 3D Smooth Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=8GgQYioIewc&t=348s (5:48–7:22)
- Documentary Editing + 3D is Insane! | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=ACz18GHdbjI&t=253s (4:13–5:59)
- How to actually make eye-catching 3D Scenes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=I5_TTAhPrxI&t=535s (8:55–10:35)
- Steal My Editing Workflow (bart-vfx) — https://www.youtube.com/watch?v=ghKIjJfIGyo&t=392s (6:32–8:41)
- BartVFX creates 3D Animation (bart-vfx) — https://www.youtube.com/watch?v=o99OBn458K0&t=128s (2:08–2:55)

In After Effects (dalla fonte):
- Selezionare due livelli banconota e Ctrl+Shift+D per averne quattro
- Attivare 3D sulle copie, espandere i keyframe all'inizio e spostarle
- Keyframe di position con P per spostare le banconote dietro la camera e poi in avanti
- Offset dei keyframe per allinearli alla fine della transizione, poi Z per avvicinare alla camera
- Mascherare il logo, ridimensionarlo e precomporlo
- Attivare il 3D sui loghi e posizionarli dietro il numero 50 con la Z
- Creare keyframe di posizione (P) per ciascun logo, facendoli esplodere in direzioni diverse
- Selezionare i keyframe e usare un grafico a picco
- Allontanare la camera con Position se i loghi sono troppo vicini
- Selezionare tutti e quattro i fogli incluso lo sfondo e creare keyframe di posizione e di Z rotation con Shift+R

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `ventaglio` (group, dentro `frame`)
- `card1` (shape, dentro `ventaglio`)
- `valore1` (text, dentro `card1`)
- `card2` (shape, dentro `ventaglio`)
- `valore2` (text, dentro `card2`)
- `card3` (shape, dentro `ventaglio`)
- `valore3` (text, dentro `card3`)
- `card4` (shape, dentro `ventaglio`)
- `valore4` (text, dentro `card4`)

## 7. Principio di animazione
Più copie di un elemento (banconote, loghi, fogli, polaroid, icone) partono sovrapposte e si aprono in direzioni diverse con keyframe di posizione e rotazione sfasati, anche invertiti; ogni copia entra in un momento diverso e crea una scia o un ventaglio.

## 8. Scomposizione temporale
Default: 48 fotogrammi a 30 fps (0-47).

## 9. Keyframe e trasformazioni
- `card1.translate`: t=`0` → [`0`, `0`]; t=`1` → [`distanza`, `distanza`] (`easing`)
- `card1.rotate`: t=`0` → `0`; t=`1` → `angolo` (`easing`)
- `card1.rotateY`: t=`0` → `0`; t=`1` → `angoloY` (`easing`)
- `card1.translateZ`: t=`0` → `0`; t=`1` → `profondita` (`easing`)
- `card1.opacity`: t=`0` → `0`; t=`sfasamento` → `1` (`power2.out`)
- `card2.translate`: t=`0` → [`0`, `0`]; t=`sfasamento` → [`0`, `0`]; t=`1` → [`distanza`, `distanza`] (`easing`)
- `card2.rotate`: t=`0` → `0`; t=`sfasamento` → `0`; t=`1` → `angolo` (`easing`)
- `card2.rotateY`: t=`0` → `0`; t=`sfasamento` → `0`; t=`1` → `angoloY` (`easing`)
- `card2.translateZ`: t=`0` → `1`; t=`sfasamento` → `1`; t=`1` → `profondita` (`easing`)
- `card2.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`)
- `card3.translate`: t=`0` → [`0`, `0`]; t=`sfasamento` → [`0`, `0`]; t=`1` → [`distanza`, `distanza`] (`easing`)
- `card3.rotate`: t=`0` → `0`; t=`sfasamento` → `0`; t=`1` → `angolo` (`easing`)
- `card3.rotateY`: t=`0` → `0`; t=`sfasamento` → `0`; t=`1` → `angoloY` (`easing`)
- `card3.translateZ`: t=`0` → `2`; t=`sfasamento` → `2`; t=`1` → `profondita` (`easing`)
- `card3.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`)
- `card4.translate`: t=`0` → [`0`, `0`]; t=`sfasamento` → [`0`, `0`]; t=`1` → [`distanza`, `distanza`] (`easing`)
- `card4.rotate`: t=`0` → `0`; t=`sfasamento` → `0`; t=`1` → `angolo` (`easing`)
- `card4.rotateY`: t=`0` → `0`; t=`sfasamento` → `0`; t=`1` → `angoloY` (`easing`)
- `card4.translateZ`: t=`0` → `3`; t=`sfasamento` → `3`; t=`1` → `profondita` (`easing`)
- `card4.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "50" | Testo |
| `durationInFrames` | integer | 48 | Durata (fotogrammi) |
| `prospettiva` | number | 1400 | Prospettiva (distanza della camera, px) |
| `distanza` | number | 380 | Distanza finale di ogni copia (px) |
| `angolo` | number | 25 | Rotazione Z finale (°, segni alternati) |
| `angoloY` | number | 20 | Rotazione Y finale (°, segni alternati) |
| `profondita` | number | 300 | Spostamento in Z finale (px: le copie vanno avanti e indietro) |
| `sfasamento` | number | 0.12 | Sfasamento tra le copie (frazione della durata) |
| `easing` | easing | "expo.out" | Easing dell'apertura |
| `larghezzaCard` | number | 520 | Larghezza card (px) |
| `altezzaCard` | number | 260 | Altezza card (px) |
| `raggio` | number | 24 | Raggio degli angoli (px) |
| `colore1` | color | "#2e7d4f" | Colore copia 1 |
| `colore2` | color | "#3f9a62" | Colore copia 2 |
| `colore3` | color | "#1f6b43" | Colore copia 3 |
| `colore4` | color | "#52b27a" | Colore copia 4 |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 130 | Dimensione (px) |
| `background` | color | "#14110f" | Sfondo |

## 13. Limitazioni tecniche
- Prospettiva CSS sul quadro al posto della camera di After Effects; tutte e quattro le copie usano gli stessi keyframe con direzioni, segni di rotazione e profondità diversi (parametri comuni: distanza, angolo, angoloY, profondita).
- Il tutorial dà solo il numero di copie (4). Direzioni, angoli (25° Z, 20° Y), distanza (380 px), profondità (300 px) e sfasamento (12% della durata) sono stimati.
- Le copie hanno Z iniziale 0-3 px per evitare piani coincidenti; il testo di ogni card è lo stesso parametro. Per loghi o polaroid sostituire la card con altri elementi con le stesse tracce.
- Con durate molto brevi due keyframe possono cadere sullo stesso fotogramma: lo sfasamento è in frazione della durata.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `card-3d-entrata-sfasata`, `card-3d-entrata-sfasata--ampio`, `card-3d-entrata-sfasata--stretto`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/card-3d-entrata-sfasata/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/card-3d-entrata-sfasata/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto ampio](../library/techniques/card-3d-entrata-sfasata/previews/ampio/confronto.json)
- [confronto default](../library/techniques/card-3d-entrata-sfasata/previews/default/confronto.json)
- [confronto stretto](../library/techniques/card-3d-entrata-sfasata/previews/stretto/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9994 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [ampio](../library/techniques/card-3d-entrata-sfasata/previews/ampio/foglio.jpg) · [default](../library/techniques/card-3d-entrata-sfasata/previews/default/foglio.jpg) · [stretto](../library/techniques/card-3d-entrata-sfasata/previews/stretto/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
