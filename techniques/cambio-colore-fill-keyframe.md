---
id: motion-075
slug: cambio-colore-fill-keyframe
name: Cambio colore a scatto di fill
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «cambio-colore-fill-keyframe»)"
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
keywords: ["cambio","colore","scatto","fill","stroke","keyframe"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Cambio colore a scatto di fill

## Ricerca · cambio colore scatto fill stroke keyframe

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-075`, categoria forma. Il riempimento di testo e forma parte da un colore (giallo) e dopo qualche fotogramma scatta a un altro (bianco), come i keyframe di Fill Color di After Effects usati per accentuare un impatto o un'espansione. Il cambio è rapido, con arrivo a coda lunga.

## 2. Obiettivo visivo
Keyframe di Fill e Stroke portano la forma o il testo a un colore più chiaro per qualche frame e poi la riportano al colore originale, accentuando impatto, rimbalzo o espansione; un nero può comparire e sfumare.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo e forma nel colore iniziale.
- Fine: Testo e forma nel colore finale.

## 5. Riferimenti e provenienza
- Master Viral Apple Motion Graphics in 20 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=2qYGJ_xTGiQ&t=482s (8:02–8:46)
- Every Editor Uses that Bounce Effect - You Should Too (bart-vfx) — https://www.youtube.com/watch?v=JgQrFKR6LGk&t=289s (4:49–5:12)
- 3 Editing Tricks to Hook Viewers (bart-vfx) — https://www.youtube.com/watch?v=tHhk8QhImQA&t=201s (3:21–4:04)
- How to create Animated Messages for Instagram | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=wKRW5QTLs7k&t=190s (3:10–3:30)
- Smooth Movement + Bounce = Insane Edits | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=Zg4QAyt-izY&t=694s (11:34–12:35)

In After Effects (dalla fonte):
- Keyframe di fill color e stroke all'inizio
- Qualche frame dopo: fill con codice hex, stroke con un colore più chiaro (hex)
- Keyframe copiati per riportare il colore al bianco
- Tempi allargati
- Keyframe di fill color sul logo con gradiente lineare
- Cambiare uno dei colori del gradiente in uno più chiaro e allungare il keyframe
- Effetto Fill sul layer (il colore predefinito diventa rosso)
- Colore riportato a bianco
- Keyframe di colore a un punto e colore iniziale giallo
- F9 sui keyframe e ripetizione su altri layer, con colore che cambia da rosso a viola

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)
- `forma` (shape, dentro `frame`)

## 7. Principio di animazione
Keyframe di Fill e Stroke portano la forma o il testo a un colore più chiaro per qualche frame e poi la riportano al colore originale, accentuando impatto, rimbalzo o espansione; un nero può comparire e sfumare.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `testo.color`: t=`0` → `colorIniziale`; t=`tScatto` → `colorIniziale`; t=`1` → `colorFinale` (`easing`)
- `forma.background`: t=`0` → `colorIniziale`; t=`tScatto` → `colorIniziale`; t=`1` → `colorFinale` (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "IMPACT" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `colorIniziale` | color | "#ffd400" | Colore iniziale (giallo) |
| `colorFinale` | color | "#ffffff" | Colore finale (bianco) |
| `tScatto` | number | 0.3 | Istante in cui parte il cambio (0-1) |
| `easing` | easing | "expo.out" | Easing del cambio |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Keyframe di Fill/Stroke in AE (F9, tempi allargati): qui due colori e un istante di partenza. Lo stroke e il gradiente del logo non sono modellati: il cambio vale per il riempimento.
- Giallo → bianco dal lotto; gli altri colori citati (rosso, viola, blu) si ottengono cambiando i parametri. L'interpolazione è lineare in RGB come in GSAP.
- Il tempo di partenza del cambio (0,3) è stimato.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `cambio-colore-fill-keyframe`, `cambio-colore-fill-keyframe--lento`, `cambio-colore-fill-keyframe--rosso-viola`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/cambio-colore-fill-keyframe/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/cambio-colore-fill-keyframe/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/cambio-colore-fill-keyframe/previews/default/confronto.json)
- [confronto lento](../library/techniques/cambio-colore-fill-keyframe/previews/lento/confronto.json)
- [confronto rosso-viola](../library/techniques/cambio-colore-fill-keyframe/previews/rosso-viola/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9965 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/cambio-colore-fill-keyframe/previews/default/foglio.jpg) · [lento](../library/techniques/cambio-colore-fill-keyframe/previews/lento/foglio.jpg) · [rosso-viola](../library/techniques/cambio-colore-fill-keyframe/previews/rosso-viola/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
