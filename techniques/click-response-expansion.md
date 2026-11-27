---
id: motion-119
slug: click-response-expansion
name: Risposta del layout al click
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «click-response-expansion»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["risposta","del","layout","click","response","expansion"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Risposta del layout al click

## Ricerca · risposta del layout click response expansion

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-119`, categoria ui. Dopo un click il pannello si allarga e la mappa interna sale con un rimbalzo, partendo un fotogramma dopo la pressione, così l'evento sembra fisico: il pannello scende a 95% al click e torna a 100%, poi larghezza e altezza crescono con spring e la mappa rimbalza verso l'alto. Approssima le espressioni di rimbalzo su Size e Position di After Effects.

## 2. Obiettivo visivo
Subito dopo il click il frame si allarga o la mappa sale con un rimbalzo da espressione, sfasato di un frame, così l'evento sembra fisico.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Pannello piccolo a 100%, mappa spostata in basso (fuori dal riquadro).
- Fine: Pannello largo e alto, mappa in posizione, scala 100%.

## 5. Riferimenti e provenienza
- Smooth Movement + Bounce = Insane Edits | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=Zg4QAyt-izY&t=151s (2:31–3:15)
- Your Edits need that Trending UI style (bart-vfx) — https://www.youtube.com/watch?v=dxObKpp2_3o&t=329s (5:29–6:53)
- How to actually make Viral UI Animations | After Effects (bart-vfx) — https://www.youtube.com/watch?v=ogPJfbh9W5c&t=291s (4:51–5:38)

In After Effects (dalla fonte):
- Constrain proportions disattivato; keyframe di size, spostare avanti di alcuni frame e allargare
- Alt+click sul cronometro di size e incollare l'espressione dal commento
- Anticipare il movimento per farlo partire subito dopo il clic
- Tasto S per Scale, abbassare e copiare il primo keyframe
- Position della mappa con espressione di rimbalzo dai commenti
- Scala della mappa ridotta insieme al movimento
- Sfasare il movimento di un frame dopo il click
- Selezionare il frame e premere S per la Scale.
- Impostare un keyframe della scala e cambiare il valore a 95.
- Copiare il primo keyframe e incollarlo alla fine per il ritorno.

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `pannello` (shape, dentro `frame`)
- `mappa` (shape, dentro `pannello`)
- `etichetta` (text, dentro `mappa`)

## 7. Principio di animazione
Subito dopo il click il frame si allarga o la mappa sale con un rimbalzo da espressione, sfasato di un frame, così l'evento sembra fisico.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `pannello.scale`: t=`0` → `1`; t=`click` → `1`; t=`partenza` → `scalaPressione` (`power2.out`); t=`1` → `1` (`easing`)
- `pannello.width`: t=`0` → `larghezzaIniziale`; t=`partenza` → `larghezzaIniziale`; t=`1` → `larghezzaFinale` (`easing`)
- `pannello.height`: t=`0` → `altezzaIniziale`; t=`partenza` → `altezzaIniziale`; t=`1` → `altezzaFinale` (`easing`)
- `mappa.translate`: t=`0` → [`0`, `distanzaMappa`]; t=`partenza` → [`0`, `distanzaMappa`]; t=`1` → [`0`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: spring(0.5) (alternative: spring(0.4), spring(0.6), back.out(1.5)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `click` | number | 0.14 | Istante del click (frazione della durata) |
| `partenza` | number | 0.17 | Inizio dell'espansione (frazione; click + 1 fotogramma = 0,17 a 36) |
| `scalaPressione` | number | 0.95 | Scala alla pressione (Bart: 95%) |
| `larghezzaIniziale` | number | 520 | Larghezza iniziale (px) |
| `altezzaIniziale` | number | 300 | Altezza iniziale (px) |
| `larghezzaFinale` | number | 900 | Larghezza finale (px) |
| `altezzaFinale` | number | 780 | Altezza finale (px) |
| `raggio` | number | 48 | Raggio degli angoli (px) |
| `distanzaMappa` | number | 240 | Salita della mappa (px) |
| `easing` | easing | "spring(0.5)" | Rimbalzo (approssima l'espressione) |
| `coloreFrame` | color | "#f4efe6" | Colore del pannello |
| `testo` | string | "MAPPA" | Testo sulla mappa |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Pressione a 95% dal video; il ritorno a 100% usa lo stesso easing a rimbalzo, quindi la scala oscilla un poco dopo il rilascio.
- Sfasamento di 1 fotogramma tra click e movimento (dal video): `partenza` = `click` + 1/(durata - 1). Se si cambia la durata, riadeguare i due valori.
- L'espressione di rimbalzo (nei commenti del video) è approssimata con spring(0.4-0.6) o back.out(1.4-1.7): approssimazione dichiarata.
- Dimensioni, colori e testo sono dimostrativi (stimati). Il cursore del click non è incluso: abbinare pointer-cursor-move.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `click-response-expansion`, `click-response-expansion--back-largo`, `click-response-expansion--rimbalzo-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/click-response-expansion/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/click-response-expansion/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto back-largo](../library/techniques/click-response-expansion/previews/back-largo/confronto.json)
- [confronto default](../library/techniques/click-response-expansion/previews/default/confronto.json)
- [confronto rimbalzo-forte](../library/techniques/click-response-expansion/previews/rimbalzo-forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9893 · 5 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [back-largo](../library/techniques/click-response-expansion/previews/back-largo/foglio.jpg) · [default](../library/techniques/click-response-expansion/previews/default/foglio.jpg) · [rimbalzo-forte](../library/techniques/click-response-expansion/previews/rimbalzo-forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
