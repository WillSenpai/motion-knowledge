---
id: motion-015
slug: shake-wiggle-posizione
name: Shake Wiggle Posizione
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 19 video (voce di catalogo «shake-wiggle-posizione»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["shake","con","wiggle","sulla","posizione","adjustment","layer","null"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Shake Wiggle Posizione

## Ricerca · shake con wiggle sulla posizione adjustment layer null

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-015`, categoria effetto. Shake dell'intera scena senza camera: un adjustment layer con effetto Transform scalato al 105-110% (per non scoprire i bordi) riceve wiggle(frequenza, ampiezza) sulla posizione, e tutto ciò che sta sotto trema come una ripresa a mano.

## 2. Obiettivo visivo
Un adjustment layer con Transform scalato al 105-110% (per evitare bordi neri) o un controller/null riceve wiggle sulla posizione (wiggle(1,8) circa): l'intera scena sotto trema come una ripresa a mano, senza camera vera. Con motion blur il tremolio è più realistico.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena scalata al 105% e già in tremolio.
- Fine: Come all'inizio: effetto continuo, non un'entrata.

## 5. Riferimenti e provenienza
- Creating 3D Scene from Scratch (bart-vfx) — https://www.youtube.com/watch?v=7uu3rbpD2vM&t=455s (7:35–7:57)
- I created Apple Style Simple Animation (bart-vfx) — https://www.youtube.com/watch?v=8FdBtDnKlkg&t=184s (3:04–3:52)
- My Techniques for Viral 3D Editing (bart-vfx) — https://www.youtube.com/watch?v=ADv2S5wsB54&t=182s (3:02–4:54)
- How to Create Viral Camera Switch (bart-vfx) — https://www.youtube.com/watch?v=CXzx8RVqHZQ&t=133s (2:13–2:36)
- You Need This Editing Style in Your Videos (bart-vfx) — https://www.youtube.com/watch?v=F6t0c6EhEUw&t=645s (10:45–11:06)
- How to actually make eye-catching 3D Scenes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=I5_TTAhPrxI&t=655s (10:55–11:16)

In After Effects (dalla fonte):
- Creare un livello di regolazione chiamato wiggle con effetto Transform
- Impostare Scale a 105
- Alt+clic sullo stopwatch della Position e scrivere wiggle(1.3, 17)
- Precomporre tutti i livelli in una composizione animation
- Nuovo adjustment layer rinominato 'shake', con effetto Transform
- Alt+click sullo stopwatch di Position, espressione wiggle con parametri 1,15
- Scala: keyframe con U e zoom in
- F9 sui keyframe, picco trascinato a sinistra
- Motion Blur attivo su tutti i livelli
- Nuovo Adjustment Layer > Effect & Presets > Transform

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `barra` (shape, dentro `scena`)

## 7. Principio di animazione
Un adjustment layer con Transform scalato al 105-110% (per evitare bordi neri) o un controller/null riceve wiggle sulla posizione (wiggle(1,8) circa): l'intera scena sotto trema come una ripresa a mano, senza camera vera. Con motion blur il tremolio è più realistico.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `scena.scale`: t=`0` → `scala`; t=`1` → `scala`
- `scena.wiggle`: t=`0` → [`ampiezza`, `ampiezza`, `frequenza`, `rotazione`]; t=`1` → [`ampiezza`, `ampiezza`, `frequenza`, `rotazione`]

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SHAKE" | Testo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `frequenza` | number | 1.3 | Frequenza del wiggle (primo argomento) |
| `ampiezza` | number | 17 | Ampiezza del wiggle (secondo argomento, px) |
| `rotazione` | number | 0 | Ampiezza della rotazione (°, 0 = solo posizione) |
| `scala` | number | 105 | Scala del Transform (%) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `colorScena` | color | "#1f2a3a" | Colore della scena |
| `colorAccento` | color | "#ff8a3d" | Colore della barra |
| `background` | color | "#000000" | Sfondo dietro la scena (visibile solo se i bordi si scoprono) |

## 13. Limitazioni tecniche
- Equivale a un adjustment layer con Transform (scala 105-110) e wiggle sulla posizione; la scala fissa evita i bordi neri.
- Vincolo di copertura: (scala - 100) / 100 x 540 deve superare l'ampiezza, altrimenti si scopre lo sfondo.
- Rumore deterministico (seme), identico nei due motori. In HyperFrames usa il campionatore.
- Il motion blur (shutter 80, phase -40 nei tutorial) non è modellato.
- Valori di Bart: wiggle(1.3,17) con scala 105 nel primo tutorial, wiggle(1,8) circa nella sintesi, (2,20) con scala 110. Rotazione 0 è un valore stimato (un tutorial cita 0,3).
- sfondoScena ha zIndex -1: un elemento position:absolute viene disegnato sopra i fratelli non posizionati (testo e barra) a prescindere dall'ordine nel documento.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `shake-wiggle-posizione`, `shake-wiggle-posizione--lieve`, `shake-wiggle-posizione--scala110`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/shake-wiggle-posizione/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/shake-wiggle-posizione/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/shake-wiggle-posizione/previews/default/confronto.json)
- [confronto lieve](../library/techniques/shake-wiggle-posizione/previews/lieve/confronto.json)
- [confronto scala110](../library/techniques/shake-wiggle-posizione/previews/scala110/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9970 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (lotto 1 (20/11/2026): fogli guardati dopo la correzione dell'ordine dei livelli; light-sweep-bordo ha un bordo luminoso poco contrastato) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/shake-wiggle-posizione/previews/default/foglio.jpg) · [lieve](../library/techniques/shake-wiggle-posizione/previews/lieve/foglio.jpg) · [scala110](../library/techniques/shake-wiggle-posizione/previews/scala110/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
