---
id: motion-190
slug: parented-rotation-circle
name: Parented Rotation Circle
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «parented-rotation-circle»)"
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
keywords: ["rotazione","collegata","con","parent","parented","rotation","circle"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Parented Rotation Circle

## Ricerca · rotazione collegata con parent parented rotation circle

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-190`, categoria ui. Un cerchio colorato sotto il logo è collegato alla rotazione del logo con parent: i due ruotano insieme (stesso gruppo) e il cerchio sfuma in entrata. Il Mid graph di After Effects è reso con easing power2.inOut.

## 2. Obiettivo visivo
La rotazione di un cerchio colorato è collegata a quella del logo con parent, così i due girano insieme e il cerchio sfuma.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Logo fermo, cerchio invisibile.
- Fine: Logo e cerchio ruotati insieme della rotazione scelta, cerchio pieno.

## 5. Riferimenti e provenienza
- Make Minimalistic UI Animations to gain attention (bart-vfx) — https://www.youtube.com/watch?v=HCYJBOWvTRw&t=699s (11:39–12:47)

In After Effects (dalla fonte):
- Ellisse sotto il logo con colore dal logo, opacita a 0 e fade in
- Keyframe di Rotation sul logo, collegare Rotation del livello figlio a quella del logo con R
- Mid graph sulla rotazione

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `gruppo` (group, dentro `frame`)
- `cerchio` (shape, dentro `gruppo`)
- `logo` (text, dentro `gruppo`)

## 7. Principio di animazione
La rotazione di un cerchio colorato è collegata a quella del logo con parent, così i due girano insieme e il cerchio sfuma.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `gruppo.rotate`: t=`0` → `0`; t=`1` → `rotazione` (`easing`)
- `cerchio.opacity`: t=`0` → `0`; t=`0.4` → `1` (`easingFade`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, expo.inOut)
- `easingFade`: power2.out Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "A" | Logo (carattere o sigla) |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `rotazione` | number | 180 | Rotazione totale (°) |
| `easing` | easing | "power2.inOut" | Easing della rotazione |
| `easingFade` | easing | "power2.out" | Easing della dissolvenza del cerchio |
| `diametro` | number | 520 | Diametro del cerchio (px) |
| `coloreCerchio` | color | "#ff5a36" | Colore del cerchio (preso dal logo) |
| `color` | color | "#f4efe6" | Colore del logo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 300 | Dimensione del logo (px) |
| `offsetX` | number | 60 | Spostamento del cerchio rispetto al logo (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il parent di After Effects è reso con un gruppo: la rotazione sta sul gruppo e il cerchio la eredita. Il cerchio è spostato di lato (offsetX) per rendere visibile che ruota attorno al centro del logo e non su se stesso.
- Il tutorial non dà valori: rotazione totale, diametro, colori, offset e durata sono stimati. Il Mid graph è approssimato con power2.inOut.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `parented-rotation-circle`, `parented-rotation-circle--rotazione-lunga`, `parented-rotation-circle--senza-offset`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/parented-rotation-circle/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/parented-rotation-circle/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/parented-rotation-circle/previews/default/confronto.json)
- [confronto rotazione-lunga](../library/techniques/parented-rotation-circle/previews/rotazione-lunga/confronto.json)
- [confronto senza-offset](../library/techniques/parented-rotation-circle/previews/senza-offset/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9998 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/parented-rotation-circle/previews/default/foglio.jpg) · [rotazione-lunga](../library/techniques/parented-rotation-circle/previews/rotazione-lunga/foglio.jpg) · [senza-offset](../library/techniques/parented-rotation-circle/previews/senza-offset/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
