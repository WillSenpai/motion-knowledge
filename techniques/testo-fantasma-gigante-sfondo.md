---
id: motion-247
slug: testo-fantasma-gigante-sfondo
name: Eco gigante del testo come sfondo
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «testo-fantasma-gigante-sfondo»)"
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
keywords: ["eco","gigante","del","testo","come","sfondo","fantasma","rilievo","ombra morbida","testo enorme","ghost"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Eco gigante del testo come sfondo

## Ricerca · eco gigante del testo come sfondo fantasma rilievo ombra morbida testo enorme ghost

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-247`, categoria testo. Una copia del titolo ingrandita all'800%, dello stesso colore dello sfondo, con un'ombra morbida senza distanza al 20% di opacità: un'eco tipografica gigante, appena visibile, dietro il titolo che sale al suo posto.

## 2. Obiettivo visivo
Una copia del titolo scalata all'800%, dello stesso colore dello sfondo, con ombra morbida (distanza 0, softness 500) al 20% di opacità: un'eco tipografica gigante, appena visibile, dietro il titolo animato.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo l'eco gigante sullo sfondo; titolo trasparente e più in basso.
- Fine: Titolo a riposo sopra l'eco.

## 5. Riferimenti e provenienza
- Snappy Text Animation Tutorial in After Effects | Typography Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=y8LWMIcfZbQ&t=150s (2:30–4:15)

In After Effects (dalla fonte):
- Solido BG azzurro chiaro
- Ctrl+D testo, scala 800%, colore = BG
- Drop Shadow distanza 0, softness 500
- Opacità livello 20%

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `eco` (group, dentro `frame`)
- `ecoTesto` (text, dentro `eco`)
- `titolo` (text, dentro `frame`)

## 7. Principio di animazione
Una copia del titolo scalata all'800%, dello stesso colore dello sfondo, con ombra morbida (distanza 0, softness 500) al 20% di opacità: un'eco tipografica gigante, appena visibile, dietro il titolo animato.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `eco.opacity`: t=`0` → `opacitaEco`; t=`1` → `opacitaEco`
- `eco.shadow`: t=`0` → [`0`, `0`, `morbidezza`, `1`]; t=`1` → [`0`, `0`, `morbidezza`, `1`]
- `ecoTesto.scale`: t=`0` → `scalaEco`; t=`1` → `scalaEco`
- `titolo.translate`: t=`0` → [`0`, `60`]; t=`0.5` → [`0`, `0`] (`easing`)
- `titolo.opacity`: t=`0` → `0`; t=`0.35` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "ECHO" | Testo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `scalaEco` | number | 8 | Scala dell'eco (8 = 800%) |
| `morbidezza` | number | 60 | Morbidezza dell'ombra (px) |
| `opacitaEco` | number | 0.2 | Opacità dell'eco |
| `coloreOmbra` | color | "#0d3552" | Colore dell'ombra |
| `easing` | easing | "expo.out" | Easing del titolo |
| `color` | color | "#0d2233" | Colore del titolo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione del titolo (px) |
| `background` | color | "#a9d8f0" | Sfondo (anche colore dell'eco) |

## 13. Limitazioni tecniche
- Ombra e opacità stanno su un gruppo non scalato: sull'elemento scalato la sfocatura verrebbe moltiplicata per la scala.
- Softness 500 di After Effects tradotta in 60 px di drop-shadow (stima); colore dell'ombra, colori e animazione di entrata del titolo sono stime.
- Con testi diversi si vedono porzioni diverse delle lettere giganti: regolare scalaEco.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `testo-fantasma-gigante-sfondo`, `testo-fantasma-gigante-sfondo--eco-marcata`, `testo-fantasma-gigante-sfondo--notte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/testo-fantasma-gigante-sfondo/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/testo-fantasma-gigante-sfondo/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/testo-fantasma-gigante-sfondo/previews/default/confronto.json)
- [confronto eco-marcata](../library/techniques/testo-fantasma-gigante-sfondo/previews/eco-marcata/confronto.json)
- [confronto notte](../library/techniques/testo-fantasma-gigante-sfondo/previews/notte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9977 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio guardato; eco gigante del testo in rilievo d'ombra sullo sfondo, titolo che compare sopra) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/testo-fantasma-gigante-sfondo/previews/default/foglio.jpg) · [eco-marcata](../library/techniques/testo-fantasma-gigante-sfondo/previews/eco-marcata/foglio.jpg) · [notte](../library/techniques/testo-fantasma-gigante-sfondo/previews/notte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
