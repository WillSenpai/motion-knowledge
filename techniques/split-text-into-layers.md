---
id: motion-116
slug: split-text-into-layers
name: Dividere il testo in livelli per parola o lettera
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «split-text-into-layers»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - character-stagger
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["dividere","testo","livelli","per","parola","lettera","split","text","into","layers"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Dividere il testo in livelli per parola o lettera

## Ricerca · dividere testo livelli per parola lettera split text into layers

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-116`, categoria testo. La frase è divisa in un elemento per parola (lo script Split Text) o per lettera (copie del livello con maschera rettangolare): ogni parte ha il proprio movimento sfalsato. Qui ogni parte sale dal basso con una piccola rotazione e dissolvenza, una dopo l'altra.

## 2. Obiettivo visivo
Si separa la frase in un livello per parola (script gratuito Split Text, o livelli centrati sulla stessa posizione) o per lettera (maschera rettangolare su copie del livello), così ogni parte ha il proprio movimento.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Parti invisibili, sotto la posizione finale e ruotate.
- Fine: Tutta la frase leggibile, ogni parte a riposo (translate [0, 0], rotazione 0).

## 5. Riferimenti e provenienza
- Top 1% of Video Editors Use This Method | After Effects (bart-vfx) — https://www.youtube.com/watch?v=DWvQGvRl1lI&t=224s (3:44–4:54)
- 5 Ways to Improve Your Editing Workflow | After Effects (bart-vfx) — https://www.youtube.com/watch?v=UO61KfSizao&t=83s (1:23–1:23)
- Master That Editing Style in 10 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=aa2G0AK_NEI&t=90s (1:30–1:50)

In After Effects (dalla fonte):
- Testo 'Season 5, out now' diviso in livelli separati per parola
- Paragrafo centrato e parole allineate alla posizione della parola superiore
- Espressione di posizione copiata dal frame e incollata con Alt+clic sul cronometro
- Usa lo script gratuito Split Text (Jake in Motion)
- Anima i layer parola per parola
- Rectangle tool sulla prima lettera
- Ctrl+D per duplicare il layer, doppio click sulla maschera e spostala a destra
- Ripeti per tutte le lettere, regolando la maschera per mostrare solo la lettera

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `parti` (text-split, dentro `frame`)

## 7. Principio di animazione
Si separa la frase in un livello per parola (script gratuito Split Text, o livelli centrati sulla stessa posizione) o per lettera (maschera rettangolare su copie del livello), così ogni parte ha il proprio movimento.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `parti.translate` (stagger): t=`0` → [`0`, `distanza`]; t=`1` → [`0`, `0`] (`easing`)
- `parti.rotate` (stagger): t=`0` → `rotazione`; t=`1` → `0` (`easing`)
- `parti.opacity` (stagger): t=`0` → `0`; t=`0.5` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SEASON 5 OUT NOW" | Testo (una sola riga) |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `unita` | enum | "words" | Divisione per parole o per lettere |
| `staggerFrames` | integer | 5 | Sfasamento tra una parte e la successiva (fotogrammi) |
| `distanza` | number | 120 | Distanza di partenza (% dell'altezza della parte) |
| `rotazione` | number | 6 | Rotazione iniziale (°) |
| `easing` | easing | "expo.out" | Easing dell'arrivo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 84 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il tutorial divide in livelli veri (script Split Text o maschere su copie del livello); qui è un solo text-split che anima ogni parola o lettera con lo stesso movimento sfalsato. Per movimenti diversi per parola servirebbero più elementi.
- Nessun valore numerico nelle fonti (valori vuoti): distanza, rotazione e sfasamento sono scelte creative, non valori di Bart.
- Una sola riga: il testo a capo dentro un text-split non va a capo. Con lo stagger la durata deve restare ≥ stagger × (parti−1) + 2: per la divisione per lettere ridurre lo stagger (es. 2).
- Si sovrappone in parte a «character-stagger» (solo lettere, solo traslazione): qui scelta parola/lettera e rotazione.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `split-text-into-layers`, `split-text-into-layers--lento`, `split-text-into-layers--per-lettera`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/split-text-into-layers/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/split-text-into-layers/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[character-stagger]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/split-text-into-layers/previews/default/confronto.json)
- [confronto lento](../library/techniques/split-text-into-layers/previews/lento/confronto.json)
- [confronto per-lettera](../library/techniques/split-text-into-layers/previews/per-lettera/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9996 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/split-text-into-layers/previews/default/foglio.jpg) · [lento](../library/techniques/split-text-into-layers/previews/lento/foglio.jpg) · [per-lettera](../library/techniques/split-text-into-layers/previews/per-lettera/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
