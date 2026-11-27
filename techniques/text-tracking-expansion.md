---
id: motion-183
slug: text-tracking-expansion
name: Espansione del tracking
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «text-tracking-expansion»)"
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
keywords: ["espansione","del","tracking","text","expansion"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Espansione del tracking

## Ricerca · espansione del tracking text expansion

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-183`, categoria testo. Il tracking di una parola centrata si apre in entrambe le direzioni: le lettere si allontanano dal centro con curva a picco (partenza veloce, arresto lungo), come il Tracking Amount di After Effects keyframato su un paragrafo allineato al centro. Una lettera per parametro; ogni lettera trasla di (posizione - centro) × espansione px, quindi gli spazi crescono tutti della stessa quantità e il blocco resta centrato.

## 2. Obiettivo visivo
Il Tracking Amount viene keyframato con easing a picco su testo centrato, così le lettere si allontanano verso destra e sinistra.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Parola con spaziatura naturale, centrata.
- Fine: Ogni coppia di lettere vicine è distanziata di `espansione` px in più; il blocco resta centrato.

## 5. Riferimenti e provenienza
- I Will Recreate the First Reel That Pops Up on my Instagram Feed (bart-vfx) — https://www.youtube.com/watch?v=PIVW7eS1kZ8&t=537s (8:57–9:37)

In After Effects (dalla fonte):
- Paragrafo allineato al centro, così il tracking si espande in entrambe le direzioni
- Keyframe su Tracking Amount, spostare avanti e aumentare
- Easy Ease, grafico con picco sharp a sinistra

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `riga` (group, dentro `frame`)
- `l1` (text, dentro `riga`)
- `l2` (text, dentro `riga`)
- `l3` (text, dentro `riga`)
- `l4` (text, dentro `riga`)
- `l5` (text, dentro `riga`)
- `l6` (text, dentro `riga`)
- `l7` (text, dentro `riga`)
- `l8` (text, dentro `riga`)

## 7. Principio di animazione
Il Tracking Amount viene keyframato con easing a picco su testo centrato, così le lettere si allontanano verso destra e sinistra.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `l1.translate`: t=`0` → [`0`, `0`]; t=`1` → [`espansione`, `0`] (`easing`)
- `l2.translate`: t=`0` → [`0`, `0`]; t=`1` → [`espansione`, `0`] (`easing`)
- `l3.translate`: t=`0` → [`0`, `0`]; t=`1` → [`espansione`, `0`] (`easing`)
- `l4.translate`: t=`0` → [`0`, `0`]; t=`1` → [`espansione`, `0`] (`easing`)
- `l5.translate`: t=`0` → [`0`, `0`]; t=`1` → [`espansione`, `0`] (`easing`)
- `l6.translate`: t=`0` → [`0`, `0`]; t=`1` → [`espansione`, `0`] (`easing`)
- `l7.translate`: t=`0` → [`0`, `0`]; t=`1` → [`espansione`, `0`] (`easing`)
- `l8.translate`: t=`0` → [`0`, `0`]; t=`1` → [`espansione`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `lettera1` | string | "T" | Lettera 1 |
| `lettera2` | string | "R" | Lettera 2 |
| `lettera3` | string | "A" | Lettera 3 |
| `lettera4` | string | "C" | Lettera 4 |
| `lettera5` | string | "K" | Lettera 5 |
| `lettera6` | string | "I" | Lettera 6 |
| `lettera7` | string | "N" | Lettera 7 |
| `lettera8` | string | "G" | Lettera 8 |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing a picco (partenza veloce, arresto lungo) |
| `espansione` | number | 30 | Spazio aggiunto tra due lettere vicine (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il motore non anima letterSpacing: l'espansione è una traslazione per lettera (px) con moltiplicatore simmetrico (posizione - 3,5) × espansione. Il risultato equivale al tracking di un paragrafo centrato.
- Parola fissa di 8 lettere (un parametro per lettera: lettera1…lettera8). Una lettera vuota lascia il suo spazio.
- Valori non citati nel lotto, quindi stimati: durata 36 fotogrammi, espansione 30 px, easing expo.out (resa del «picco a sinistra» di Easy Ease), corpo 110 px.
- L'estensione finale è circa larghezza del testo + 7 × espansione: con font grandi tenerla entro 1080 px.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `text-tracking-expansion`, `text-tracking-expansion--altra-parola`, `text-tracking-expansion--ampio`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/text-tracking-expansion/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/text-tracking-expansion/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto altra-parola](../library/techniques/text-tracking-expansion/previews/altra-parola/confronto.json)
- [confronto ampio](../library/techniques/text-tracking-expansion/previews/ampio/confronto.json)
- [confronto default](../library/techniques/text-tracking-expansion/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [altra-parola](../library/techniques/text-tracking-expansion/previews/altra-parola/foglio.jpg) · [ampio](../library/techniques/text-tracking-expansion/previews/ampio/foglio.jpg) · [default](../library/techniques/text-tracking-expansion/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
