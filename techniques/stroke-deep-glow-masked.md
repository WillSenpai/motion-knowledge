---
id: motion-192
slug: stroke-deep-glow-masked
name: Stroke Deep Glow Masked
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «stroke-deep-glow-masked»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["contorno","con","deep","glow","mascherato","stroke","masked"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Stroke Deep Glow Masked

## Ricerca · contorno con deep glow mascherato stroke masked

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-192`, categoria effetto. Contorno rettangolare con bagliore (Deep Glow) limitato da una maschera ellittica sfumata: si illumina solo una parte del riquadro, con bordi morbidi. La maschera si apre da un punto.

## 2. Obiettivo visivo
Un contorno rettangolare con maschera sfumata e Deep Glow illumina solo una parte del riquadro con bordi morbidi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Maschera chiusa: nulla di visibile.
- Fine: Solo la parte del contorno dentro l'ellisse sfumata è visibile e illuminata dal bagliore.

## 5. Riferimenti e provenienza
- Watch Me Edit 3D Animation From Scratch: BartVFX (bart-vfx) — https://www.youtube.com/watch?v=UzSu6cfVEC8&t=390s (6:30–7:11)

In After Effects (dalla fonte):
- Duplicare il livello, strumento rettangolo per la maschera, Mask Feather sfumata
- Fill sostituito con Stroke
- Deep Glow sul livello, Radius 1500 e intensità circa 0.5

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `luce` (group, dentro `frame`)
- `riquadro` (shape, dentro `luce`)

## 7. Principio di animazione
Un contorno rettangolare con maschera sfumata e Deep Glow illumina solo una parte del riquadro con bordi morbidi.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `luce.mask`: t=`0` → [`maskX`, `maskY`, `1`, `1`, `sfumatura`]; t=`1` → [`maskX`, `maskY`, `maskRX`, `maskRY`, `sfumatura`] (`easing`)
- `riquadro.shadow`: t=`0` → [`0`, `0`, `raggioGlow`, `intensita`]; t=`1` → [`0`, `0`, `raggioGlow`, `intensita`]

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing dell'apertura |
| `larghezza` | number | 760 | Larghezza del riquadro (px) |
| `altezza` | number | 1000 | Altezza del riquadro (px) |
| `spessore` | number | 8 | Spessore del contorno (px) |
| `raggio` | number | 24 | Raggio degli angoli (px) |
| `coloreContorno` | color | "#ffd9b0" | Colore del contorno |
| `coloreGlow` | color | "#ff9d4d" | Colore del bagliore |
| `raggioGlow` | number | 60 | Raggio del bagliore (px) |
| `intensita` | number | 0.5 | Intensità (0-1) |
| `maskX` | number | 30 | Centro maschera X (%) |
| `maskY` | number | 30 | Centro maschera Y (%) |
| `maskRX` | number | 55 | Raggio maschera X (%) |
| `maskRY` | number | 40 | Raggio maschera Y (%) |
| `sfumatura` | number | 60 | Sfumatura della maschera (%) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- La maschera agisce su contorno e bagliore insieme (gruppo «luce»): fuori dall'ellisse non resta né il tratto né l'alone.
- Deep Glow (Radius 1500, intensità circa 0,5) è un plugin a pagamento: reso con drop-shadow di raggio 60 px, conversione stimata. Posizione e dimensione della maschera sono stimate; l'apertura animata è un'aggiunta per mostrare l'effetto (nel tutorial la maschera è statica).
- La maschera è ellittica; nel tutorial è rettangolare con Mask Feather.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `stroke-deep-glow-masked`, `stroke-deep-glow-masked--angolo-opposto`, `stroke-deep-glow-masked--bagliore-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/stroke-deep-glow-masked/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/stroke-deep-glow-masked/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto angolo-opposto](../library/techniques/stroke-deep-glow-masked/previews/angolo-opposto/confronto.json)
- [confronto bagliore-forte](../library/techniques/stroke-deep-glow-masked/previews/bagliore-forte/confronto.json)
- [confronto default](../library/techniques/stroke-deep-glow-masked/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9984 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [angolo-opposto](../library/techniques/stroke-deep-glow-masked/previews/angolo-opposto/foglio.jpg) · [bagliore-forte](../library/techniques/stroke-deep-glow-masked/previews/bagliore-forte/foglio.jpg) · [default](../library/techniques/stroke-deep-glow-masked/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
