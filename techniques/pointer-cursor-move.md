---
id: motion-030
slug: pointer-cursor-move
name: Pointer Cursor Move
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 9 video (voce di catalogo «pointer-cursor-move»)"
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
keywords: ["cursore","che","sposta","ruota","pointer","cursor","move"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Pointer Cursor Move

## Ricerca · cursore che sposta ruota pointer cursor move

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-030`, categoria ui. Il puntatore del mouse entra in dissolvenza e si sposta verso il bersaglio ruotando attorno alla punta (anchor in cima), con curva a picco a sinistra; lo guida un controller (null pointer controller) a cui il puntatore è collegato. Con «ritorno» il movimento è la copia dei keyframe invertita nel tempo.

## 2. Obiettivo visivo
Il puntatore entra (a volte in dissolvenza) con keyframe di posizione e rotazione attorno alla punta (anchor in cima), curva a picco a sinistra, guidato da un null controller; il ritorno è la copia dei keyframe invertita nel tempo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cursore a (xInizio, yInizio), ruotato e trasparente; con ritorno parte dal bersaglio.
- Fine: Cursore con la punta sul bersaglio, opaco e ruotato di rotazioneFinale.

## 5. Riferimenti e provenienza
- Steal that one Animation and Save Hours of Editing | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=-YOQbrIcdKU&t=278s (4:38–7:11)
- How to make Viral SAAS Editing Style (bart-vfx) — https://www.youtube.com/watch?v=-vOouetMTno&t=1195s (19:55–21:49)
- Make Animated PC Menu (bart-vfx) — https://www.youtube.com/watch?v=BDXRuLqf1dk&t=166s (2:46–4:13)
- Steal that Interactive UI Animation! (bart-vfx) — https://www.youtube.com/watch?v=PInsfrmov2s&t=435s (7:15–9:23)
- How to create Glass Effect in Apple Style (bart-vfx) — https://www.youtube.com/watch?v=Pcpr6hhqB_M&t=512s (8:32–10:26)
- How to Edit Premium UI Animations (Starbucks Edition)  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=Y_ySbQJ-kEE&t=316s (5:16–7:45)

In After Effects (dalla fonte):
- Star tool per un triangolo, rotazione 180, Polystar path convertito in Bezier path
- Eliminare due punti, spostare il terzo, poi restringere la forma con Ctrl+T
- Round Corners con raggio 15, colore bianco, rinominare pointer
- Spostare l'anchor point sulla punta
- Keyframe di position e rotation sul pointer, poi F9 e preset mid graph
- Creare un null object chiamato pointer controller (tasto Y per l'anchor) e fare parent del pointer al null
- Star tool, tipo polygon, nero con bordo scuro e riempimento bianco; convertire in Bezier path e arrotondare gli angoli
- Scala del cursore a 75%
- Keyframe di posizione e rotazione all'inizio, poi keyframe al punto di arrivo
- Applicare F9 e il preset mid graph, poi spostare il grafico verso sinistra

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `bersaglio` (shape, dentro `frame`)
- `testo` (text, dentro `bersaglio`)
- `controller` (group, dentro `frame`)
- `puntatore` (svg, dentro `controller`)
- `sagoma` (path, dentro `puntatore`)

## 7. Principio di animazione
Il puntatore entra (a volte in dissolvenza) con keyframe di posizione e rotazione attorno alla punta (anchor in cima), curva a picco a sinistra, guidato da un null controller; il ritorno è la copia dei keyframe invertita nel tempo.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `controller.translate`: t=`0` → [`xInizio`, `yInizio`]; t=`1` → [`xFine`, `yFine`] (`easing`)
- `puntatore.rotate`: t=`0` → `rotazioneIniziale`; t=`1` → `rotazioneFinale` (`easing`)
- `puntatore.opacity`: t=`0` → `opacitaIniziale`; t=`quotaDissolvenza` → `1` (`power2.out`); t=`1` → `1`
- `puntatore.scale`: t=`0` → `scala`; t=`1` → `scala`

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "CLICK" | Testo del pulsante bersaglio |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing (picco a sinistra) |
| `xInizio` | number | 330 | Partenza: X della punta rispetto al centro (px) |
| `yInizio` | number | 700 | Partenza: Y della punta rispetto al centro (px) |
| `xFine` | number | 120 | Arrivo: X della punta (px) |
| `yFine` | number | 50 | Arrivo: Y della punta (px) |
| `rotazioneIniziale` | number | 60 | Rotazione iniziale (°) |
| `rotazioneFinale` | number | -10 | Rotazione finale (°) |
| `opacitaIniziale` | number | 0 | Opacità iniziale (0-1; Bart 0, a volte 25%) |
| `quotaDissolvenza` | number | 0.3 | Quota della durata per la dissolvenza in entrata |
| `scala` | number | 0.75 | Scala del cursore (Bart: 75%) |
| `ritorno` | boolean | false | Ritorno: i keyframe invertiti nel tempo (dal bersaglio al punto di partenza) |
| `coloreCursore` | color | "#ffffff" | Riempimento del cursore |
| `coloreBordo` | color | "#111111" | Bordo del cursore |
| `coloreBottone` | color | "#3b82f6" | Colore del bersaglio |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 90 | Dimensione (px) |
| `color` | color | "#ffffff" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il cursore è una sagoma di freccia con angoli arrotondati dal tratto (strokeLinejoin round) al posto di Round Corners a 15 px; il nero con bordo e riempimento bianco di Bart sono qui parametri.
- L'anchor è sulla punta (transform-origin 0 0 dell'svg ancorato al centro del quadro); il controller (null) trasla in px e il puntatore ruota, come nel parent link di After Effects.
- Il ritorno usa il tempo invertito con easing power3.in (uscita); l'ordine dei keyframe di rotazione e opacità si inverte con la posizione.
- Valori di Bart: scala 75, rotazione 60 → -10 (in un caso 180), opacità iniziale 0 (o 25%), Round Corners 15. Le posizioni di partenza e arrivo, il bersaglio e la quota della dissolvenza (30%) sono valori stimati. Non modellato: ritaglio del cursore reale con Rotobrush e Freeze Frame.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `pointer-cursor-move`, `pointer-cursor-move--dissolvenza-parziale`, `pointer-cursor-move--ritorno`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/pointer-cursor-move/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/pointer-cursor-move/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/pointer-cursor-move/previews/default/confronto.json)
- [confronto dissolvenza-parziale](../library/techniques/pointer-cursor-move/previews/dissolvenza-parziale/confronto.json)
- [confronto ritorno](../library/techniques/pointer-cursor-move/previews/ritorno/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/pointer-cursor-move/previews/default/foglio.jpg) · [dissolvenza-parziale](../library/techniques/pointer-cursor-move/previews/dissolvenza-parziale/foglio.jpg) · [ritorno](../library/techniques/pointer-cursor-move/previews/ritorno/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
