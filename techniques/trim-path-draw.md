---
id: motion-003
slug: trim-path-draw
name: Trim Path Draw
category: shape-animation
difficulty: intermediate
version: 1.0.0
source_type: original
source_reference: Equivalente di Trim Paths (Start/End) di After Effects, implementazione originale.
source_license: progetto
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
related:
  - shape-pop
composable_with:
  - masked-text-reveal
alternative_to: []
derived_from: []
replaced_by: []
keywords:
  - linea
  - tratto
  - disegno
  - sottolineatura
  - cerchio
  - spunta
  - freccia
  - trim paths
  - svg
  - draw
  - stroke
  - path
  - underline
  - arrow
  - check
tags:
  - motion-design
  - after-effects-inspired
  - shape-animation
updated: 2026-11-19
---
# Trim Path Draw

## Ricerca · linea tratto disegno sottolineatura cerchio spunta freccia trim paths svg · line stroke draw underline circle arrow check

## 1. Identità della tecnica
`motion-003`. Corrisponde a *Trim Paths* di After Effects su un livello forma con solo traccia: si anima End da 0 a 100% (disegna) oppure Start da 0 a 100% (cancella).

## 2. Obiettivo visivo
Un segno fatto a mano che sottolinea, cerchia, spunta o indica qualcosa: dà enfasi senza coprire il contenuto.

## 3. Contesto di utilizzo
Evidenziare una parola sul cue della voce, segnare un elemento in un elenco, indicare un punto dello schermo. Si usa in composizione con il testo (vedi [[parola-sottolineata]]).

## 4. Risultato atteso
`disegna`: il tracciato cresce dal suo primo punto all'ultimo. `cancella`: si consuma dal primo punto e sparisce all'ultimo fotogramma.

## 5. Riferimenti e provenienza
Originale. Tecnica web standard (`pathLength` + `stroke-dasharray`/`stroke-dashoffset`) usata per riprodurre Trim Paths.

## 6. Elementi grafici coinvolti
`frame` → `svg` (viewBox 400×400, lato `size` px) → `tratto` (`path` con `pathLength="1"`, senza riempimento, estremità e giunzioni arrotondate).

## 7. Principio di animazione
Clipping lungo la lunghezza del tracciato. Con lunghezza normalizzata a 1:
- il tratteggio `"(fine − inizio) 2"` con offset `−inizio` mostra esattamente il segmento [inizio, fine];
- il vuoto di lunghezza 2 nasconde il resto.

## 8. Scomposizione temporale
Default: 24 fotogrammi (0-23).
| Fotogrammi | Cosa succede |
|---|---|
| 0 | tracciato vuoto, opacità 0 |
| 0-1 | opacità 0→1 (6% della durata), così il punto iniziale delle estremità arrotondate non compare al fotogramma 0 |
| 0-23 | trim `[0,0]`→`[0,1]`, `power2.inOut` |

## 9. Keyframe e trasformazioni
`trim`: `[inizio, fine]` in 0..1. I keyframe dipendono da `modo` tramite `map`: disegna `[0,0]→[0,1]`, cancella `[0,1]→[1,1]`. `opacity` è anch'esso mappato: 0→1 all'inizio per disegna, 1→0 alla fine per cancella. Nessuna trasformazione sul `path`: i movimenti vanno sull'elemento `svg`.

## 10. Curve di easing
Default `power2.inOut`, come un gesto della mano che accelera e rallenta. Alternative: `power3.out` (segno deciso), `cubic-bezier(0.8, 0, 0.2, 1)` (easy ease all'80%). Per cancella, `power3.in`. Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria. Nessuna libreria SVG esterna.

## 12. Parametri modificabili
`forma` (sottolineatura, cerchio, spunta, freccia), `modo` (disegna, cancella), `durationInFrames`, `easing`, `color`, `strokeWidth` (unità del viewBox), `size` (px), `background`.

## 13. Limitazioni tecniche
- **Un solo sotto-tracciato** (un solo `M`): il tratteggio riparte a ogni `M`, quindi i pezzi si disegnerebbero insieme. La freccia è quindi un tracciato unico che torna sulla punta. Il validatore lo controlla.
- Per aggiungere una forma basta un nuovo valore nella `map` di `d` e un'opzione in `forma` (il validatore controlla che coincidano).
- Trim con offset (segmento che scorre lungo il tracciato) non ancora esposto come modo, anche se `trim` lo supporta.

## 14. Implementazione Remotion
Ramo `path` di [MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx): `pathLength={1}` e stile CSS `strokeDasharray`/`strokeDashoffset` da `trimInCss` in [motionspec.mjs](../runtimes/shared/motionspec.mjs).

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs): `createElementNS` per `svg` e `path`; `trim` diventa un tween degli **attributi** `stroke-dasharray`/`stroke-dashoffset` (plugin `attr` di GSAP). Specifica: [motion-spec.json](../library/techniques/trim-path-draw/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[shape-pop]]
### COMPOSABLE_WITH
- [[masked-text-reveal]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto.json](../library/techniques/trim-path-draw/previews/default/confronto.json)

## 17. Esempi di composizione
[[parola-sottolineata]]: MOTION entra con [[masked-text-reveal]], la sottolineatura si disegna da f12 e si cancella da f58.

## 18. Test e validazione
| Livello | Controllo | Esito | Data |
|---|---|---|---|
| Specifica | schema, `map` complete, un solo sotto-tracciato, 6 checks (disegna e cancella) | superato | 2026-11-19 |
| Codice | TypeScript strict; `hyperframes check` 0 errori | superato | 2026-11-19 |
| Fotogrammi | 5 casi × 5 fotogrammi per motore; SSIM ≥ 0,9998 | superato dopo 2 correzioni (sotto) | 2026-11-19 |
| Video | — | non eseguito (serve approvazione) | — |

Anteprime: [default](../library/techniques/trim-path-draw/previews/default/foglio.jpg) · [cerchio](../library/techniques/trim-path-draw/previews/cerchio/foglio.jpg) · [spunta](../library/techniques/trim-path-draw/previews/spunta/foglio.jpg) · [freccia](../library/techniques/trim-path-draw/previews/freccia/foglio.jpg) · [cancella](../library/techniques/trim-path-draw/previews/cancella/foglio.jpg).

## 19. Problemi noti
Corretti prima della versione 1.0.0, trovati con le anteprime:
1. **Freccia a tre sotto-tracciati.** Asta e punte si disegnavano insieme, con puntini all'inizio di ogni pezzo.
   - Era così in entrambi i motori.
   - Correzione: tracciato unico.
2. **HyperFrames, modo `cancella`.** Il tratto si accorciava dalla fine invece che dall'inizio.
   - Lo SSIM era comunque 0,9979.
   - Causa: con `strokeDashoffset` come proprietà CSS, GSAP non applicava l'offset.
   - Correzione: tween degli attributi SVG.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-19 | Prima versione: elementi `svg`/`path`, proprietà `trim`, quattro forme, modi disegna e cancella |
