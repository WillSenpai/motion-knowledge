---
id: motion-170
slug: pin-testo-3d-preset
name: Pin e testo 3D con preset di animazione
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «pin-testo-3d-preset»)"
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
keywords: ["pin","testo","con","preset","animazione","3d"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Pin e testo 3D con preset di animazione

## Ricerca · pin testo con preset animazione 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-170`, categoria 3d. Pin e testo vengono portati in 3D con la stessa trasformazione copiata (arrivo dall'alto con profondità e inclinazione che si raddrizza). Sul testo, un preset di ingresso (stile «Smooth Up» di Motion Boost) fa salire le lettere una dopo l'altra con dissolvenza e un velo di sfocatura.

## 2. Obiettivo visivo
Pin e testo «New York» vengono portati in 3D con la stessa trasformazione; un preset di animazione di testo (Motion Boost) ne dà l'ingresso con profondità.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Pin lontano, inclinato e trasparente; lettere invisibili e sfocate.
- Fine: Pin e testo nella posizione finale, dritti; tutte le lettere visibili e nitide.

## 5. Riferimenti e provenienza
- I Edited 3D GPS Map and showed you how | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=2uqByzETpYU&t=491s (8:11–9:42)

In After Effects (dalla fonte):
- Pin da Motion Essence: attivare 3D, centrare e muovere su Y con keyframe, poi su X
- Testo "New York": attivare 3D, copiare la trasformazione del pin con Ctrl+C e Ctrl+V, ricentrare l'anchor point
- Preset di testo da Motion Boost (MB Smooth Up) sul testo

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `pin` (svg, dentro `frame`)
- `pinCorpo` (path, dentro `pin`)
- `pinForo` (path, dentro `pin`)
- `gruppoTesto` (group, dentro `frame`)
- `chars` (text-split, dentro `gruppoTesto`)

## 7. Principio di animazione
Pin e testo «New York» vengono portati in 3D con la stessa trasformazione; un preset di animazione di testo (Motion Boost) ne dà l'ingresso con profondità.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `pin.translate`: t=`0` → [`0`, `caduta`]; t=`1` → [`0`, `0`] (`easing`)
- `pin.translateZ`: t=`0` → `profondita`; t=`1` → `0` (`easing`)
- `pin.rotateX`: t=`0` → `angoloX`; t=`1` → `0` (`easing`)
- `gruppoTesto.translate`: t=`0` → [`0`, `caduta`]; t=`sfasamentoTesto` → [`0`, `caduta`]; t=`1` → [`0`, `0`] (`easing`)
- `gruppoTesto.translateZ`: t=`0` → `profondita`; t=`sfasamentoTesto` → `profondita`; t=`1` → `0` (`easing`)
- `gruppoTesto.rotateX`: t=`0` → `angoloX`; t=`sfasamentoTesto` → `angoloX`; t=`1` → `0` (`easing`)
- `pin.opacity`: t=`0` → `0`; t=`0.25` → `1` (`power2.out`); t=`1` → `1`
- `chars.translate` (stagger): t=`0` → [`0`, `distanzaTesto`]; t=`1` → [`0`, `0`] (`easing`)
- `chars.opacity` (stagger): t=`0` → `0`; t=`0.6` → `1` (`power2.out`)
- `chars.blur` (stagger): t=`0` → `14`; t=`0.8` → `0` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing |
| `background` | color | "#0b0909" | Sfondo |
| `text` | string | "New York" | Testo |
| `staggerFrames` | integer | 2 | Sfasamento tra lettere (fotogrammi) |
| `distanzaTesto` | number | 110 | Salita delle lettere (% dell'altezza) |
| `profondita` | number | 500 | Profondità di partenza Z (px) |
| `angoloX` | number | 35 | Inclinazione X di partenza (gradi) |
| `caduta` | number | 420 | Spostamento Y di partenza (px) |
| `prospettiva` | number | 1400 | Prospettiva (px) |
| `sfasamentoTesto` | number | 0.12 | Ritardo del testo rispetto al pin (frazione) |
| `colorePin` | color | "#ff5a4d" | Colore del pin |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |

## 13. Limitazioni tecniche
- Il preset MB Smooth Up (Motion Boost) è proprietario e non è descritto nel digest: è approssimato con salita + opacità + sfocatura per lettera (stagger 2 fotogrammi), non è una copia fedele.
- Il Ctrl+C / Ctrl+V della trasformazione è reso copiando gli stessi keyframe su pin e gruppo del testo (testo ritardato del 12% della durata). La prospettiva è quella del frame.
- Valori stimati: profondità 500 px, inclinazione 35°, caduta 420 px, salita delle lettere 110%. Il pin di Motion Essence non è riprodotto: è un tracciato SVG semplice.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `pin-testo-3d-preset`, `pin-testo-3d-preset--profondo`, `pin-testo-3d-preset--testo-lungo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/pin-testo-3d-preset/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/pin-testo-3d-preset/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/pin-testo-3d-preset/previews/default/confronto.json)
- [confronto profondo](../library/techniques/pin-testo-3d-preset/previews/profondo/confronto.json)
- [confronto testo-lungo](../library/techniques/pin-testo-3d-preset/previews/testo-lungo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9998 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/pin-testo-3d-preset/previews/default/foglio.jpg) · [profondo](../library/techniques/pin-testo-3d-preset/previews/profondo/foglio.jpg) · [testo-lungo](../library/techniques/pin-testo-3d-preset/previews/testo-lungo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
