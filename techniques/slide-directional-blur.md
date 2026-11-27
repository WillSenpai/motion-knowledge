---
id: motion-010
slug: slide-directional-blur
name: Slide Directional Blur
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 21 video (voce di catalogo «slide-in-eased-entrance»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related:
  - testo-scorrimento-sfocatura
composable_with: []
alternative_to:
  - testo-scorrimento-sfocatura
derived_from: []
replaced_by: []
keywords: ["con","direzionale","direzione","eased","easing","entrance","entrata","ingresso","motion blur","movimento","picco","scorre","scorrimento","sfocatura","slide","testo","directional","blur"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Slide Directional Blur

## Ricerca · con direzionale direzione eased easing entrance entrata ingresso motion blur movimento picco scorre scorrimento sfocatura slide testo directional blur

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-010`, categoria transizione. Un elemento entra scorrendo da un lato con partenza di colpo e frenata morbida (picco di velocità iniziale). Durante il moto è sfocato solo nella direzione dello scorrimento, come un motion blur. Entrata tipica di loghi, testi e notifiche nei tutorial di Bart_VFX.

## 2. Obiettivo visivo
Un elemento (logo, testo, notifica, cornice, foglio) entra scorrendo dal basso o da destra con keyframe di posizione e picco di velocità a sinistra: parte di colpo e frena morbido, in pochi frame (circa 10-25). Spesso accompagnato da fade di opacità da 0, leggera rotazione (da -90 o da pochi gradi a 0) o scala, e da motion blur per ammorbidire l'entrata. Variante del testo a scorrimento con sfocatura direzionale.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo fuori campo, sfocato nella direzione del moto, invisibile.
- Fine: Testo a riposo, nitido.

## 5. Riferimenti e provenienza
- Steal that Viral 3D Editing Technique (bart-vfx) — https://www.youtube.com/watch?v=490urb9DaxU&t=105s (1:45–2:31)
- Master the Viral IG Effect (bart-vfx) — https://www.youtube.com/watch?v=99R13T6YZ4o&t=68s (1:08–1:33)
- How To Edit Perfect Visual Hooks for Instagram in 2025 (bart-vfx) — https://www.youtube.com/watch?v=AKuqqPuciy0&t=153s (2:33–3:14)
- Learn Movement and Transitions for 3D Scenes (bart-vfx) — https://www.youtube.com/watch?v=DzSmyKPqCa0&t=204s (3:24–3:44)
- This animation opens Iman Gadzhi�s most popular video (bart-vfx) — https://www.youtube.com/watch?v=ERzbAhSttC4&t=491s (8:11–8:32)
- You Need This Editing Style in Your Videos (bart-vfx) — https://www.youtube.com/watch?v=F6t0c6EhEUw&t=163s (2:43–3:36)

In After Effects (dalla fonte):
- Alt+Shift+P sui due fogli per i keyframe di position; posizione chiusa all'inizio e aperta dopo
- Selezionare i keyframe, F9 e picco a sinistra nel graph editor
- Velocizzare il movimento e verificare il tempo con l'animazione finale
- Keyframe di Position sul livello invertito
- Posizione spostata in X, verso destra all'inizio
- Selezionare i due keyframe, tasto destro > Keyframe Assistant > Easy Ease
- Graph Editor: trascinare il secondo keyframe a sinistra per creare un picco a sinistra
- Reset della posizione prima di applicare le varianti
- Alt+Shift+P per keyframe di posizione
- Slide da destra con keyframe all'inizio

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Un elemento (logo, testo, notifica, cornice, foglio) entra scorrendo dal basso o da destra con keyframe di posizione e picco di velocità a sinistra: parte di colpo e frena morbido, in pochi frame (circa 10-25). Spesso accompagnato da fade di opacità da 0, leggera rotazione (da -90 o da pochi gradi a 0) o scala, e da motion blur per ammorbidire l'entrata. Variante del testo a scorrimento con sfocatura direzionale.

## 8. Scomposizione temporale
Default: 20 fotogrammi a 30 fps (0-19).

## 9. Keyframe e trasformazioni
- `testo.translate`: t=`0` → `direzione` (per opzione); t=`1` → [`0`, `0`] (`easing`)
- `fx.stdDeviation`: t=`0` → `direzione` (per opzione); t=`1` → [`0`, `0`] (`easing`)
- `testo.opacity`: t=`0` → `0`; t=`0.2` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, cubic-bezier(0.16, 1, 0.3, 1)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SLIDE" | Testo |
| `durationInFrames` | integer | 20 | Durata (fotogrammi) |
| `direzione` | enum | "destra" | Da dove entra |
| `distanza` | number | 700 | Distanza (px) |
| `easing` | easing | "expo.out" | Easing (picco di velocità all'inizio) |
| `sfocatura` | number | 60 | Sfocatura iniziale nella direzione del moto (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- La sfocatura è un filtro SVG (feGaussianBlur con deviazione diversa su X e Y), identico nei due motori. In HyperFrames usa il campionatore.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `slide-directional-blur`, `slide-directional-blur--basso`, `slide-directional-blur--sinistra`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/slide-directional-blur/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/slide-directional-blur/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[testo-scorrimento-sfocatura]]
### ALTERNATIVE_TO
- [[testo-scorrimento-sfocatura]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto basso](../library/techniques/slide-directional-blur/previews/basso/confronto.json)
- [confronto default](../library/techniques/slide-directional-blur/previews/default/confronto.json)
- [confronto sinistra](../library/techniques/slide-directional-blur/previews/sinistra/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9982 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (foglio default: sfocatura solo orizzontale che si dissolve, identica nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [basso](../library/techniques/slide-directional-blur/previews/basso/foglio.jpg) · [default](../library/techniques/slide-directional-blur/previews/default/foglio.jpg) · [sinistra](../library/techniques/slide-directional-blur/previews/sinistra/foglio.jpg)

## 19. Problemi noti
- In HyperFrames usa il campionatore (hf-seek): lo stato è ricalcolato a ogni seek.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
