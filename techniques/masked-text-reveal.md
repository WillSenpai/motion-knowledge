---
id: motion-001
slug: masked-text-reveal
name: Masked Text Reveal
category: kinetic-typography
difficulty: intermediate
version: 1.0.1
source_type: original
source_reference: Dimostrazione originale (FASE 16), non ricostruzione di un tutorial.
source_license: progetto
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
  - masking
related:
  - character-stagger
  - testo-scorrimento-sfocatura
composable_with:
  - character-stagger
alternative_to:
  - testo-scorrimento-sfocatura
derived_from: []
replaced_by: []
keywords:
  - testo
  - maschera
  - reveal
  - rivelazione
  - easing in uscita
  - ease-out
  - entrata
  - uscita
  - mask
  - text
  - title
  - titolo
tags:
  - motion-design
  - after-effects-inspired
  - kinetic-typography
updated: 2026-11-19
---
# Masked Text Reveal

## Ricerca · testo maschera reveal rivelazione easing in uscita ease-out titolo entrata · text mask reveal title

## 1. Identità della tecnica
`motion-001`, categoria kinetic typography. Una riga di testo scorre da dietro una maschera ferma. In After Effects corrisponde a un livello di testo con *track matte* o maschera rettangolare sul livello genitore, e keyframe di Posizione con easy ease in uscita.

## 2. Obiettivo visivo
Il testo «nasce» da una linea invisibile, senza dissolversi dal nulla: la maschera dà un bordo netto e una sensazione di precisione editoriale.

## 3. Contesto di utilizzo
Titoli, aperture di segmento, parole chiave sui cue della voce (una riga alla volta). Uscita della stessa riga con la fase `out`.

## 4. Risultato atteso
Fase in: al fotogramma 0 il testo è fuori dalla maschera (nascosto), all'ultimo è a riposo. La parte visibile è sempre ritagliata dal bordo della maschera, mai dal bordo del quadro.

## 5. Riferimenti e provenienza
Tecnica comune del motion design. Questa implementazione è originale (prova FASE 16). Regole di tempo e uscita da [[easing-curves]] (dottrina HyperFrames, motion-doctrine).

## 6. Elementi grafici coinvolti
`frame` (sfondo, flex centrato) → `mask` (`overflow: hidden`, padding 0,1 em × 0,06 em calcolato sulla dimensione del testo) → `text` (una riga, `white-space: pre`, interlinea 1,25). Con interlinea e padding così, ascendenti, accenti e discendenti non vengono tagliati a riposo (verificato con «gjpqy Àg»).

## 7. Principio di animazione
Clipping + traslazione: la maschera resta ferma e il contenuto si sposta. Slow-out (ease-out): il testo arriva veloce e si posa, così il suo arrivo si legge come intenzionale.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps = 1 s, fotogrammi 0-29 (convenzione di After Effects: `t = 1` cade sull'ultimo fotogramma).
| Fotogrammi | Cosa succede |
|---|---|
| 0 | testo spostato del 110% verso il basso, opacità 0 |
| 0-15 | opacità 0→1 (`power2.out`, metà della durata) |
| 0-29 | traslazione 110%→0 (`expo.out`): ~70% della corsa nei primi 5 fotogrammi |
| 29 | a riposo |

## 9. Keyframe e trasformazioni
`translate` in % del box del testo: `[0, distance]` → `[0, 0]` (direzione `up`). `opacity`: 0 → 1 a `t = fadePortion`. Fase `out`: inverso temporale esatto, con `exitEasing`.

## 10. Curve di easing
Entrata: `expo.out` (default), alternative `power4.out`, `cubic-bezier(0.16, 1, 0.3, 1)`, `spring(0.8)`. Uscita: `power3.in`. Vedi [[easing-curves]].

## 11. Dipendenze
Nessuna libreria oltre ai runtime: Remotion 4.0.542; HyperFrames 0.9.34 + GSAP 3.15.1 (copiato in `lib/` dal generatore).

## 12. Parametri modificabili
`text`, `durationInFrames`, `direction` (up/down/left/right), `distance` (%), `easing`, `fade`, `fadePortion`, `phase` (in/out), `exitEasing`, `fontFamily`, `fontSize`, `color`, `background`. In HyperFrames compaiono tutti nel pannello Variabili.

## 13. Limitazioni tecniche
Una sola riga: per più righe usare una ricetta con un livello per riga. `distance` < 100% lascia il testo parzialmente visibile al fotogramma 0. Il font predefinito è Arial Black (font di sistema, uguale nei due motori); altri font vanno verificati in entrambi.

## 14. Implementazione Remotion
- Componente generico: [MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx)
- Registrazione automatica: [index.tsx](../runtimes/remotion/index.tsx) → composizioni `masked-text-reveal`, `masked-text-reveal--variante`, `masked-text-reveal--uscita`

## 15. Implementazione HyperFrames
- Adapter: [gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs)
- Progetto generato: [index.html](../library/techniques/masked-text-reveal/hyperframes/index.html) (rigenerare con `node motion-knowledge/scripts/build-hyperframes.mjs`)
- Specifica: [motion-spec.json](../library/techniques/masked-text-reveal/motion-spec.json)

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### RELATED_TO
- [[character-stagger]]
- [[testo-scorrimento-sfocatura]]
### COMPOSABLE_WITH
- [[character-stagger]]
### ALTERNATIVE_TO
- [[testo-scorrimento-sfocatura]] (stessa funzione di entrata del testo, ma con scorrimento e sfocatura invece della maschera)
### IMPLEMENTED_IN
- Remotion, HyperFrames (sezioni 14-15)
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto.json](../library/techniques/masked-text-reveal/previews/default/confronto.json)

