---
id: motion-005
slug: wiggly-letters
name: Wiggly Letters
category: kinetic-typography
difficulty: beginner
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "Bart_VFX, «That Text Animation Will Get You Views» (0:00-1:30)"
source_license: tecnica ricostruita da tutorial; nessun materiale del video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related:
  - character-stagger
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["lettere","tremolio","oscillazione","saltellanti","wiggle","wiggly selector","text animator","jumpy","letters","wiggly"]
tags: [motion-design, after-effects-inspired, kinetic-typography]
generated_by: genera-note
updated: 2026-11-27
---
# Wiggly Letters

## Ricerca · lettere tremolio oscillazione saltellanti wiggle wiggly selector text animator jumpy letters wiggly

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-005`, categoria kinetic-typography. Lettere (o parole) che tremolano ciascuna per conto suo in posizione e rotazione, come il Wiggly Selector di un Text Animator di After Effects (Position + Rotation). Con posterizeFps il tremolio va a scatti, nell'effetto «saltellante».

## 2. Obiettivo visivo
Ogni lettera oscilla in posizione Y e in rotazione con un rumore proprio; aumentando l'intensità o portando il tremolio a scatti le lettere «saltellano». Con le parole come unità si muovono parole intere.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo fermo (ampiezza 0).
- Fine: Ogni lettera oscilla con il suo rumore (seme diverso per figlio); il tremolio non si ferma: è un effetto continuo, non un'entrata.

## 5. Riferimenti e provenienza
- That Text Animation Will Get You Views (Bart_VFX) — https://www.youtube.com/watch?v=dRN7OxPXjVE (0:00–1:30)

In After Effects (dalla fonte):
- Text > Animate > Position
- Add > Property > Rotation
- Add > Selector > Wiggly
- Wiggles/Second 2 (5 = più nervoso)
- Mode: Add per lettere saltellanti
- Based On: Words per muovere le parole
- Tracking come variante (lettere che si stringono)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `lettere` (text-split, dentro `frame`)

## 7. Principio di animazione
Ogni lettera oscilla in posizione Y e in rotazione con un rumore proprio; aumentando l'intensità o portando il tremolio a scatti le lettere «saltellano». Con le parole come unità si muovono parole intere.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59); movimento a scatti con `posterizeFps`.

## 9. Keyframe e trasformazioni
- `lettere.wiggle`: t=`0` → [`0`, `0`, `frequenza`, `0`]; t=`entrataFrazione` → [`ampiezzaX`, `ampiezzaY`, `frequenza`, `rotazione`] (`power2.out`); t=`1` → [`ampiezzaX`, `ampiezzaY`, `frequenza`, `rotazione`]

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "WIGGLE" | Testo |
| `unita` | enum | "chars" | Tremano le lettere o le parole |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `ampiezzaX` | number | 0 | Ampiezza orizzontale (px) |
| `ampiezzaY` | number | 28 | Ampiezza verticale (px) |
| `rotazione` | number | 10 | Ampiezza della rotazione (°) |
| `frequenza` | number | 2 | Oscillazioni al secondo (Wiggles/Second) |
| `entrataFrazione` | number | 0.15 | Quota della durata in cui il tremolio cresce da 0 |
| `posterizeFps` | number | 0 | Posterize Time (fps del tremolio; 0 = continuo, 8-12 = saltellante) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 160 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Rumore deterministico (seme), mai Math.random: lo stesso fotogramma è identico in ogni render e nei due motori.
- In HyperFrames usa il campionatore (hf-seek): GSAP non ha un tween per il rumore.
- Effetto continuo: la dottrina vieta il moto a vuoto; usarlo su una parola con una ragione (energia, comicità), per un tempo breve.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `wiggly-letters`, `wiggly-letters--parole`, `wiggly-letters--posterize12`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/wiggly-letters/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/wiggly-letters/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[character-stagger]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/wiggly-letters/previews/default/confronto.json)
- [confronto parole](../library/techniques/wiggly-letters/previews/parole/confronto.json)
- [confronto posterize12](../library/techniques/wiggly-letters/previews/posterize12/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9989 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (foglio posterize12: lettere con pose diverse, identiche nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/wiggly-letters/previews/default/foglio.jpg) · [parole](../library/techniques/wiggly-letters/previews/parole/foglio.jpg) · [posterize12](../library/techniques/wiggly-letters/previews/posterize12/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
