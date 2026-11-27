---
id: motion-149
slug: magnifier-icon
name: Lente d'ingrandimento
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «magnifier-icon»)"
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
keywords: ["lente","ingrandimento","magnifier","icon"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Lente d'ingrandimento

## Ricerca · lente ingrandimento magnifier icon

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-149`, categoria ui. Icona della lente: cerchio a solo contorno bianco più un manico con cap rotondo. Entra con posizione e rotazione (arrivo con coda lunga) e riceve un breve schiacciamento di scala a fine corsa.

## 2. Obiettivo visivo
Un cerchio a solo contorno bianco (3-4 px) più un manico con cap rotondo forma la lente; può muoversi con posizione e rotazione e ricevere un breve schiacciamento di scala.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: La lente è fuori posizione e ruotata.
- Fine: La lente è al centro, dritta, scala 1.

## 5. Riferimenti e provenienza
- That Search Bar needs to be in your Project Panel | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=HDgtlmVBut0&t=94s (1:34–2:18)
- How to actually make Trending UI Animations in After Effects! (bart-vfx) — https://www.youtube.com/watch?v=YXOSnWXWo_I&t=308s (5:08–6:52)

In After Effects (dalla fonte):
- Shape con Shift, fill disattivato, stroke attivato
- Stroke width a 4 px, poi valore più basso (3)
- Colore bianco
- Pen tool per aggiungere il manico e unire i layer
- Line cap impostato su round
- Strumento ellisse senza fill, poi strumento penna per la linea del manico
- Round cap sul layer shape dalla proprieta di forma
- Keyframe di posizione e rotazione, allineati alla espansione della barra; incollare l'espressione in entrambe le proprieta
- Keyframe di scala con S: scalare in giu, poi tornare, copiare il primo keyframe e incollarlo, poi espandere i keyframe e applicare l'espressione

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `icona` (svg, dentro `frame`)
- `cerchio` (path, dentro `icona`)
- `manico` (path, dentro `icona`)

## 7. Principio di animazione
Un cerchio a solo contorno bianco (3-4 px) più un manico con cap rotondo forma la lente; può muoversi con posizione e rotazione e ricevere un breve schiacciamento di scala.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `icona.translate`: t=`0` → `distanza`; t=`0.65` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]
- `icona.rotate`: t=`0` → `rotazione`; t=`0.65` → `0` (`easing`); t=`1` → `0`
- `icona.scale`: t=`0` → `1`; t=`0.65` → `1`; t=`0.8` → `schiacciamento` (`power2.inOut`); t=`1` → `1` (`back.out(1.5)`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `colore` | color | "#ffffff" | Colore del tratto |
| `spessore` | number | 4 | Spessore del tratto (px; il video passa da 4 a 3) |
| `dimensione` | number | 420 | Dimensione dell'icona (px) |
| `direction` | enum | "right" | Da dove arriva |
| `distanza` | number | 320 | Distanza di partenza (px) |
| `rotazione` | number | -30 | Rotazione iniziale (°) |
| `schiacciamento` | number | 0.88 | Scala minima dello schiacciamento |
| `easing` | easing | "expo.out" | Easing dell'arrivo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Default dai valori del video: tratto bianco da 4 px (il video scende a 3: impostare «spessore» a 3), cap rotondo sul manico.
- Il video incolla un'espressione di rimbalzo su posizione e rotazione; qui l'arrivo è expo.out e il ritorno della scala usa back.out(1.5): approssimazione dichiarata. Distanza, rotazione iniziale, scala minima e durata sono stime.
- Cerchio e manico sono due path separati: l'uscita non è modellata.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `magnifier-icon`, `magnifier-icon--dall-alto`, `magnifier-icon--rosso-spessa`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/magnifier-icon/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/magnifier-icon/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/magnifier-icon/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 1 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/magnifier-icon/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
