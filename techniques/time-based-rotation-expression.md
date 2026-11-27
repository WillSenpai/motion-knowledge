---
id: motion-200
slug: time-based-rotation-expression
name: Rotazione continua con espressione sul tempo
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «time-based-rotation-expression»)"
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
keywords: ["rotazione","continua","con","espressione","sul","tempo","time","based","rotation","expression"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Rotazione continua con espressione sul tempo

## Ricerca · rotazione continua con espressione sul tempo time based rotation expression

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-200`, categoria effetto. Espressione time * N sulla rotazione (N circa 20 per rotazione lenta e sottile): il livello ruota di N gradi al secondo senza keyframe; il moltiplicatore regola l'intensità. Qui due banconote: una a N=20 e la pila pre-comp ($100) a N=40, più rapida. La rotazione è la retta gradi = N × secondi.

## 2. Obiettivo visivo
Espressione time * N sulla rotazione (N circa 20 per rotazione lenta e sottile) fa ruotare un livello senza keyframe; il moltiplicatore ne regola l'intensità.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Banconota e pila dritte (rotazione 0).
- Fine: Banconota ruotata di N×3 gradi (60 con N=20); pila di N×3 gradi (120 con N=40).

## 5. Riferimenti e provenienza
- Steal that Viral 3D Editing Technique (bart-vfx) — https://www.youtube.com/watch?v=490urb9DaxU&t=445s (7:25–8:48)

In After Effects (dalla fonte):
- Solo sul livello banconota, R e Alt+clic sullo stopwatch della rotazione
- Espressione time * 20 per una rotazione sottile
- Pre-comp del livello, rinominato $100, con espressione time * 40 per una rotazione più rapida

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `banconota` (shape, dentro `frame`)
- `pila` (group, dentro `frame`)
- `pilaFondo` (shape, dentro `pila`)
- `pilaTesto` (text, dentro `pila`)

## 7. Principio di animazione
Espressione time * N sulla rotazione (N circa 20 per rotazione lenta e sottile) fa ruotare un livello senza keyframe; il moltiplicatore ne regola l'intensità.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `banconota.rotate`: t=`0` → `0`; t=`1` → `moltiplicatore` (`linear`)
- `pila.rotate`: t=`0` → `0`; t=`1` → `moltiplicatorePila` (`linear`)

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 90 | Durata (fotogrammi: fissa, 3 s) |
| `moltiplicatore` | number | 20 | Banconota: time*N (gradi al secondo) |
| `moltiplicatorePila` | number | 40 | Pila ($100): time*N (gradi al secondo) |
| `text` | string | "$100" | Testo sulla pila |
| `coloreBanconota` | color | "#4f9d69" | Colore della banconota |
| `colorePila` | color | "#2f6f4c" | Colore della pila |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Valori da Bart: moltiplicatore 20 per la banconota (rotazione lenta e sottile), 40 per la pila rinominata $100 (più rapida).
- La durata è fissa a 90 fotogrammi (3 s): la rotazione finale è N × 3 gradi (al fotogramma 89, N × 2,967 se si leggono i secondi esatti). Per un'altra durata, adattare il fattore.
- Tracce lineari: l'espressione time*N è una retta, non ha easing. Dimensioni, colori e posizioni sono stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `time-based-rotation-expression`, `time-based-rotation-expression--veloci`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/time-based-rotation-expression/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/time-based-rotation-expression/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/time-based-rotation-expression/previews/default/confronto.json)
- [confronto veloci](../library/techniques/time-based-rotation-expression/previews/veloci/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 1 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi per motore | SSIM minimo 0.9998 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/time-based-rotation-expression/previews/default/foglio.jpg) · [veloci](../library/techniques/time-based-rotation-expression/previews/veloci/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
