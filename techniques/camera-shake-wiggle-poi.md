---
id: motion-012
slug: camera-shake-wiggle-poi
name: Camera Shake Wiggle POI
category: camera
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 34 video (voce di catalogo «camera-shake-wiggle-poi»)"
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
keywords: ["shake","camera","con","wiggle","sul","point","interest","poi"]
tags: [motion-design, after-effects-inspired, camera]
generated_by: genera-note
updated: 2026-11-27
---
# Camera Shake Wiggle POI

## Ricerca · shake camera con wiggle sul point interest poi

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-012`, categoria camera. Tremolio da camera a mano: la scena fa un lento push-in e trema in modo continuo, come una camera two-node di After Effects con wiggle(frequenza, ampiezza) sul Point of Interest. Il tremolio è a bassa ampiezza e si nota di più quando il push-in si ferma.

## 2. Obiettivo visivo
Alt+clic sullo stopwatch del Point of Interest della camera two-node con un'espressione wiggle a bassa ampiezza (tipicamente wiggle(1,8)-(1.5,20), sporadicamente (0.2,20) o (3,10)): tremolio da camera a mano, più evidente quando la camera si ferma; con motion blur sembra fisico.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena alla scala iniziale, già in tremolio.
- Fine: Camera ferma alla scala finale; il tremolio continua (effetto continuo, non un'entrata).

## 5. Riferimenti e provenienza
- I Edited 3D GPS Map and showed you how | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=2uqByzETpYU&t=926s (15:26–15:47)
- BartVFX Secret to 3D Editing (bart-vfx) — https://www.youtube.com/watch?v=49Mta68ZNH0&t=447s (7:27–8:11)
- I made SPOTIFY AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=4Bv00LnTXQ4&t=862s (14:22–14:45)
- How to create 3D Timeline Effect (bart-vfx) — https://www.youtube.com/watch?v=7AlUAz5cuBE&t=282s (4:42–5:03)
- How I Edited 3D Smooth Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=8GgQYioIewc&t=620s (10:20–10:43)
- Documentary Editing + 3D is Insane! | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=ACz18GHdbjI&t=1359s (22:39–22:59)

In After Effects (dalla fonte):
- Camera > Transform, Alt+clic sullo stopwatch del point of interest
- Espressione wiggle(1, 12)
- Alt+click sullo stopwatch di Point of Interest della camera
- Espressione: wiggle(2,20)
- Porta i valori a wiggle(3,25) per un effetto più visibile
- Camera > Transform: stopwatch del point of interest
- Ampiezza aumentata a 115, poiché 12 risultava troppo debole
- Alt+clic sul point of interest della camera
- Espressione wiggle(1.5, 20)
- Cambio di risoluzione per rendere il lavoro più gestibile (dettato solo change the resolution, senza valore)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `barra` (shape, dentro `scena`)

## 7. Principio di animazione
Alt+clic sullo stopwatch del Point of Interest della camera two-node con un'espressione wiggle a bassa ampiezza (tipicamente wiggle(1,8)-(1.5,20), sporadicamente (0.2,20) o (3,10)): tremolio da camera a mano, più evidente quando la camera si ferma; con motion blur sembra fisico.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `scena.scale`: t=`0` → `zoomIniziale`; t=`quotaPushIn` → `zoomFinale` (`easing`); t=`1` → `zoomFinale`
- `scena.wiggle`: t=`0` → [`ampiezza`, `ampiezza`, `frequenza`, `rollio`]; t=`1` → [`ampiezza`, `ampiezza`, `frequenza`, `rollio`]

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "CAMERA" | Testo |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `frequenza` | number | 1.5 | Frequenza del wiggle (oscillazioni al secondo) |
| `ampiezza` | number | 20 | Ampiezza del wiggle (px) |
| `rollio` | number | 0 | Rollio della camera (°, 0 = solo spostamento) |
| `zoomIniziale` | number | 1.08 | Scala iniziale (deve coprire l'ampiezza: i bordi non devono scoprirsi) |
| `zoomFinale` | number | 1.12 | Scala finale del push-in |
| `quotaPushIn` | number | 0.7 | Quota della durata occupata dal push-in (poi la camera si ferma) |
| `easing` | easing | "power2.inOut" | Easing del push-in |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `colorScena` | color | "#2a2420" | Colore della scena |
| `colorAccento` | color | "#ff8a3d" | Colore della barra |
| `background` | color | "#000000" | Sfondo dietro la scena (visibile solo se i bordi si scoprono) |

## 13. Limitazioni tecniche
- Approssimazione: il wiggle sul Point of Interest di una camera two-node orienta la visuale; qui è reso come spostamento (ed eventuale rollio) dell'intera scena, equivalente per soggetti lontani e angoli piccoli.
- La scala deve coprire l'ampiezza: zoomIniziale - 1 deve essere almeno 2 x ampiezza / 1080, altrimenti si scopre lo sfondo.
- Rumore deterministico (seme), identico nei due motori. In HyperFrames usa il campionatore.
- Il motion blur (shutter) citato nei tutorial non è modellato: i fotogrammi restano nitidi.
- Valori di Bart: wiggle(1,8)-(1.5,20), sporadicamente (0.2,20) e (3,10); l'ampiezza di AE è in unità del Point of Interest, qui resa 1:1 in pixel («valore stimato»). Scala iniziale, finale, quota del push-in, rollio 0 sono valori stimati.
- sfondoScena ha zIndex -1: un elemento position:absolute viene disegnato sopra i fratelli non posizionati (testo e barra) a prescindere dall'ordine nel documento.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `camera-shake-wiggle-poi`, `camera-shake-wiggle-poi--lento`, `camera-shake-wiggle-poi--visibile`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/camera-shake-wiggle-poi/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/camera-shake-wiggle-poi/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/camera-shake-wiggle-poi/previews/default/confronto.json)
- [confronto lento](../library/techniques/camera-shake-wiggle-poi/previews/lento/confronto.json)
- [confronto visibile](../library/techniques/camera-shake-wiggle-poi/previews/visibile/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9964 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (lotto 1 (20/11/2026): fogli guardati dopo la correzione dell'ordine dei livelli; light-sweep-bordo ha un bordo luminoso poco contrastato) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/camera-shake-wiggle-poi/previews/default/foglio.jpg) · [lento](../library/techniques/camera-shake-wiggle-poi/previews/lento/foglio.jpg) · [visibile](../library/techniques/camera-shake-wiggle-poi/previews/visibile/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
