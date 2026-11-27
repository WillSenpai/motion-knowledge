---
id: motion-194
slug: rotated-3d-text-fade
name: Rotated 3D Text Fade
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «rotated-3d-text-fade»)"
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
keywords: ["testo","ruotato","con","dissolvenza","rotated","text","fade","3d"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Rotated 3D Text Fade

## Ricerca · testo ruotato con dissolvenza rotated text fade 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-194`, categoria testo. Testo ruotato di lato nello spazio 3D che compare e svanisce con opacità e Easy Ease: visibile solo in alcuni istanti.

## 2. Obiettivo visivo
Il testo in 3D, ruotato di lato, compare e svanisce con opacità e easing morbido, visibile solo in alcuni istanti.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo ruotato, invisibile.
- Fine: Testo di nuovo invisibile dopo la tenuta.

## 5. Riferimenti e provenienza
- Creating From Scratch by BartVFX (bart-vfx) — https://www.youtube.com/watch?v=_X2sGlpk7a4&t=168s (2:48–3:52)

In After Effects (dalla fonte):
- Duplicare il testo e attivarne la visualizzazione nella seconda finestra
- Testo ruotato in 3D per essere di fronte alla camera
- Keyframe di opacita con F9 (Easy Ease); font medium e dimensione ridotta

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Il testo in 3D, ruotato di lato, compare e svanisce con opacità e easing morbido, visibile solo in alcuni istanti.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `testo.rotateY`: t=`0` → `rotazioneY`; t=`1` → `rotazioneY` (`linear`)
- `testo.opacity`: t=`0` → `0`; t=`0.3` → `1` (`easing`); t=`0.7` → `1`; t=`1` → `0` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "DEPTH" | Testo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `rotazioneY` | number | -60 | Rotazione Y (°) |
| `prospettiva` | number | 1400 | Prospettiva (px) |
| `easing` | easing | "power2.inOut" | Easing dell'opacità (Easy Ease) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 160 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Rotazione, tenuta (30 % in, 30 % out), durata e dimensione sono stimati: il tutorial dice solo «ruotato in 3D», opacità con Easy Ease (F9), font medium e dimensione ridotta.
- La camera è la prospettiva CSS del frame (come in card-flip-3d). Il testo duplicato per la seconda finestra non è modellato.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `rotated-3d-text-fade`, `rotated-3d-text-fade--inclinato-destra`, `rotated-3d-text-fade--prospettiva-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/rotated-3d-text-fade/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/rotated-3d-text-fade/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/rotated-3d-text-fade/previews/default/confronto.json)
- [confronto inclinato-destra](../library/techniques/rotated-3d-text-fade/previews/inclinato-destra/confronto.json)
- [confronto prospettiva-forte](../library/techniques/rotated-3d-text-fade/previews/prospettiva-forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): motori coerenti) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/rotated-3d-text-fade/previews/default/foglio.jpg) · [inclinato-destra](../library/techniques/rotated-3d-text-fade/previews/inclinato-destra/foglio.jpg) · [prospettiva-forte](../library/techniques/rotated-3d-text-fade/previews/prospettiva-forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
