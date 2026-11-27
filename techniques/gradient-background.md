---
id: motion-126
slug: gradient-background
name: Gradient Background
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «gradient-background»)"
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
keywords: ["sfondo","gradiente","gradient","background"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Gradient Background

## Ricerca · sfondo gradiente gradient background

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-126`, categoria forma. Sfondo a gradiente lineare con tre colori (bianco, arancio, viola-blu) su un piano sovradimensionato che ruota lentamente (espressione time*20) con blur leggero: base morbida e fluida dietro il titolo.

## 2. Obiettivo visivo
Un gradiente lineare a due-quattro colori su shape layer, una stella a otto punte che ruota o una forma fluida allungata, con blur leggero e bordi sfumati, dà una base morbida.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Gradiente non ruotato con blur.
- Fine: Gradiente ruotato di «rotazione» gradi.

## 5. Riferimenti e provenienza
- How to make Viral SAAS Editing Style (bart-vfx) — https://www.youtube.com/watch?v=-vOouetMTno&t=68s (1:08–2:22)
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=201iywIy74c&t=666s (11:06–12:53)
- Boost Your Edits with This Must-Have Effect (bart-vfx) — https://www.youtube.com/watch?v=4BqeKvrP-N8&t=94s (1:34–2:45)

In After Effects (dalla fonte):
- Shape layer con gradiente lineare
- Click nel gradiente per aggiungere uno stop
- Stop: bianco, poi arancio al centro, poi viola-blu all'ultimo stop
- Trascinare i punti del gradiente per impostare la rampa dall'alto verso il basso
- Star tool, tipo stella, 8 punti, raggi interno ed esterno ridotti
- Fill da solid a linear gradient con quattro stop su colori chiari
- Rinominare BG, poi R per la rotazione e Alt+clic sullo stopwatch con espressione "time * 20"
- Fast Box Blur con radius 15
- Wave Warp: wave type Uncircle, altezza 200, larghezza 200, direzione 0, wave speed 0
- Strumento forma per disegnare una forma che scende verso il basso

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `piano` (shape, dentro `frame`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Un gradiente lineare a due-quattro colori su shape layer, una stella a otto punte che ruota o una forma fluida allungata, con blur leggero e bordi sfumati, dà una base morbida.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `piano.rotate`: t=`0` → `0`; t=`1` → `rotazione` (`easing`)
- `piano.blur`: t=`0` → `sfocatura`; t=`1` → `sfocatura`

## 10. Curve di easing
- `easing`: sine.inOut (alternative: power2.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SOFT" | Testo |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `colore1` | color | "#ffffff" | Colore 1 (alto) |
| `colore2` | color | "#ff9a3d" | Colore 2 (centro) |
| `colore3` | color | "#5a3cff" | Colore 3 (basso) |
| `posizione2` | number | 45 | Posizione colore centrale (%) |
| `angolo` | number | 180 | Angolo del gradiente (°) |
| `rotazione` | number | 60 | Rotazione totale (°; time*20 a 90 fotogrammi = 60) |
| `sfocatura` | number | 15 | Sfocatura (px) |
| `easing` | easing | "sine.inOut" | Easing della rotazione |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `color` | color | "#101319" | Colore testo |

## 13. Limitazioni tecniche
- Valori dichiarati: 3 colori (bianco → arancio → viola-blu), rotazione time*20 (°/s), Fast Box Blur radius 15. Colori esatti, angolo e posizione dello stop centrale stimati.
- La stella a 8 punte e il Wave Warp (altezza 200, larghezza 200, velocità 0) non sono modellati: il piano è un quadrato ruotato con gradiente lineare.
- time*20 = 20°/s: con 90 fotogrammi (3 s) sono 60°; per altre durate adattare «rotazione». L'easing sine.inOut è una scelta: l'espressione originale è lineare (usa «linear» per fedeltà).
- Il bordo sfumato è ottenuto dalla sfocatura del piano più grande del quadro.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `gradient-background`, `gradient-background--ferma`, `gradient-background--tramonto`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/gradient-background/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/gradient-background/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/gradient-background/previews/default/confronto.json)
- [confronto ferma](../library/techniques/gradient-background/previews/ferma/confronto.json)
- [confronto tramonto](../library/techniques/gradient-background/previews/tramonto/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9964 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/gradient-background/previews/default/foglio.jpg) · [ferma](../library/techniques/gradient-background/previews/ferma/foglio.jpg) · [tramonto](../library/techniques/gradient-background/previews/tramonto/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
