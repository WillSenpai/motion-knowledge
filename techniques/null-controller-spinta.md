---
id: motion-114
slug: null-controller-spinta
name: Null controller con spinta e rotazione
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «null-controller-spinta»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - null-controller-globale
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["null","controller","con","spinta","rotazione"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Null controller con spinta e rotazione

## Ricerca · null controller con spinta rotazione

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-114`, categoria forma. Tutti gli elementi sono figli di un unico controller (il null di After Effects) che dà un colpo di posizione, una rotazione di circa 2° che torna a 0 e una scala che scende a 98% e risale: elementi insieme in un unico movimento con rimbalzo morbido. Il rimbalzo da espressione è reso con spring.

## 2. Obiettivo visivo
Tutti i livelli sono parentati a un null con colpo di posizione, rotazione di circa 2 gradi che torna a zero e scala che scende a 98%, con espressione di rimbalzo: elementi insieme in un unico movimento.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Controller spostato di «colpo» px, ruotato di «rotazione» gradi, scala 1.
- Fine: Controller a riposo: posizione [0, 0], rotazione 0, scala 1. In mezzo il rimbalzo della spring.

## 5. Riferimenti e provenienza
- Your animations don't feel smooth? Watch This. (bart-vfx) — https://www.youtube.com/watch?v=DZ8wARtYT1A&t=975s (16:15–17:24)
- Make your Edits look Premium (Editing Starbucks AD)  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=N4PYgoJudbk&t=106s (1:46–2:07)
- Master UI Animations in Apple Style (bart-vfx) — https://www.youtube.com/watch?v=ybI9bjMJgqE&t=1071s (17:51–19:14)

In After Effects (dalla fonte):
- Creare un null chiamato controller e parentarvi tutti i livelli
- Tasto P e Shift+R per Position e Rotation, con Alt+click sul cronometro
- Incollare l'espressione dai commenti del video
- Keyframe di rotazione a -5, poi ritorno a 0
- Creare un null object e rinominarlo scale.
- Parentare i livelli del logo al null.
- Premere S sul null, attivare lo stopwatch della Scale e creare due keyframe per lo zoom.
- Selezionare i keyframe e premere F9 (easy ease).
- Nuovo null object chiamato bounce; parentare tutti i layer al null
- Premere P, poi Shift+R e Shift+S per keyframe di posizione, rotazione e scala

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `controller` (group, dentro `frame`)
- `card1` (shape, dentro `controller`)
- `testo` (text, dentro `controller`)
- `card2` (shape, dentro `controller`)

## 7. Principio di animazione
Tutti i livelli sono parentati a un null con colpo di posizione, rotazione di circa 2 gradi che torna a zero e scala che scende a 98%, con espressione di rimbalzo: elementi insieme in un unico movimento.

## 8. Scomposizione temporale
Default: 24 fotogrammi a 30 fps (0-23).

## 9. Keyframe e trasformazioni
- `controller.translate`: t=`0` → `colpo`; t=`1` → [`0`, `0`] (`easing`)
- `controller.rotate`: t=`0` → `rotazione`; t=`1` → `0` (`easing`)
- `controller.scale`: t=`0` → `1`; t=`quotaSpinta` → `scala` (`power3.out`); t=`1` → `1` (`easing`)

## 10. Curve di easing
- `easing`: spring(0.5) (alternative: spring(0.4), back.out(1.5), expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "PUSH" | Testo |
| `durationInFrames` | integer | 24 | Durata (fotogrammi) |
| `direzione` | enum | "up" | Da dove arriva il colpo di posizione |
| `colpo` | number | 60 | Entità del colpo di posizione (px) |
| `rotazione` | number | 2 | Rotazione iniziale (°, torna a 0) |
| `scala` | number | 0.98 | Scala della spinta (0,98 = 98%) |
| `quotaSpinta` | number | 0.2 | Quota della durata in cui la scala scende |
| `easing` | easing | "spring(0.5)" | Easing del ritorno (rimbalzo) |
| `coloreCard1` | color | "#e8b04a" | Colore card 1 |
| `coloreCard2` | color | "#4a7de8" | Colore card 2 |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 180 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il rimbalzo dell'espressione incollata dai commenti del video non è replicato: spring(0.5) è un'approssimazione dichiarata (stessa sensazione di ritorno con piccolo overshoot, non gli stessi valori).
- Valori di Bart: rotazione 2° (in un caso keyframe -5 poi 0), scala 98%. Il colpo di posizione non ha un valore citato: 60 px è una stima.
- Il controller è un group: ruota e scala attorno al centro del quadro, che coincide con l'ancora del null.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `null-controller-spinta`, `null-controller-spinta--laterale-forte`, `null-controller-spinta--solo-scala`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/null-controller-spinta/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/null-controller-spinta/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[null-controller-globale]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/null-controller-spinta/previews/default/confronto.json)
- [confronto laterale-forte](../library/techniques/null-controller-spinta/previews/laterale-forte/confronto.json)
- [confronto solo-scala](../library/techniques/null-controller-spinta/previews/solo-scala/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9977 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/null-controller-spinta/previews/default/foglio.jpg) · [laterale-forte](../library/techniques/null-controller-spinta/previews/laterale-forte/foglio.jpg) · [solo-scala](../library/techniques/null-controller-spinta/previews/solo-scala/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
