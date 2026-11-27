---
id: motion-083
slug: split-shape-inverted-masks
name: Forma spezzata con maschere invertite
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «split-shape-inverted-masks»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["forma","spezzata","con","maschere","invertite","split","shape","inverted","masks"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Forma spezzata con maschere invertite

## Ricerca · forma spezzata con maschere invertite split shape inverted masks

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-083`, categoria transizione. Logo o testo tagliato in due metà da una linea di taglio: una copia mostra la parte alta, la copia complementare (maschera invertita) la parte bassa, con una sovrapposizione di pochi pixel che nasconde la linea a riposo. Le due metà ruotano in versi opposti e si allontanano in direzioni opposte, con curva a picco all'inizio (coda lunga). Il taglio è orizzontale: una linea diagonale non è modellata.

## 2. Obiettivo visivo
Una maschera e la copia invertita (espansione di pochi pixel) dividono logo, testo o notifica in due metà che ruotano e si allontanano in direzioni opposte, con curva a picco al centro.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo intero: le due metà si sovrappongono di circa 2 px e il taglio non si vede.
- Fine: Metà alta spostata in alto a sinistra e ruotata in senso antiorario, metà bassa in basso a destra e ruotata in senso orario.

## 5. Riferimenti e provenienza
- Boost Your Edits with This Must-Have Effect (bart-vfx) — https://www.youtube.com/watch?v=4BqeKvrP-N8&t=22s (0:22–1:34)
- Create 3D Negative Hook for Instagram (bart-vfx) — https://www.youtube.com/watch?v=MfyRctzGEy4&t=273s (4:33–5:16)
- I wanted to share it with you for a while (bart-vfx) — https://www.youtube.com/watch?v=N4Gvpjj850o&t=119s (1:59–2:41)
- This animation is not for beginners (bart-vfx) — https://www.youtube.com/watch?v=hrMDzK2v2bA&t=68s (1:08–1:55)

In After Effects (dalla fonte):
- Precomp del logo
- Tasto Y per spostare il punto di ancoraggio
- Penna per creare un taglio attraverso il logo
- Ctrl+D per duplicare il layer
- Doppio clic su M, poi Inverted
- Mask expansion di 2 e -2 px per correggere la linea
- Selezionare entrambi i layer, tasto R, keyframe di rotazione
- F9 per easy ease, poi Graph Editor con picco a sinistra
- Penna per una maschera sulla parte sinistra, Ctrl+T per spostarla
- Duplicare il livello, invertire la maschera e ridurre la mask expansion per chiudere la linea

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `metaAlta` (group, dentro `frame`)
- `testoAlto` (text, dentro `metaAlta`)
- `metaBassa` (group, dentro `frame`)
- `testoBasso` (text, dentro `metaBassa`)

## 7. Principio di animazione
Una maschera e la copia invertita (espansione di pochi pixel) dividono logo, testo o notifica in due metà che ruotano e si allontanano in direzioni opposte, con curva a picco al centro.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `metaAlta.translate`: t=`0` → [`0`, `0`]; t=`1` → [`distanzaX`, `distanzaY`] (`easing`)
- `metaAlta.rotate`: t=`0` → `0`; t=`1` → `rotazione` (`easing`)
- `metaBassa.translate`: t=`0` → [`0`, `0`]; t=`1` → [`distanzaX`, `distanzaY`] (`easing`)
- `metaBassa.rotate`: t=`0` → `0`; t=`1` → `rotazione` (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SPLIT" | Testo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `distanzaX` | number | 420 | Spostamento orizzontale di ciascuna metà (px) |
| `distanzaY` | number | 160 | Spostamento verticale di ciascuna metà (px) |
| `rotazione` | number | 12 | Rotazione di ciascuna metà (gradi, versi opposti) |
| `tagliaAlto` | number | 49.9 | Metà alta: margine tagliato dal basso (% dell'altezza; 50 = taglio al centro, 49,9 = sovrapposizione di circa 2 px) |
| `tagliaBasso` | number | 49.9 | Metà bassa: margine tagliato dall'alto (% dell'altezza; 49,9 = sovrapposizione di circa 2 px) |
| `easing` | easing | "expo.out" | Easing dell'apertura |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 260 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Taglio orizzontale con clip-path inset (rettangolare): la maschera a forma libera o diagonale di After Effects non esiste, quindi la linea di taglio non può seguire un disegno a penna.
- La maschera invertita con espansione ±2 px di After Effects è resa con due ritagli complementari che si sovrappongono (tagliaAlto e tagliaBasso a 49,9% di un quadro alto 1920 px ≈ 2 px per lato).
- Valori stimati (non citati nel tutorial): spostamento 420/160 px, rotazione 12°, easing expo.out al posto del picco a sinistra del Graph Editor.
- Il perno di rotazione è il centro del quadro, dove si trova il testo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `split-shape-inverted-masks`, `split-shape-inverted-masks--apertura-ampia`, `split-shape-inverted-masks--solo-verticale`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/split-shape-inverted-masks/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/split-shape-inverted-masks/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto apertura-ampia](../library/techniques/split-shape-inverted-masks/previews/apertura-ampia/confronto.json)
- [confronto default](../library/techniques/split-shape-inverted-masks/previews/default/confronto.json)
- [confronto solo-verticale](../library/techniques/split-shape-inverted-masks/previews/solo-verticale/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9961 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [apertura-ampia](../library/techniques/split-shape-inverted-masks/previews/apertura-ampia/foglio.jpg) · [default](../library/techniques/split-shape-inverted-masks/previews/default/foglio.jpg) · [solo-verticale](../library/techniques/split-shape-inverted-masks/previews/solo-verticale/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
