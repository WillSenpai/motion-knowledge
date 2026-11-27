---
id: motion-036
slug: wiggle-posizione-tremolio
name: Wiggle Posizione Tremolio
category: camera
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 8 video (voce di catalogo «wiggle-posizione-tremolio»)"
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
keywords: ["wiggle","continuo","sulla","posizione","tremolio"]
tags: [motion-design, after-effects-inspired, camera]
generated_by: genera-note
updated: 2026-11-27
---
# Wiggle Posizione Tremolio

## Ricerca · wiggle continuo sulla posizione tremolio

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-036`, categoria camera. Tremolio organico continuo sulla posizione di singoli oggetti: wiggle(frequenza, ampiezza) come quello di un controller o di un quaderno su cui si copia l'espressione. Ogni oggetto ha un seme diverso, quindi il ritmo è sfasato. L'ampiezza è lo slider dell'espressione.

## 2. Obiettivo visivo
wiggle(1,8), wiggle(0.7,13) o simili su Position di un controller, di un adjustment layer o del punto di interesse della camera dà un tremolio organico stile camera a mano; uno slider ne regola l'ampiezza.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Tre oggetti già in tremolio.
- Fine: Come all'inizio: effetto continuo, non un'entrata.

## 5. Riferimenti e provenienza
- Make your Edits look Premium (Editing Starbucks AD)  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=N4PYgoJudbk&t=621s (10:21–10:42)
- How to Edit Premium UI Animations (Starbucks Edition)  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=Y_ySbQJ-kEE&t=1445s (24:05–24:26)
- You need these seamless transition for UI Animations (bart-vfx) — https://www.youtube.com/watch?v=YyWOrPP9plg&t=680s (11:20–11:41)
- Creating From Scratch by BartVFX (bart-vfx) — https://www.youtube.com/watch?v=_X2sGlpk7a4&t=746s (12:26–12:48)
- Steal that 3D Animation to get views on Instagram (bart-vfx) — https://www.youtube.com/watch?v=h9iER4TgUDg&t=342s (5:42–6:02)
- Edit Like Iman Gadzhi in 2025 (bart-vfx) — https://www.youtube.com/watch?v=oEPz3vCSvGo&t=350s (5:50–6:32)

In After Effects (dalla fonte):
- Nel controller, premere P per mostrare Position.
- Alt+clic sullo stopwatch di Position.
- Digitare wiggle(1,12) nell'espressione.
- Null all controller 1; alt-click sul cronometro di posizione
- Espressione wiggle(1, 8)
- Effetto Wiggle sulla posizione dell'animation precomp
- Frequenza a 0.7 e ampiezza a 13
- Transform della camera: Alt+click su Point of Interest
- Espressione wiggle(2, 20)
- Vignette aggiunta sopra la scena

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `quaderno1` (shape, dentro `scena`)
- `testo1` (text, dentro `quaderno1`)
- `quaderno2` (shape, dentro `scena`)
- `testo2` (text, dentro `quaderno2`)
- `quaderno3` (shape, dentro `scena`)
- `testo3` (text, dentro `quaderno3`)

## 7. Principio di animazione
wiggle(1,8), wiggle(0.7,13) o simili su Position di un controller, di un adjustment layer o del punto di interesse della camera dà un tremolio organico stile camera a mano; uno slider ne regola l'ampiezza.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `quaderno1.wiggle`: t=`0` → [`ampiezza`, `ampiezza`, `frequenza`, `rotazione`]; t=`1` → [`ampiezza`, `ampiezza`, `frequenza`, `rotazione`]
- `quaderno2.wiggle`: t=`0` → [`ampiezza`, `ampiezza`, `frequenza`, `rotazione`]; t=`1` → [`ampiezza`, `ampiezza`, `frequenza`, `rotazione`]
- `quaderno3.wiggle`: t=`0` → [`ampiezza`, `ampiezza`, `frequenza`, `rotazione`]; t=`1` → [`ampiezza`, `ampiezza`, `frequenza`, `rotazione`]

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `frequenza` | number | 1 | Frequenza del wiggle (primo argomento) |
| `ampiezza` | number | 12 | Ampiezza del wiggle (secondo argomento, px: lo slider) |
| `rotazione` | number | 0 | Ampiezza della rotazione (°, 0 = solo posizione) |
| `testo1` | string | "UNO" | Testo oggetto 1 |
| `testo2` | string | "DUE" | Testo oggetto 2 |
| `testo3` | string | "TRE" | Testo oggetto 3 |
| `larghezzaCard` | number | 760 | Larghezza degli oggetti (px) |
| `altezzaCard` | number | 320 | Altezza degli oggetti (px) |
| `coloreCard` | color | "#2a3b55" | Colore degli oggetti |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione del testo (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Rumore deterministico (seme diverso per oggetto), identico nei due motori. In HyperFrames usa il campionatore.
- A differenza di shake-wiggle-posizione (shake dell'intera scena con Transform al 105%) qui il wiggle è sul singolo oggetto, senza scala di copertura.
- Valori di Bart: wiggle(1,8), wiggle(1,12), wiggle(0.7,13), wiggle(2,20), (0.9,10) sul punto di interesse della camera. Il default è (1,12). Rotazione 0, dimensioni e colori degli oggetti sono stimati.
- Non modellati: la vignette sopra la scena, lo slider animato (picco 4) e lo sfasamento dei keyframe di posizione.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `wiggle-posizione-tremolio`, `wiggle-posizione-tremolio--camera-mano`, `wiggle-posizione-tremolio--forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/wiggle-posizione-tremolio/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/wiggle-posizione-tremolio/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto camera-mano](../library/techniques/wiggle-posizione-tremolio/previews/camera-mano/confronto.json)
- [confronto default](../library/techniques/wiggle-posizione-tremolio/previews/default/confronto.json)
- [confronto forte](../library/techniques/wiggle-posizione-tremolio/previews/forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9989 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (lotto 4 (20/11/2026): fogli dei 6 default e dell'uscita guardati, identici nei due motori; l'uscita finisce vuota per costruzione) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [camera-mano](../library/techniques/wiggle-posizione-tremolio/previews/camera-mano/foglio.jpg) · [default](../library/techniques/wiggle-posizione-tremolio/previews/default/foglio.jpg) · [forte](../library/techniques/wiggle-posizione-tremolio/previews/forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
