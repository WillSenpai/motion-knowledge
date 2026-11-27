---
id: motion-237
slug: stretch-pop-larghezza
name: Pop stirato in larghezza
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «stretch-pop-larghezza»)"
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
keywords: ["pop","stirato","larghezza","stretch","scala non uniforme","orizzontale","superamento","overshoot"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Pop stirato in larghezza

## Ricerca · pop stirato larghezza stretch scala non uniforme orizzontale superamento overshoot

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-237`, categoria testo. Il testo si spalanca in orizzontale da larghezza zero, supera la larghezza finale (125%) in 3 fotogrammi e torna al 100% in altri 3, ad altezza fissa, con sfocatura di movimento orizzontale. Effetto Transform con Uniform Scale spento in After Effects.

## 2. Obiettivo visivo
Effetto Transform con scala non uniforme: larghezza 0 → 125 in 3 frame → 100 in 3 frame, altezza fissa: il testo si spalanca in orizzontale con un superamento; shutter angle alto per il motion blur; salvato come preset.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo con larghezza zero (invisibile).
- Fine: Testo a larghezza naturale, nitido.

## 5. Riferimenti e provenienza
- Stretching Text Effect in After Effects | Text Bounce Effect (smertimba-testi) — https://www.youtube.com/watch?v=F-1PmHuIwrs&t=0s (0:00–0:58)

In After Effects (dalla fonte):
- Effect Transform sul testo
- Uncheck Uniform Scale
- Scale Width 0 → 125 (3 frame) → 100 (3 frame)
- Uncheck Use Composition Shutter Angle, alzarlo
- Animation > Save Animation Preset

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `mb` (filter, dentro `frame`)
- `gruppo` (group, dentro `frame`)
- `testo` (text, dentro `gruppo`)

## 7. Principio di animazione
Effetto Transform con scala non uniforme: larghezza 0 → 125 in 3 frame → 100 in 3 frame, altezza fissa: il testo si spalanca in orizzontale con un superamento; shutter angle alto per il motion blur; salvato come preset.

## 8. Scomposizione temporale
Default: 7 fotogrammi a 30 fps (0-6).

## 9. Keyframe e trasformazioni
- `testo.scaleX`: t=`0` → `0`; t=`0.5` → `picco` (`easing`); t=`1` → `1` (`power2.inOut`)
- `mb.stdDeviation`: t=`0` → [`sfocatura`, `0`]; t=`0.5` → [`sfocatura`, `0`] (`power2.out`); t=`1` → [`0`, `0`] (`power2.out`)

## 10. Curve di easing
- `easing`: power3.out (alternative: expo.out, power4.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "POP" | Testo |
| `durationInFrames` | integer | 7 | Durata (fotogrammi; 7 = due tratti da 3) |
| `picco` | number | 1.25 | Larghezza al superamento (1 = 100%) |
| `sfocatura` | number | 24 | Sfocatura di movimento orizzontale (px) |
| `easing` | easing | "power3.out" | Curva dell'apertura |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#101318" | Sfondo |

## 13. Limitazioni tecniche
- 0 → 125 → 100 in tratti di 3 fotogrammi vengono dal tutorial (valido con durata 7; con altre durate i due tratti restano uguali). Dopo l'ultimo fotogramma il testo resta fermo.
- Lo shutter angle alto è approssimato con una sfocatura direzionale orizzontale di intensità stimata.
- Dimensione e curve sono stimate.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `stretch-pop-larghezza`, `stretch-pop-larghezza--estremo`, `stretch-pop-larghezza--lento`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/stretch-pop-larghezza/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/stretch-pop-larghezza/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/stretch-pop-larghezza/previews/default/confronto.json)
- [confronto estremo](../library/techniques/stretch-pop-larghezza/previews/estremo/confronto.json)
- [confronto lento](../library/techniques/stretch-pop-larghezza/previews/lento/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9986 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio default guardato; il pop è rapidissimo (6 fotogrammi): nei fotogrammi campionati si vede soprattutto il motion blur, non la fase stretta) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/stretch-pop-larghezza/previews/default/foglio.jpg) · [estremo](../library/techniques/stretch-pop-larghezza/previews/estremo/foglio.jpg) · [lento](../library/techniques/stretch-pop-larghezza/previews/lento/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
