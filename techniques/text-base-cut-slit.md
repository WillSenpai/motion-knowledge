---
id: motion-193
slug: text-base-cut-slit
name: Text Base Cut Slit
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «text-base-cut-slit»)"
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
keywords: ["fessura","che","taglia","base","del","testo","text","cut","slit"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Text Base Cut Slit

## Ricerca · fessura che taglia base del testo text cut slit

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-193`, categoria testo. Una fessura orizzontale taglia la base delle lettere del testo principale e lo separa dalla seconda riga: un rettangolo sottratto alla parte bassa (clip inset animato dal basso).

## 2. Obiettivo visivo
Un rettangolo sottrae la parte bassa delle lettere del testo principale, creando una fessura orizzontale che separa le due righe.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo principale intero.
- Fine: Base delle lettere tagliata: una fessura separa le due righe.

## 5. Riferimenti e provenienza
- Your Edits Look Cheap? Let's fix it (bart-vfx) — https://www.youtube.com/watch?v=DTKFn7jA6_4&t=43s (0:43–1:04)

In After Effects (dalla fonte):
- Rectangle tool sulla parte bassa del testo principale per tagliare le lettere
- Valore 60 detto dopo il taglio ('went overboard, set it to 60'): parametro non chiaro dal parlato

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `colonna` (group, dentro `frame`)
- `principale` (text, dentro `colonna`)
- `seconda` (text, dentro `colonna`)

## 7. Principio di animazione
Un rettangolo sottrae la parte bassa delle lettere del testo principale, creando una fessura orizzontale che separa le due righe.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `principale.clip`: t=`0` → [`0`, `0`, `0`, `0`]; t=`1` → [`0`, `0`, `taglio`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power4.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SLIT" | Testo principale |
| `secondaLinea` | string | "SECOND LINE" | Seconda riga |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `taglio` | number | 20 | Parte bassa tagliata (% dell'altezza del testo) |
| `easing` | easing | "power2.inOut" | Easing del taglio |
| `fessura` | number | 10 | Distanza tra le righe (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 300 | Dimensione del testo principale (px) |
| `fontSizeSecondaria` | number | 70 | Dimensione della seconda riga (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il valore del tutorial («60», detto dopo «went overboard») non è chiaro dal parlato: il default 20 % è stimato e non coincide. Font, dimensioni e seconda riga sono stimati.
- Il taglio è un inset rettangolare dal basso sul box del testo (line-height 1), non una sottrazione sulla forma delle lettere.
- L'animazione del taglio è un'aggiunta: nel tutorial il taglio è statico.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `text-base-cut-slit`, `text-base-cut-slit--taglio-lento`, `text-base-cut-slit--taglio-profondo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/text-base-cut-slit/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/text-base-cut-slit/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/text-base-cut-slit/previews/default/confronto.json)
- [confronto taglio-lento](../library/techniques/text-base-cut-slit/previews/taglio-lento/confronto.json)
- [confronto taglio-profondo](../library/techniques/text-base-cut-slit/previews/taglio-profondo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9992 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/text-base-cut-slit/previews/default/foglio.jpg) · [taglio-lento](../library/techniques/text-base-cut-slit/previews/taglio-lento/foglio.jpg) · [taglio-profondo](../library/techniques/text-base-cut-slit/previews/taglio-profondo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
