---
id: motion-151
slug: bezier-modeled-shape
name: Forme modellate con punti Bezier
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «bezier-modeled-shape»)"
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
keywords: ["forme","modellate","con","punti","bezier","modeled","shape"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Forme modellate con punti Bezier

## Ricerca · forme modellate con punti bezier modeled shape

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-151`, categoria forma. Una sagoma semplice (triangolo o rettangolo) viene modellata spostando i suoi punti fino a diventare la freccia del navigatore o il cestino. In After Effects: Convert to Bezier Path, elimina e sposta punti, Round Corners. Qui il tracciato interpola i vertici dalla forma di partenza a quella modellata (stessa struttura: 4 punti).

## 2. Obiettivo visivo
Un triangolo o rettangolo arrotondato viene convertito in Bezier e si eliminano o spostano punti e lati per ottenere sagome come la freccia navigatore o il cestino.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Sagoma di partenza: triangolo o rettangolo.
- Fine: Sagoma modellata: freccia a 4 punti con tacca, oppure cestino rastremato.

## 5. Riferimenti e provenienza
- How to make Trending UI Animations in After Effects (bart-vfx) — https://www.youtube.com/watch?v=8xRhfmUNeRU&t=46s (0:46–2:14)
- How to create Glass Effect in Apple Style (bart-vfx) — https://www.youtube.com/watch?v=Pcpr6hhqB_M&t=65s (1:05–1:47)

In After Effects (dalla fonte):
- Creare un triangolo con lo Star Tool tenendo premuto Shift e ridurre i punti a 3
- Impostare la rotazione a 180 e ricentrare il punto di ancoraggio
- Aprire Contents > Polystar 1 e convertire il path in Bezier path
- Eliminare i due punti superiori e spostare il punto inferiore piu' in alto
- Aggiungere l'effetto Round Corners con Radius a 15
- Creare un rounded rectangle, ridurne dimensione e roundness.
- Click destro sul livello, Convert to Bezier Path.
- Eliminare punti e stringere con Ctrl+T e Ctrl+Shift per modellare la sagoma del cestino.
- Duplicare il livello e rinominarlo outside bin: selezionare il punto inferiore e portarlo più in basso, poi spostare i punti laterali verso il centro con G.

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `svg` (svg, dentro `frame`)
- `sagoma` (path, dentro `svg`)

## 7. Principio di animazione
Un triangolo o rettangolo arrotondato viene convertito in Bezier e si eliminano o spostano punti e lati per ottenere sagome come la freccia navigatore o il cestino.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `sagoma.d`: t=`0` → `forma` (per opzione); t=`1` → `forma` (per opzione) (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, expo.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `forma` | enum | "freccia-navigatore" | Sagoma |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing della modellazione |
| `colore` | color | "#ffffff" | Colore |
| `raggio` | number | 15 | Raggio degli angoli (px; Round Corners del video: 15) |
| `dimensione` | number | 560 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il morph richiede la stessa struttura: tutte le sagome hanno 4 punti con i soli comandi M, L, Z.
- Gli angoli arrotondati sono un tratto dello stesso colore con giunzione tonda (spessore = 2 × raggio): la sagoma si ingrandisce di «raggio» px per lato, diverso da Round Corners.
- Il cestino è un corpo rastremato senza coperchio né maniglia (il video ne rifinisce i punti a mano); la freccia è semplificata. Le coordinate sono stime visive.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `bezier-modeled-shape`, `bezier-modeled-shape--cestino`, `bezier-modeled-shape--freccia-lenta`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/bezier-modeled-shape/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/bezier-modeled-shape/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto cestino](../library/techniques/bezier-modeled-shape/previews/cestino/confronto.json)
- [confronto default](../library/techniques/bezier-modeled-shape/previews/default/confronto.json)
- [confronto freccia-lenta](../library/techniques/bezier-modeled-shape/previews/freccia-lenta/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [cestino](../library/techniques/bezier-modeled-shape/previews/cestino/foglio.jpg) · [default](../library/techniques/bezier-modeled-shape/previews/default/foglio.jpg) · [freccia-lenta](../library/techniques/bezier-modeled-shape/previews/freccia-lenta/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
