---
id: motion-230
slug: char-scale-up-ramp
name: Lettere che crescono da zero a rampa
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 4 video (voce di catalogo «char-scale-up-ramp»)"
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
keywords: ["lettere","che","crescono","zero","rampa","char","scale","ramp","scala","da zero","scale up","per carattere","scale in from point","up"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Lettere che crescono da zero a rampa

## Ricerca · lettere che crescono zero rampa char scale ramp scala da zero scale up per carattere scale in from point up

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-230`, categoria testo. Ogni lettera cresce dal proprio centro da scala 0 (con o senza opacità 0) in sequenza, da sinistra o dal centro della parola (Scale In From Point).

## 2. Obiettivo visivo
Animatore di scala 0% (con o senza opacità 0) e range a rampa 1 s, Ease High 25-50%, Ease Low 100%: ogni lettera cresce dal suo centro in sequenza; il preset Scale In From Point parte dal centro della parola (ordine dal centro) o da sinistra.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Lettere a scala 0.
- Fine: Parola completa a scala 100%.

## 5. Riferimenti e provenienza
- 5 Title Animations in After Effects | After Effects Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=50jjngdM1Eo&t=195s (3:15–3:50)
- 10 Text Animations in After Effects | 10 Title Animations | After Effects Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=lRYGnwitZpY&t=60s (1:00–1:25)
- Scale Text Animation in After Effects | Text Animation Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=r3Hs9eP3muk&t=0s (0:00–1:00)
- 5 BEST TEXT ANIMATION PRESETS in After Effects (smertimba-testi) — https://www.youtube.com/watch?v=OknCLOVI9RY&t=60s (1:00–1:30)

In After Effects (dalla fonte):
- Scale 0, Opacity 0
- Offset -100 → 100%
- Ramp Up, Ease High 25, Ease Low 100
- Scale 0%
- Ramp Up 50/100
- Animate > Scale 0%
- Offset -100% → 100% in 1 s
- Ramp Up, Ease High 50%, Ease Low 100%
- Motion blur
- Animate In: Scale In From Point

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `chars` (text-split, dentro `frame`)

## 7. Principio di animazione
Animatore di scala 0% (con o senza opacità 0) e range a rampa 1 s, Ease High 25-50%, Ease Low 100%: ogni lettera cresce dal suo centro in sequenza; il preset Scale In From Point parte dal centro della parola (ordine dal centro) o da sinistra.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `chars.scale` (stagger): t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `chars.opacity` (stagger): t=`0` → `0`; t=`1` → `1` (`easing`)

## 10. Curve di easing
- `easing`: power4.out (alternative: expo.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SCALE UP" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `staggerFrames` | integer | 2 | Ritardo tra lettere (fotogrammi) |
| `ordine` | enum | "normal" | Ordine delle lettere |
| `scalaIniziale` | number | 0 | Scala iniziale |
| `conOpacita` | boolean | true | Anche opacità da 0 |
| `easing` | easing | "power4.out" | Curva (Ease High 50, Low 100) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 140 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Stagger (2 fotogrammi), dimensione e power4.out (resa di Ease High 50 / Low 100) sono stime; durata 1 s dal tutorial.
- Motion blur non modellato.
- La crescita parte dal centro di ogni lettera; l'ordine «center» approssima Scale In From Point dal centro della parola.
- durationInFrames - staggerFrames × ultimo rango ≥ 2.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `char-scale-up-ramp`, `char-scale-up-ramp--dal-centro`, `char-scale-up-ramp--solo-scala`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/char-scale-up-ramp/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/char-scale-up-ramp/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto dal-centro](../library/techniques/char-scale-up-ramp/previews/dal-centro/confronto.json)
- [confronto default](../library/techniques/char-scale-up-ramp/previews/default/confronto.json)
- [confronto solo-scala](../library/techniques/char-scale-up-ramp/previews/solo-scala/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9997 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio default guardato; lettere che crescono da zero in sequenza) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [dal-centro](../library/techniques/char-scale-up-ramp/previews/dal-centro/foglio.jpg) · [default](../library/techniques/char-scale-up-ramp/previews/default/foglio.jpg) · [solo-scala](../library/techniques/char-scale-up-ramp/previews/solo-scala/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
