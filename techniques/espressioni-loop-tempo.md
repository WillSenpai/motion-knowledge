---
id: motion-166
slug: espressioni-loop-tempo
name: Espressioni loopOut e time
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «espressioni-loop-tempo»)"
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
keywords: ["espressioni","loopout","time","loop","tempo"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Espressioni loopOut e time

## Ricerca · espressioni loopout time loop tempo

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-166`, categoria effetto. Tre forme ruotano di continuo con time*N (ogni forma ha il suo moltiplicatore, il segno meno inverte la direzione) mentre il movimento di posizione si ripete con loopOut(): bastano due keyframe e l'espressione, senza keyframe aggiuntivi. Qui il loop è espanso in tratte identiche e la rotazione lineare è la retta gradi = N × secondi.

## 2. Obiettivo visivo
loopOut() ripete all'infinito il movimento di posizione di un keyframe; time*N sulla rotazione con moltiplicatori diversi (25, 50) fa ruotare ogni forma a velocità e direzione diverse.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Forme a sinistra, non ruotate.
- Fine: Forme tornate a sinistra dopo 3 cicli di posizione, ruotate di N × 3 gradi.

## 5. Riferimenti e provenienza
- I made PlayStation AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=KIwWPYDEMsc&t=133s (2:13–2:46)

In After Effects (dalla fonte):
- Alt+clic sullo stopwatch della posizione, scrivere loopOut()
- Applicare allo stesso modo agli altri livelli, così non servono keyframe aggiuntivi
- Alt+clic sullo stopwatch della rotazione, incollare time*25
- Cambiare il moltiplicatore per ogni forma (esempi detti: 50, 10, 45, 22; per la croce 55), aggiungere il segno meno per invertire la direzione

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `quadrato` (shape, dentro `frame`)
- `barra` (shape, dentro `frame`)
- `croce` (group, dentro `frame`)
- `croceH` (shape, dentro `croce`)
- `croceV` (shape, dentro `croce`)

## 7. Principio di animazione
loopOut() ripete all'infinito il movimento di posizione di un keyframe; time*N sulla rotazione con moltiplicatori diversi (25, 50) fa ruotare ogni forma a velocità e direzione diverse.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `quadrato.translate`: t=`0` → [`ampiezza`, `0`]; t=`0.16666666666666666` → [`ampiezza`, `0`] (`easing`); t=`0.3333333333333333` → [`ampiezza`, `0`] (`easing`); t=`0.5` → [`ampiezza`, `0`] (`easing`); t=`0.6666666666666666` → [`ampiezza`, `0`] (`easing`); t=`0.8333333333333334` → [`ampiezza`, `0`] (`easing`); t=`1` → [`ampiezza`, `0`] (`easing`)
- `barra.translate`: t=`0` → [`ampiezza`, `0`]; t=`0.16666666666666666` → [`ampiezza`, `0`] (`easing`); t=`0.3333333333333333` → [`ampiezza`, `0`] (`easing`); t=`0.5` → [`ampiezza`, `0`] (`easing`); t=`0.6666666666666666` → [`ampiezza`, `0`] (`easing`); t=`0.8333333333333334` → [`ampiezza`, `0`] (`easing`); t=`1` → [`ampiezza`, `0`] (`easing`)
- `croce.translate`: t=`0` → [`ampiezza`, `0`]; t=`0.16666666666666666` → [`ampiezza`, `0`] (`easing`); t=`0.3333333333333333` → [`ampiezza`, `0`] (`easing`); t=`0.5` → [`ampiezza`, `0`] (`easing`); t=`0.6666666666666666` → [`ampiezza`, `0`] (`easing`); t=`0.8333333333333334` → [`ampiezza`, `0`] (`easing`); t=`1` → [`ampiezza`, `0`] (`easing`)
- `quadrato.rotate`: t=`0` → `0`; t=`1` → `velocita1` (`linear`)
- `barra.rotate`: t=`0` → `0`; t=`1` → `velocita2` (`linear`)
- `croce.rotate`: t=`0` → `0`; t=`1` → `velocita3` (`linear`)

## 10. Curve di easing
- `easing`: sine.inOut (alternative: power2.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `easing` | easing | "sine.inOut" | Easing |
| `background` | color | "#0b0909" | Sfondo |
| `velocita1` | number | 25 | Quadrato: moltiplicatore time*N (gradi al secondo) |
| `velocita2` | number | -50 | Barra: time*N (segno meno = direzione inversa) |
| `velocita3` | number | 55 | Croce: time*N |
| `ampiezza` | number | 180 | Ampiezza del movimento in loop (px) |
| `colore1` | color | "#ffb27a" | Colore quadrato |
| `colore2` | color | "#4ecdc4" | Colore barra |
| `colore3` | color | "#f4efe6" | Colore croce |

## 13. Limitazioni tecniche
- Le espressioni non esistono nel motore: loopOut(cycle) è espanso in 3 cicli fissi A→B→A (la durata di default è 90 fotogrammi = 3 s, un ciclo ogni 30 fotogrammi); time*N è una rotazione lineare di N × 3 gradi sull'intera durata, quindi cambiando durationInFrames la velocità reale cambia (N × durata/30 gradi in totale).
- Moltiplicatori dal digest: 25 (time*25) e gli esempi 50, 10, 45, 22, 55 (croce). Qui: 25, -50, 55. Il movimento in loop (ampiezza 180 px, sine.inOut) è stimato.
- Le forme (quadrato, barra, croce) sono dimostrative: nel tutorial sono le forme di una grafica.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `espressioni-loop-tempo`, `espressioni-loop-tempo--ampio`, `espressioni-loop-tempo--veloci`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/espressioni-loop-tempo/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/espressioni-loop-tempo/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto ampio](../library/techniques/espressioni-loop-tempo/previews/ampio/confronto.json)
- [confronto default](../library/techniques/espressioni-loop-tempo/previews/default/confronto.json)
- [confronto veloci](../library/techniques/espressioni-loop-tempo/previews/veloci/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9998 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [ampio](../library/techniques/espressioni-loop-tempo/previews/ampio/foglio.jpg) · [default](../library/techniques/espressioni-loop-tempo/previews/default/foglio.jpg) · [veloci](../library/techniques/espressioni-loop-tempo/previews/veloci/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
