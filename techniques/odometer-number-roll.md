---
id: motion-148
slug: odometer-number-roll
name: Cifre che scorrono come contachilometri
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «odometer-number-roll»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["cifre","che","scorrono","come","contachilometri","odometer","number","roll"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Cifre che scorrono come contachilometri

## Ricerca · cifre che scorrono come contachilometri odometer number roll

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-148`, categoria testo. Una colonna di numeri decrescenti scorre in verticale dentro una finestra ritagliata (maschera) alta una riga, con curva a campana: il numero visibile cambia come un contachilometri. Accanto, un'etichetta grigia fissa (es. «minutes»).

## 2. Obiettivo visivo
Colonna di cifre decrescenti o due cifre sovrapposte scorrono in verticale con curva a campana dentro un contenitore mascherato, come un contatore che cambia.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Si vede la prima riga della colonna.
- Fine: Si vede l'ultima riga della colonna.

## 5. Riferimenti e provenienza
- The only Editing Style you need to Learn | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=d1FsMwbLVi4&t=1006s (16:46–18:15)
- How to actually make Apple UI Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=e8PBPn6G73w&t=431s (7:11–8:34)

In After Effects (dalla fonte):
- Pre-compose del rettangolo con il testo
- Due cifre parentate con Parent & Link
- Keyframe di Position sulla cifra in movimento, trascinata in basso
- Duplicare il frame, ridurlo in Y e impostarlo come track matte con Mode
- Testo con numero 20, pre-compose chiamato minutes con move all attributes
- Duplicare il livello e cambiare il numero: 19, 18, 17
- Duplicare il testo e impostarlo su minutes, colore grigio
- Null object 01 con i livelli sotto parentati
- Keyframe di Position sul null e curva a picco a sinistra

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `finestra` (mask, dentro `frame`)
- `colonna` (text, dentro `finestra`)
- `etichetta` (text, dentro `frame`)

## 7. Principio di animazione
Colonna di cifre decrescenti o due cifre sovrapposte scorrono in verticale con curva a campana dentro un contenitore mascherato, come un contatore che cambia.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `colonna.translate`: t=`0` → [`0`, `0`]; t=`1` → [`0`, `scorrimento`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, expo.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `colonna` | string | "20\n19\n18\n17" | Colonna di numeri (a capo con \n, dall'alto al basso) |
| `scorrimento` | number | -75 | Scorrimento finale (% della colonna: -(righe-1)/righe × 100) |
| `etichetta` | string | "MIN" | Etichetta fissa |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing (curva a campana) |
| `color` | color | "#ffffff" | Colore delle cifre |
| `coloreEtichetta` | color | "#8a8a8a" | Colore dell'etichetta |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Default: colonna 20, 19, 18, 17 (valore iniziale 20 dal video), 4 righe, scorrimento -75% (= 3 righe su 4). Se cambi il numero di righe aggiorna lo scorrimento a -(righe-1)/righe × 100.
- La finestra è alta quanto il corpo (interlinea 1): una sola riga visibile, il resto è tagliato dalla maschera.
- La variante del video con due cifre sovrapposte, parentate e con track matte (0 → 1) si ottiene con la colonna "0\n1" e scorrimento -50.
- Durata (30 fotogrammi), dimensione ed etichetta sono stime (corpo 200 px per stare nei 1080 px con l'etichetta).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `odometer-number-roll`, `odometer-number-roll--countdown-lungo`, `odometer-number-roll--due-cifre`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/odometer-number-roll/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/odometer-number-roll/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/odometer-number-roll/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 1 casi × 5 fotogrammi per motore | SSIM minimo 0.9979 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/odometer-number-roll/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
