---
id: motion-179
slug: solido-bianco-3d-testo
name: Solido bianco 3D con testo nero
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «solido-bianco-3d-testo»)"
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
keywords: ["solido","bianco","con","testo","nero","3d"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Solido bianco 3D con testo nero

## Ricerca · solido bianco con testo nero 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-179`, categoria 3d. Un solid bianco 3D, ruotato e vicino alla camera, copre la scena e sfuma, mentre un testo nero 3D (scala 30) lo attraversa allontanandosi in profondità con opacità e movimento. Prospettiva CSS sul quadro, rotateX/rotateY e translateZ sugli elementi del gruppo 3D.

## 2. Obiettivo visivo
Un solid bianco 3D ruotato copre la scena e sfuma mentre un testo nero 3D scala a circa 30 e lo attraversa con opacità e movimento.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solid bianco opaco davanti alla scena; il testo nero non è ancora visibile.
- Fine: Solid dissolto: resta visibile la scena; il testo nero è già svanito in lontananza.

## 5. Riferimenti e provenienza
- Creating From Scratch by BartVFX (bart-vfx) — https://www.youtube.com/watch?v=_X2sGlpk7a4&t=515s (8:35–9:16)

In After Effects (dalla fonte):
- Nuovo solid bianco, 3D attivo, ruotato e posizionato vicino alla camera
- Testo nero ruotato e scalato a circa 30; keyframe di opacita per la dissolvenza
- Null duplicato e parentato per spostare il testo piu lontano dalla camera

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `testoScena` (text, dentro `scena`)
- `solido` (shape, dentro `scena`)
- `testoNero` (text, dentro `scena`)

## 7. Principio di animazione
Un solid bianco 3D ruotato copre la scena e sfuma mentre un testo nero 3D scala a circa 30 e lo attraversa con opacità e movimento.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `solido.translateZ`: t=`0` → `zSolido`; t=`1` → `zSolido`
- `solido.rotateY`: t=`0` → `rotazioneY`; t=`1` → `rotazioneFinaleY` (`easing`)
- `solido.rotateX`: t=`0` → `rotazioneX`; t=`1` → `rotazioneX`
- `solido.opacity`: t=`0` → `1`; t=`0.35` → `1`; t=`0.9` → `0` (`power2.inOut`)
- `testoNero.translateZ`: t=`0` → `zTestoInizio`; t=`1` → `zTestoFine` (`easing`)
- `testoNero.rotateY`: t=`0` → `rotazioneY`; t=`1` → `rotazioneFinaleY` (`easing`)
- `testoNero.rotateX`: t=`0` → `rotazioneX`; t=`1` → `rotazioneX`
- `testoNero.scale`: t=`0` → `scalaTesto`; t=`1` → `scalaTesto`
- `testoNero.opacity`: t=`0` → `0`; t=`0.2` → `1` (`power2.out`); t=`0.6` → `1`; t=`1` → `0` (`power3.in`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SCENA" | Testo della scena sotto il solid |
| `testoNero` | string | "SOLID" | Testo nero che attraversa il solid |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `prospettiva` | number | 1200 | Prospettiva della camera (px) |
| `rotazioneY` | number | 25 | Rotazione Y iniziale del solid e del testo (°) |
| `rotazioneFinaleY` | number | 10 | Rotazione Y finale (°) |
| `rotazioneX` | number | -6 | Rotazione X del solid e del testo (°) |
| `zSolido` | number | 400 | Distanza Z del solid dalla scena, verso la camera (px) |
| `zTestoInizio` | number | 600 | Z iniziale del testo nero (px, davanti al solid) |
| `zTestoFine` | number | -600 | Z finale del testo nero (px, oltre il solid) |
| `scalaTesto` | number | 30 | Scala del testo nero (%) |
| `dimensioneNero` | number | 520 | Corpo del testo nero prima della scala (px) |
| `easing` | easing | "power2.inOut" | Easing del movimento |
| `coloreSolido` | color | "#ffffff" | Colore del solid |
| `coloreNero` | color | "#000000" | Colore del testo che attraversa |
| `color` | color | "#f4efe6" | Colore del testo della scena |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#1c3a5e" | Sfondo |

## 13. Limitazioni tecniche
- Il null duplicato e parentato del tutorial è sostituito da un'unica animazione di translateZ del testo (zTestoInizio → zTestoFine).
- Scala 30 (valore del tutorial) è letta come 30%: il testo nero ha corpo 520 px prima della scala, quindi circa 156 px. Rotazioni (25° → 10° su Y, -6° su X), distanze Z, tempi di dissolvenza e durata sono stimati.
- I due testi sono centrati in assoluto (non nel flex del gruppo, dove si disporrebbero in fila). Il solid è un rettangolo di 1300×2200 px che copre il quadro anche dopo rotazione e prospettiva. Z e rotazione vanno tenute in equilibrio (Z maggiore di metà larghezza × seno della rotazione, altrimenti una parte del solid finisce dietro la scena e i motori ordinano la profondità in modo diverso; Z lontano dalla prospettiva): se un bordo del solid si avvicina al piano della camera (Z vicino alla prospettiva) i motori lo ritagliano in modo diverso e il foglio non coincide; la scena sotto è un testo semplice, sostituibile.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `solido-bianco-3d-testo`, `solido-bianco-3d-testo--solid-vicino`, `solido-bianco-3d-testo--testo-grande`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/solido-bianco-3d-testo/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/solido-bianco-3d-testo/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/solido-bianco-3d-testo/previews/default/confronto.json)
- [confronto solid-vicino](../library/techniques/solido-bianco-3d-testo/previews/solid-vicino/confronto.json)
- [confronto testo-grande](../library/techniques/solido-bianco-3d-testo/previews/testo-grande/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9992 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/solido-bianco-3d-testo/previews/default/foglio.jpg) · [solid-vicino](../library/techniques/solido-bianco-3d-testo/previews/solid-vicino/foglio.jpg) · [testo-grande](../library/techniques/solido-bianco-3d-testo/previews/testo-grande/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
