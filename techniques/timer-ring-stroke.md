---
id: motion-195
slug: timer-ring-stroke
name: Anello timer a contorno
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «timer-ring-stroke»)"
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
keywords: ["anello","timer","contorno","ring","stroke"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Anello timer a contorno

## Ricerca · anello timer contorno ring stroke

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-195`, categoria ui. Un cerchio a contorno (stroke 12, roundness alta) appare sul pulsante e si restringe in orizzontale mentre si sposta, aprendo il conto alla rovescia. Equivale a un Round Rectangle senza fill con Size e Position in keyframe e Constraint Proportions disattivato.

## 2. Obiettivo visivo
Un cerchio a contorno (stroke 12, roundness alta) appare sul pulsante e si restringe in orizzontale mentre si sposta, aprendo il conto alla rovescia.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo il pulsante; l'anello non si vede.
- Fine: Anello ellittico più stretto, spostato in verticale, pronto a ospitare il conto alla rovescia.

## 5. Riferimenti e provenienza
- How to actually make Apple UI Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=e8PBPn6G73w&t=1003s (16:43–18:05)

In After Effects (dalla fonte):
- Round Rectangle con roundness alta per ottenere un cerchio
- Fill disattivato, Stroke = 12
- Trim del livello a 23
- Keyframe di Position e Size, con Constraint Proportions disattivato
- Alt+click sui cronometri e incollare l'espressione

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `pulsante` (shape, dentro `frame`)
- `testo` (text, dentro `frame`)
- `anello` (shape, dentro `frame`)

## 7. Principio di animazione
Un cerchio a contorno (stroke 12, roundness alta) appare sul pulsante e si restringe in orizzontale mentre si sposta, aprendo il conto alla rovescia.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `anello.opacity`: t=`0` → `0`; t=`0.2` → `1` (`power4.out`)
- `anello.width`: t=`0.2` → `diametro`; t=`1` → `larghezzaFinale` (`easing`)
- `anello.translate`: t=`0.2` → [`0`, `0`]; t=`1` → [`0`, `spostamentoY`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power4.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing di restringimento e spostamento |
| `diametro` | number | 520 | Diametro iniziale (px) |
| `larghezzaFinale` | number | 360 | Larghezza finale (px, restringimento orizzontale) |
| `spostamentoY` | number | -300 | Spostamento verticale (px) |
| `spessore` | number | 12 | Spessore del contorno (px) |
| `coloreAnello` | color | "#ffffff" | Colore del contorno |
| `colorePulsante` | color | "#2b6bff" | Colore del pulsante |
| `text` | string | "START" | Testo del pulsante |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 70 | Dimensione (px) |
| `color` | color | "#ffffff" | Colore testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Valori del tutorial: stroke 12 e conto alla rovescia iniziale 23 (il trim a 23 è il valore di partenza del timer, non modellato qui: l'anello non scorre).
- Diametri, larghezza finale, spostamento, colori e posizione del pulsante sono stimati.
- L'espressione incollata sui cronometri è sostituita da un easing power2.inOut (camera e riempimenti).
- La roundness alta è un borderRadius enorme; la larghezza si anima con la traccia width (Constraint Proportions disattivato).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `timer-ring-stroke`, `timer-ring-stroke--ampio`, `timer-ring-stroke--giallo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/timer-ring-stroke/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/timer-ring-stroke/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto ampio](../library/techniques/timer-ring-stroke/previews/ampio/confronto.json)
- [confronto default](../library/techniques/timer-ring-stroke/previews/default/confronto.json)
- [confronto giallo](../library/techniques/timer-ring-stroke/previews/giallo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9981 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [ampio](../library/techniques/timer-ring-stroke/previews/ampio/foglio.jpg) · [default](../library/techniques/timer-ring-stroke/previews/default/foglio.jpg) · [giallo](../library/techniques/timer-ring-stroke/previews/giallo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
