---
id: motion-136
slug: glow-colorato
name: Alone colorato dietro il logo
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «glow-colorato»)"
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
keywords: ["alone","colorato","dietro","logo","glow"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Alone colorato dietro il logo

## Ricerca · alone colorato dietro logo glow

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-136`, categoria effetto. Un glow con colori personalizzati (Glow Colors A e B, o un cerchio del colore del logo con Optical Glow) crea un alone colorato, per esempio blu freddo, attorno al soggetto. Un cerchio sfocato del colore scelto sta dietro il logo e compare con un'opacità animata; un glow interno stretto sul logo completa l'effetto (Deep Glow).

## 2. Obiettivo visivo
Un glow con colori personalizzati (Glow Colors A e B, o un cerchio del colore del logo con Optical Glow) crea un alone colorato, per esempio blu freddo, attorno al soggetto. Si abbina a un Deep Glow interno.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Logo senza alone.
- Fine: Alone colorato sfocato dietro il logo, più un piccolo glow interno dello stesso colore.

## 5. Riferimenti e provenienza
- Emphasize Assets with that Glow Technique (bart-vfx) — https://www.youtube.com/watch?v=Ql5giJKHQIc&t=70s (1:10–1:34)
- How to actually make Banger Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=gyo7An-3XrM&t=247s (4:07–4:27)

In After Effects (dalla fonte):
- applicare Deep Glow al logo
- creare un'ellisse al centro, ricentrarla
- prendere il colore dal logo con il picker, cerchio sotto il logo
- applicare Optical Glow (Red Giant) al cerchio, aumentare Amount e Size
- keyframe di opacita sul glow, Easy Ease
- Glow con Radius 230
- Glow Colors impostato su A and B, colore A bluastro

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `alone` (shape, dentro `frame`)
- `logo` (text, dentro `frame`)

## 7. Principio di animazione
Un glow con colori personalizzati (Glow Colors A e B, o un cerchio del colore del logo con Optical Glow) crea un alone colorato, per esempio blu freddo, attorno al soggetto. Si abbina a un Deep Glow interno.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `alone.blur`: t=`0` → `raggio`; t=`1` → `raggio`
- `alone.opacity`: t=`0` → `0`; t=`1` → `opacita` (`easing`)
- `logo.shadow`: t=`0` → [`0`, `0`, `raggioInterno`, `0`]; t=`1` → [`0`, `0`, `raggioInterno`, `intensitaInterno`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LOGO" | Testo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing dell'opacità |
| `raggio` | number | 230 | Raggio del glow (px) |
| `opacita` | number | 0.85 | Opacità finale dell'alone (0-1) |
| `coloreAlone` | color | "#3d7bff" | Colore dell'alone (Glow Color A) |
| `diametro` | number | 520 | Diametro del cerchio (px) |
| `intensitaInterno` | number | 0.6 | Intensità del glow interno (0-1) |
| `raggioInterno` | number | 40 | Raggio del glow interno (px) |
| `color` | color | "#f4efe6" | Colore del logo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#07090f" | Sfondo |

## 13. Limitazioni tecniche
- Valore di Bart: Glow Radius 230 (default di «raggio», usato come sfocatura in px del cerchio). Il blu freddo (#3d7bff) è stimato: Bart dice «bluastro».
- Optical Glow (Red Giant) e Deep Glow sono plugin a pagamento: l'alone è un cerchio con blur() e il glow interno un drop-shadow, approssimazioni dichiarate. Amount e Size sono assorbiti da raggio e opacità.
- Glow Colors A/B: si usa un solo colore (A); B non è modellato.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `glow-colorato`, `glow-colorato--alone-ristretto`, `glow-colorato--rosso-caldo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/glow-colorato/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/glow-colorato/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto alone-ristretto](../library/techniques/glow-colorato/previews/alone-ristretto/confronto.json)
- [confronto default](../library/techniques/glow-colorato/previews/default/confronto.json)
- [confronto rosso-caldo](../library/techniques/glow-colorato/previews/rosso-caldo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9952 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [alone-ristretto](../library/techniques/glow-colorato/previews/alone-ristretto/foglio.jpg) · [default](../library/techniques/glow-colorato/previews/default/foglio.jpg) · [rosso-caldo](../library/techniques/glow-colorato/previews/rosso-caldo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
