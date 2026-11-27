---
id: motion-180
slug: banner-testo-scorrevole
name: Banner di testo scorrevole (Motion Tile)
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «banner-testo-scorrevole»)"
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
keywords: ["banner","testo","scorrevole","motion","tile"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Banner di testo scorrevole (Motion Tile)

## Ricerca · banner testo scorrevole motion tile

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-180`, categoria testo. Un banner largo e basso con il testo ripetuto che scorre senza fine in orizzontale, come Motion Tile con Position animata. Il nastro contiene 6 copie identiche di larghezza fissa e trasla esattamente di una larghezza: l'ultimo fotogramma coincide con il primo, quindi il ciclo si ripete senza stacco.

## 2. Obiettivo visivo
Un banner largo e basso viene ripetuto con Motion Tile e spostato in orizzontale: il testo scorre senza fine.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Banner a tutta larghezza con il testo ripetuto (nastro spostato di una ripetizione verso sinistra se direzione = destra).
- Fine: Nastro spostato di una ripetizione: aspetto identico al primo fotogramma, ciclo ripetibile.

## 5. Riferimenti e provenienza
- I Accidentally Created a SICK 3D Edit (bart-vfx) — https://www.youtube.com/watch?v=tT2KzNIVyhk&t=29s (0:29–1:24)

In After Effects (dalla fonte):
- Comp 1080x1920 e banner pre-composto con forma larga e bassa
- Testo pre-composto e ritagliato con Ctrl+K sul testo visibile
- Motion Tile sul banner con Output Width adeguato
- Keyframe di Position: dal lato sinistro verso destra

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `banner` (shape, dentro `frame`)
- `nastro` (shape, dentro `banner`)
- `copia1` (shape, dentro `nastro`)
- `testo1` (text, dentro `copia1`)
- `copia2` (shape, dentro `nastro`)
- `testo2` (text, dentro `copia2`)
- `copia3` (shape, dentro `nastro`)
- `testo3` (text, dentro `copia3`)
- `copia4` (shape, dentro `nastro`)
- `testo4` (text, dentro `copia4`)
- `copia5` (shape, dentro `nastro`)
- `testo5` (text, dentro `copia5`)
- `copia6` (shape, dentro `nastro`)
- `testo6` (text, dentro `copia6`)

## 7. Principio di animazione
Un banner largo e basso viene ripetuto con Motion Tile e spostato in orizzontale: il testo scorre senza fine.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `nastro.translate`: t=`0` → `direzione` (per opzione); t=`1` → `direzione` (per opzione) (`easing`)

## 10. Curve di easing
- `easing`: linear (alternative: sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "NUOVA COLLEZIONE  •" | Testo del banner (una ripetizione, separatore incluso) |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `periodo` | number | 960 | Larghezza di una ripetizione (px): distanza percorsa in un ciclo |
| `altezzaBanner` | number | 220 | Altezza del banner (px) |
| `direzione` | enum | "destra" | Verso dello scorrimento |
| `easing` | easing | "linear" | Easing (linear = velocità costante, ciclo senza stacco) |
| `coloreBanner` | color | "#f4efe6" | Colore del banner |
| `color` | color | "#0b0909" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 72 | Dimensione (px) |
| `background` | color | "#d94a2b" | Sfondo |

## 13. Limitazioni tecniche
- Motion Tile del tutorial usa un Output Width per ripetere il banner: qui 6 copie di larghezza «periodo». Con periodo ≥ 420 px bastano a coprire 1080 px più una ripetizione di scorrimento.
- Il testo di una ripetizione deve stare nella larghezza del periodo (default 960 px con corpo 72 px per «NUOVA COLLEZIONE  •»): se è più largo sborda sulla copia vicina.
- Il tutorial muove il banner «dal lato sinistro verso destra» (direzione destra, default). Altezza del banner (220 px), periodo, colori e durata (90 fotogrammi, una ripetizione ogni 3 s) sono stimati. Il banner è pre-composto nel tutorial, qui è un elemento diretto.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `banner-testo-scorrevole`, `banner-testo-scorrevole--sinistra`, `banner-testo-scorrevole--stretto-veloce`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/banner-testo-scorrevole/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/banner-testo-scorrevole/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/banner-testo-scorrevole/previews/default/confronto.json)
- [confronto sinistra](../library/techniques/banner-testo-scorrevole/previews/sinistra/confronto.json)
- [confronto stretto-veloce](../library/techniques/banner-testo-scorrevole/previews/stretto-veloce/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/banner-testo-scorrevole/previews/default/foglio.jpg) · [sinistra](../library/techniques/banner-testo-scorrevole/previews/sinistra/foglio.jpg) · [stretto-veloce](../library/techniques/banner-testo-scorrevole/previews/stretto-veloce/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
