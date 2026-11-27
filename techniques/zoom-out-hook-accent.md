---
id: motion-201
slug: zoom-out-hook-accent
name: Zoom out sul testo come accento di apertura
category: hook
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «zoom-out-hook-accent»)"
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
keywords: ["zoom","out","sul","testo","come","accento","apertura","hook","accent"]
tags: [motion-design, after-effects-inspired, hook]
generated_by: genera-note
updated: 2026-11-27
---
# Zoom out sul testo come accento di apertura

## Ricerca · zoom out sul testo come accento apertura hook accent

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-201`, categoria hook. Il gruppo di testi parte ingrandito e si riduce fino alla scala di riposo (zoom out) mentre le parole entrano una dopo l'altra: rinforza l'apertura del video. La scala di partenza è un parametro, da ridurre se il testo risulta troppo grande.

## 2. Obiettivo visivo
Uno zoom out sul gruppo di testi rinforza l'apertura del video; ridurre la scala se risulta troppo grande.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Gruppo ingrandito, parole invisibili.
- Fine: Gruppo a scala 1, tutto il testo leggibile.

## 5. Riferimenti e provenienza
- 3 Editing Tricks to Hook Viewers (bart-vfx) — https://www.youtube.com/watch?v=tHhk8QhImQA&t=372s (6:12–6:33)

In After Effects (dalla fonte):
- Aggiungere l'effetto zoom out al gruppo di testi
- Scala ridotta perché risultava troppo grande

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `gruppo` (group, dentro `frame`)
- `parole` (text-split, dentro `gruppo`)

## 7. Principio di animazione
Uno zoom out sul gruppo di testi rinforza l'apertura del video; ridurre la scala se risulta troppo grande.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `gruppo.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `parole.opacity` (stagger): t=`0` → `0`; t=`0.5` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "WAIT FOR IT" | Testo (una sola riga) |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `scalaIniziale` | number | 1.6 | Scala di partenza (ridurre se troppo grande) |
| `staggerFrames` | integer | 3 | Sfasamento tra le parole (fotogrammi) |
| `easing` | easing | "expo.out" | Easing dello zoom |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il tutorial non dà valori numerici (valori vuoti): scala di partenza 1,6, durata e sfasamento sono stime creative, non valori di Bart.
- Una sola riga: il testo a capo dentro un text-split non va a capo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `zoom-out-hook-accent`, `zoom-out-hook-accent--forte`, `zoom-out-hook-accent--lieve`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/zoom-out-hook-accent/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/zoom-out-hook-accent/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/zoom-out-hook-accent/previews/default/confronto.json)
- [confronto forte](../library/techniques/zoom-out-hook-accent/previews/forte/confronto.json)
- [confronto lieve](../library/techniques/zoom-out-hook-accent/previews/lieve/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/zoom-out-hook-accent/previews/default/foglio.jpg) · [forte](../library/techniques/zoom-out-hook-accent/previews/forte/foglio.jpg) · [lieve](../library/techniques/zoom-out-hook-accent/previews/lieve/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
