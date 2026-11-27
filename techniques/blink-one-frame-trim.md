---
id: motion-199
slug: blink-one-frame-trim
name: Lampeggio con trim a un frame
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «blink-one-frame-trim»)"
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
keywords: ["lampeggio","con","trim","frame","blink","one"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Lampeggio con trim a un frame

## Ricerca · lampeggio con trim frame blink one

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-199`, categoria effetto. Elementi duplicati e tagliati a 1 frame si accendono e spengono a ripetizione: tre luci, lo sfondo bianco e la scena compaiono ciascuna per un solo fotogramma, con un fotogramma di spazio tra una e l'altra. Equivale a copie dei livelli con trim a 1 frame messe in fila.

## 2. Obiettivo visivo
Elementi duplicati e tagliati a 1 frame si accendono e spengono a ripetizione dando un effetto lampeggiante.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Tutto spento.
- Fine: Tutto spento: ogni elemento si è acceso per un solo fotogramma (luci ai fotogrammi 1, 3, 5; sfondo bianco al 7; testo al 9).

## 5. Riferimenti e provenienza
- How to create 3D Dark Scenes in After Effects (bart-vfx) — https://www.youtube.com/watch?v=Jjp3zvT_sso&t=294s (4:54–5:36)

In After Effects (dalla fonte):
- Copia delle tre luci e incolla
- Trim a 1 frame
- Spostare le luci con un frame di spazio tra una e l'altra
- Stessa operazione per la scena e lo sfondo bianco

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `bianco` (shape, dentro `frame`)
- `scena` (group, dentro `frame`)
- `luce1` (shape, dentro `scena`)
- `luce2` (shape, dentro `scena`)
- `luce3` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)

## 7. Principio di animazione
Elementi duplicati e tagliati a 1 frame si accendono e spengono a ripetizione dando un effetto lampeggiante.

## 8. Scomposizione temporale
Default: 12 fotogrammi a 30 fps (0-11).

## 9. Keyframe e trasformazioni
- `luce1.opacity`: t=`0` → `0`; t=`0.090909` → `1`; t=`0.181818` → `0`; t=`1` → `0`
- `luce2.opacity`: t=`0` → `0`; t=`0.181818` → `0`; t=`0.272727` → `1`; t=`0.363636` → `0`; t=`1` → `0`
- `luce3.opacity`: t=`0` → `0`; t=`0.363636` → `0`; t=`0.454545` → `1`; t=`0.545455` → `0`; t=`1` → `0`
- `bianco.opacity`: t=`0` → `0`; t=`0.545455` → `0`; t=`0.636364` → `1`; t=`0.727273` → `0`; t=`1` → `0`
- `testo.opacity`: t=`0` → `0`; t=`0.727273` → `0`; t=`0.818182` → `1`; t=`0.909091` → `0`; t=`1` → `0`

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 12 | Durata (fotogrammi: fissa) |
| `text` | string | "ON" | Testo della scena |
| `colore1` | color | "#ff4d4d" | Colore luce 1 |
| `colore2` | color | "#ffd23f" | Colore luce 2 |
| `colore3` | color | "#4ecdc4" | Colore luce 3 |
| `coloreBianco` | color | "#ffffff" | Sfondo che lampeggia |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 260 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Valore da Bart: durata di ogni elemento 1 fotogramma, con un fotogramma di spazio. La sequenza (tre luci, sfondo bianco, scena) è fissa su 12 fotogrammi; t = fotogramma/11.
- Le tre luci, i colori e le posizioni sono stimati: il tutorial usa le luci di una scena propria.
- Il salto è interpolato su un solo fotogramma intero: il fotogramma prima e dopo valgono 0.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `blink-one-frame-trim`, `blink-one-frame-trim--colori`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/blink-one-frame-trim/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/blink-one-frame-trim/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto colori](../library/techniques/blink-one-frame-trim/previews/colori/confronto.json)
- [confronto default](../library/techniques/blink-one-frame-trim/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 1 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi per motore | SSIM minimo 0.9998 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): motori coerenti) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [colori](../library/techniques/blink-one-frame-trim/previews/colori/foglio.jpg) · [default](../library/techniques/blink-one-frame-trim/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
