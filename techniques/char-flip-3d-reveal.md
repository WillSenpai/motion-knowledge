---
id: motion-232
slug: char-flip-3d-reveal
name: Lettere che girano in 3D (flip per carattere)
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 3 video (voce di catalogo «char-flip-3d-reveal»)"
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
keywords: ["lettere","che","girano","flip","per","carattere","char","reveal","rotazione 3d","carta","asse Y","asse X","per character 3D","card flip","prospettiva","3d"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Lettere che girano in 3D (flip per carattere)

## Ricerca · lettere che girano flip per carattere char reveal rotazione 3d carta asse Y asse X per character 3D card flip prospettiva 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-232`, categoria testo. Per-character 3D: ogni lettera ruota dal profilo (rotazione Y -90°, o X -90°) verso lo spettatore mentre compare, in sequenza.

## 2. Obiettivo visivo
Per-character 3D, rotazione Y ±90° (o X -90°) e opacità 0, range a rampa 1 s Ease 50/50 o 50/100: ogni lettera ruota dal profilo verso lo spettatore in sequenza; preset 3D Rotate by Character X.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Lettere di profilo e invisibili.
- Fine: Testo frontale e opaco.

## 5. Riferimenti e provenienza
- Text Flip Animation in After Effects | Text Animation | Text Reveal (smertimba-testi) — https://www.youtube.com/watch?v=xdSx_c_V3NM&t=0s (0:00–1:50)
- 10 Text Animations in After Effects | 10 Title Animations | After Effects Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=lRYGnwitZpY&t=305s (5:05–5:30)
- 5 BEST TEXT ANIMATION PRESETS in After Effects (smertimba-testi) — https://www.youtube.com/watch?v=OknCLOVI9RY&t=125s (2:05–2:25)

In After Effects (dalla fonte):
- Animate > Enable Per-character 3D
- Animate > Rotation Y 90, Add Opacity 0
- Offset -100 → 100% in 1 s, Ramp Up, Ease 50/50
- Variante X rotation -90
- Motion blur (renderer Classic 3D)
- Enable Per-character 3D
- Rotation Y -90, opacity 0
- Ramp Up, Ease 50/100
- 3D Text > 3D Rotating in by Character X

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `chars` (text-split, dentro `frame`)

## 7. Principio di animazione
Per-character 3D, rotazione Y ±90° (o X -90°) e opacità 0, range a rampa 1 s Ease 50/50 o 50/100: ogni lettera ruota dal profilo verso lo spettatore in sequenza; preset 3D Rotate by Character X.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `chars.rotateY` (stagger): t=`0` → `rotazioneY`; t=`1` → `0` (`easing`)
- `chars.rotateX` (stagger): t=`0` → `rotazioneX`; t=`1` → `0` (`easing`)
- `chars.opacity` (stagger): t=`0` → `0`; t=`1` → `1` (`easing`)

## 10. Curve di easing
- `easing`: power3.out (alternative: power2.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FLIP 3D" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `staggerFrames` | integer | 3 | Ritardo tra lettere (fotogrammi) |
| `rotazioneY` | number | -90 | Rotazione Y iniziale (°) |
| `rotazioneX` | number | 0 | Rotazione X iniziale (°) |
| `prospettiva` | number | 1200 | Prospettiva (px) |
| `easing` | easing | "power3.out" | Curva (Ease 50/50) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 160 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Stagger, prospettiva, dimensione e power3.out sono stime (Ease 50/50 o 50/100 nel tutorial); durata 1 s e angoli ±90° dal tutorial.
- La prospettiva CSS è sul contenitore del testo (punto di fuga comune); ogni lettera ruota attorno al proprio centro, l'anchor per lettera non è regolabile. Motion blur non modellato.
- durationInFrames - staggerFrames × (lettere - 1) ≥ 2.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `char-flip-3d-reveal`, `char-flip-3d-reveal--asse-x`, `char-flip-3d-reveal--da-destra`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/char-flip-3d-reveal/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/char-flip-3d-reveal/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto asse-x](../library/techniques/char-flip-3d-reveal/previews/asse-x/confronto.json)
- [confronto da-destra](../library/techniques/char-flip-3d-reveal/previews/da-destra/confronto.json)
- [confronto default](../library/techniques/char-flip-3d-reveal/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio default guardato; lettere che entrano ruotando in Y con dissolvenza; la rotazione si legge poco nei fotogrammi campionati) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [asse-x](../library/techniques/char-flip-3d-reveal/previews/asse-x/foglio.jpg) · [da-destra](../library/techniques/char-flip-3d-reveal/previews/da-destra/foglio.jpg) · [default](../library/techniques/char-flip-3d-reveal/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
