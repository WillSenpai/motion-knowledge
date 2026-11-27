---
id: motion-020
slug: shape-path-morph
name: Shape Path Morph
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «shape-path-morph»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["cerchio","forma","forme","interpolazione","morph","path","quadrato","shape","tra","tracciato","trasformazione","triangolo","vertici"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Shape Path Morph

## Ricerca · cerchio forma forme interpolazione morph path quadrato shape tra tracciato trasformazione triangolo vertici

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-020`, categoria forma. Una forma si trasforma in un'altra interpolando i vertici del tracciato (cerchio, quadrato, triangolo). In After Effects: il keyframe del Path di una forma viene copiato sull'altra e i vertici si interpolano. I tracciati hanno la stessa struttura (4 curve).

## 2. Obiettivo visivo
Il keyframe del path di una forma viene copiato sull'altra (cerchio, rettangolo, triangolo, fumetto) e i vertici si interpolano; il vertice più grande va impostato come primo punto in entrambe per evitare torsioni.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Forma di partenza.
- Fine: Forma di arrivo.

## 5. Riferimenti e provenienza
- I created Apple Style Simple Animation (bart-vfx) — https://www.youtube.com/watch?v=8FdBtDnKlkg&t=30s (0:30–1:51)
- How to make Trending UI Animations in After Effects (bart-vfx) — https://www.youtube.com/watch?v=8xRhfmUNeRU&t=815s (13:35–14:59)
- That Text Bubble Animation will Save You Hours  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=IsViVfqfEkc&t=73s (1:13–3:06)
- How to actually Morph Shapes for UI Animations (bart-vfx) — https://www.youtube.com/watch?v=V3kmfAcidbg&t=108s (1:48–2:34)

In After Effects (dalla fonte):
- Ellisse con Shift per ottenere un cerchio perfetto
- Contents > Ellipse: Convert to Bezier Path
- Rettangolo centrato: Convert to Bezier Path
- Keyframe sul path del cerchio, poi incollare il keyframe copiato dal path del rettangolo
- Transform > Position: keyframe al centro del movimento
- Selezionare i keyframe, F9, Graph Editor: picco al centro
- Keyframe Assistant > Time-Reverse Keyframes sui keyframe del path
- Posizione della forma: F9, Graph Editor, picco a sinistra, poi sistemare il timing
- Creare un cerchio con la stessa dimensione del triangolo, convertirlo in Bezier path
- Creare un keyframe sul path del triangolo e copiare il keyframe del cerchio nel path

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `svg` (svg, dentro `frame`)
- `forma` (path, dentro `svg`)

## 7. Principio di animazione
Il keyframe del path di una forma viene copiato sull'altra (cerchio, rettangolo, triangolo, fumetto) e i vertici si interpolano; il vertice più grande va impostato come primo punto in entrambe per evitare torsioni.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `forma.d`: t=`0` → `da` (per opzione); t=`1` → `a` (per opzione) (`easing`)

## 10. Curve di easing
- `easing`: power3.inOut (alternative: expo.inOut, spring(0.8), back.out(1.4)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `da` | enum | "cerchio" | Forma di partenza |
| `a` | enum | "quadrato" | Forma di arrivo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power3.inOut" | Easing del morph |
| `color` | color | "#d97757" | Colore della forma |
| `size` | number | 640 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- I due tracciati devono avere gli stessi comandi e lo stesso numero di punti: si aggiunge una forma aggiungendo un tracciato di 4 curve a FORME.
- Triangolo con un vertice degenere (quarta curva a lunghezza zero) per avere la stessa struttura del cerchio.
- In HyperFrames usa il campionatore (hf-seek): GSAP non interpola i tracciati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `shape-path-morph`, `shape-path-morph--molla`, `shape-path-morph--quadrato-triangolo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/shape-path-morph/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/shape-path-morph/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/shape-path-morph/previews/default/confronto.json)
- [confronto molla](../library/techniques/shape-path-morph/previews/molla/confronto.json)
- [confronto quadrato-triangolo](../library/techniques/shape-path-morph/previews/quadrato-triangolo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (foglio quadrato-triangolo: passaggio fluido, identico nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/shape-path-morph/previews/default/foglio.jpg) · [molla](../library/techniques/shape-path-morph/previews/molla/foglio.jpg) · [quadrato-triangolo](../library/techniques/shape-path-morph/previews/quadrato-triangolo/foglio.jpg)

## 19. Problemi noti
- I tracciati devono avere la stessa struttura.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