## 17. Esempi di composizione
[[titolo-maschera-stagger-uscita]]: riga 1 con questa tecnica (in 24 f, out 14 f), riga 2 con [[character-stagger]].

## 18. Test e validazione
| Livello | Controllo | Esito | Data |
|---|---|---|---|
| Specifica | schema + semantica + checks dichiarati (default, variante, uscita, discendenti) | superato | 2026-11-19 |
| Codice | still Remotion; `hyperframes check` (lint, runtime, layout, motion, contrasto: 0 errori) | superato | 2026-11-19 |
| Rendering (fotogrammi) | 5 fotogrammi per motore e per caso; SSIM Remotion↔HyperFrames ≥ 0,9976 | superato | 2026-11-19 |
| Taglio indesiderato | caso `discendenti` («gjpqy Àg»), ultimo fotogramma in entrambi i motori | v1.0.0 **fallito** (discendenti tagliati); v1.0.1 superato | 2026-11-19 |
| Rendering (video) | ricetta recipe-001 renderizzata dopo l'approvazione di William (revisione v1): Remotion 80 fotogrammi, 30 fps, 2,667 s, conforme; HyperFrames 80 fotogrammi, 2,667 s, conforme al secondo render (il primo ne aveva 81 per un arrotondamento del generatore, corretto) | superato in entrambi i motori | 2026-11-19 |
| Estetica | fotogrammi e sequenza completa del video Remotion (80 fotogrammi su un foglio): entrata, tenuta, uscita regolari | superato (riproduzione a velocità reale non guardata) | 2026-11-19 |

Anteprime: [default](../library/techniques/masked-text-reveal/previews/default/foglio.jpg) · [variante](../library/techniques/masked-text-reveal/previews/variante/foglio.jpg) · [uscita](../library/techniques/masked-text-reveal/previews/uscita/foglio.jpg) · [discendenti](../library/techniques/masked-text-reveal/previews/discendenti/foglio.jpg) (riga sopra Remotion, riga sotto HyperFrames).

## 19. Problemi noti
- `hyperframes check` segnala come informazione `text_box_overflow`/`container_overflow` durante l'entrata: il testo è fuori dalla maschera, ed è voluto. A riposo il taglio è escluso dal caso `discendenti`.
- Verificato solo con Arial Black: un font con discendenti più lunghi potrebbe richiedere più padding.
- Avvisi craft «first_frame_empty» e «line_unread»: riguardano un film intero, non la tecnica isolata; da rispettare nelle composizioni (titolo leggibile almeno 0,5 s + 0,3 s a parola).

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-19 | Prima versione: spec, adapter Remotion e HyperFrames, test, anteprime |
| 1.0.1 | 2026-11-19 | Corretto il taglio dei discendenti a riposo: l'`em` del padding della maschera si riferiva al font-size ereditato (16 px), non al testo. Interlinea 1,25, padding 0,1 em sulla dimensione del testo, nuovo caso `tests/discendenti`. Durata con la convenzione 0..D-1 |
