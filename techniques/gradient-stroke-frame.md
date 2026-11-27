---
id: motion-188
slug: gradient-stroke-frame
name: Bordo con gradiente
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «gradient-stroke-frame»)"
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
keywords: ["bordo","con","gradiente","gradient","stroke","frame"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Bordo con gradiente

## Ricerca · bordo con gradiente gradient stroke frame

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-188`, categoria forma. Rettangolo arrotondato il cui contorno (stroke di 3 px) usa un gradiente lineare dal bianco (sinistra) al grigio (destra). Spostare i punti del gradiente cambia il passaggio: punti lontani = linea morbida, punti vicini = netta. Il bordo è un gradiente ritagliato da una maschera CSS (mask-composite) e il corpo ha un'entrata breve (opacità e scala) aggiunta per mostrare la forma.

## 2. Obiettivo visivo
Lo stroke usa un gradiente lineare bianco-grigio; spostare i punti rende il passaggio più morbido o più netto.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Bordo, riempimento e testo invisibili, scala 0,94.
- Fine: Rettangolo arrotondato con bordo in gradiente bianco→grigio e testo al centro.

## 5. Riferimenti e provenienza
- Turn Anything Into Eye-Catching Asset (bart-vfx) — https://www.youtube.com/watch?v=OpCXGcGm9Ww&t=71s (1:11–1:55)

In After Effects (dalla fonte):
- Window > Properties, Stroke impostato su Linear Gradient
- bianco a sinistra, grigio a destra
- Stroke width 3
- trascinare il punto del gradiente lontano per ammorbidire la linea; vicino per renderla netta

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fondo` (shape, dentro `frame`)
- `scheda` (shape, dentro `frame`)
- `titolo` (text, dentro `frame`)

## 7. Principio di animazione
Lo stroke usa un gradiente lineare bianco-grigio; spostare i punti rende il passaggio più morbido o più netto.

## 8. Scomposizione temporale
Default: 24 fotogrammi a 30 fps (0-23).

## 9. Keyframe e trasformazioni
- `fondo.opacity`: t=`0` → `0`; t=`1` → `1` (`easing`)
- `fondo.scale`: t=`0` → `0.94`; t=`1` → `1` (`easing`)
- `scheda.opacity`: t=`0` → `0`; t=`1` → `1` (`easing`)
- `scheda.scale`: t=`0` → `0.94`; t=`1` → `1` (`easing`)
- `titolo.opacity`: t=`0` → `0`; t=`1` → `1` (`easing`)
- `titolo.scale`: t=`0` → `0.94`; t=`1` → `1` (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FRAME" | Testo al centro |
| `durationInFrames` | integer | 24 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing dell'entrata |
| `larghezza` | number | 820 | Larghezza (px) |
| `altezza` | number | 1000 | Altezza (px) |
| `raggio` | number | 56 | Raggio degli angoli (px) |
| `spessore` | number | 3 | Spessore del bordo (px) |
| `coloreInizio` | color | "#ffffff" | Colore a sinistra (bianco) |
| `coloreFine` | color | "#7d8590" | Colore a destra (grigio) |
| `puntoInizio` | number | 0 | Posizione del punto iniziale del gradiente (%) |
| `puntoFine` | number | 100 | Posizione del punto finale (%): lontano = morbido, vicino = netto |
| `riempimento` | color | "rgba(255,255,255,0.05)" | Colore dell'interno |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 120 | Dimensione del testo (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Lo stroke in gradiente è reso con mask-composite (xor): il gradiente riempie il riquadro e la maschera lascia solo la fascia del bordo di `spessore` px. Va verificato nei due motori con le anteprime.
- I punti del gradiente sono `puntoInizio` e `puntoFine` (% della larghezza): non sono i punti trascinabili sul canvas di After Effects ma l'equivalente lineare orizzontale.
- Valori del lotto: spessore 3, bianco a sinistra e grigio a destra. Stime: grigio #7d8590, dimensioni 820×1000, raggio 56, durata 24 fotogrammi. L'entrata e il testo sono aggiunte per rendere l'effetto visibile.
- Con spessore 3 px il bordo è sottile a 1080×1920: nelle varianti di prova è portato a 10 px.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `gradient-stroke-frame`, `gradient-stroke-frame--morbido`, `gradient-stroke-frame--netto`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/gradient-stroke-frame/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/gradient-stroke-frame/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/gradient-stroke-frame/previews/default/confronto.json)
- [confronto morbido](../library/techniques/gradient-stroke-frame/previews/morbido/confronto.json)
- [confronto netto](../library/techniques/gradient-stroke-frame/previews/netto/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9991 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/gradient-stroke-frame/previews/default/foglio.jpg) · [morbido](../library/techniques/gradient-stroke-frame/previews/morbido/foglio.jpg) · [netto](../library/techniques/gradient-stroke-frame/previews/netto/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
