---
id: motion-067
slug: rotazione-z-livello-3d
name: Rotazione Z di un livello 3D con ease
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «rotazione-z-livello-3d»)"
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
keywords: ["rotazione","livello","con","ease","z","3d"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Rotazione Z di un livello 3D con ease

## Ricerca · rotazione livello con ease z 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-067`, categoria 3d. Un livello 3D (logo con testo) ruota sull'asse Z fino a 40° (o a un giro completo) mentre si avvicina alla camera dalla profondità, con una curva a picco a sinistra: ingresso netto e frenata lunga. Sotto il logo un testo leggero compare con una piccola rotazione.

## 2. Obiettivo visivo
Un livello 3D (logo, testo, riquadro, freccia) ruota sull'asse Z fino a 40° o a un giro completo mentre si sposta in profondità o verso la camera, con un picco a sinistra nel grafico per un ingresso netto.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Livello lontano, ruotato di 40° e invisibile.
- Fine: Livello dritto (rotazione 0) in Z = 0, sottotitolo visibile.

## 5. Riferimenti e provenienza
- Creating 3D Scene from Scratch (bart-vfx) — https://www.youtube.com/watch?v=7uu3rbpD2vM&t=498s (8:18–9:05)
- How to Smoothly Slide Out Assets (bart-vfx) — https://www.youtube.com/watch?v=N1Eu8GK40R8&t=373s (6:13–6:33)
- ChatGPT told me what to EDIT in only 15 minutes (bart-vfx) — https://www.youtube.com/watch?v=gqNfYCC_J7k&t=360s (6:00–6:20)
- How to Actually Create Smooth 3D Camera Movement (bart-vfx) — https://www.youtube.com/watch?v=jd9Js7zWVwM&t=72s (1:12–1:38)
- 12 FPS for 3D Editing is Epic (Part 2 of Recreating Intro) (bart-vfx) — https://www.youtube.com/watch?v=m59_0u0J7Kc&t=247s (4:07–4:47)

In After Effects (dalla fonte):
- Importare il logo, scalarlo, precomporlo e attivare il 3D
- Posizionare il logo vicino alla camera con Z
- Keyframe di Position e Z Rotation (P + Shift+R)
- Applicare easy ease e nel Graph Editor creare un picco a sinistra, allungando il movimento
- Tasto R e rotazione a 180
- Testo con font light e dimensione ridotta
- Ricentrare il testo e spostarlo più in basso
- Null 'planet controller' con il riquadro collegato e 3D attivo
- Keyframe di movimento verso la camera
- Rotazione sull'asse Z con keyframe

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `livello` (shape, dentro `scena`)
- `testo` (text, dentro `livello`)
- `sottotitolo` (text, dentro `scena`)

## 7. Principio di animazione
Un livello 3D (logo, testo, riquadro, freccia) ruota sull'asse Z fino a 40° o a un giro completo mentre si sposta in profondità o verso la camera, con un picco a sinistra nel grafico per un ingresso netto.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `livello.rotate`: t=`0` → `rotazione`; t=`1` → `0` (`easing`)
- `livello.translateZ`: t=`0` → `profondita`; t=`1` → `0` (`easing`)
- `livello.opacity`: t=`0` → `0`; t=`0.25` → `1` (`power2.out`)
- `sottotitolo.opacity`: t=`0` → `0`; t=`0.4` → `0`; t=`1` → `1` (`power2.out`)
- `sottotitolo.translate`: t=`0` → [`0`, `40`]; t=`0.4` → [`0`, `40`]; t=`1` → [`0`, `0`] (`expo.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LOGO" | Testo del livello 3D |
| `sottotitolo` | string | "rotazione z" | Testo leggero sotto il livello |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `rotazione` | number | 40 | Rotazione Z di partenza (gradi; 360 = un giro, negativo = antiorario) |
| `profondita` | number | 900 | Partenza lontano dalla camera (Z, px) |
| `prospettiva` | number | 1400 | Prospettiva (px) |
| `easing` | easing | "expo.out" | Easing (picco a sinistra) |
| `larghezza` | number | 620 | Larghezza del livello (px) |
| `altezza` | number | 620 | Altezza del livello (px) |
| `raggio` | number | 120 | Raggio degli angoli (px) |
| `coloreLivello` | color | "#ff4d6d" | Colore del livello |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `coloreSottotitolo` | color | "#cfc8bc" | Colore del sottotitolo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Rotazione sull'asse Z (in piano) con ordine di trasformazione identico nei due motori; la profondità dà l'effetto di avvicinamento alla camera (prospettiva CSS sul frame, non una camera 3D).
- Valori di Bart: rotazione Z di 40° nell'ingresso del logo, anche 180° e -90° (asse non indicato nel parlato) e il giro completo (360 come test); qui il default è 40°. Easy Ease con picco a sinistra nel Graph Editor reso con expo.out.
- Il livello parte da una profondità di 900 px e da 0 di opacità (stima); il testo leggero è Arial peso 300 (nel tutorial un font light a dimensione ridotta). Le frecce, il planet controller e le rotazioni di riquadri non sono modellati: si ottengono cambiando forma e colore del livello.
- Non c'è sfasamento di Position e Rotation: partono insieme con la stessa curva.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `rotazione-z-livello-3d`, `rotazione-z-livello-3d--antiorario-90`, `rotazione-z-livello-3d--giro-completo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/rotazione-z-livello-3d/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/rotazione-z-livello-3d/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto antiorario-90](../library/techniques/rotazione-z-livello-3d/previews/antiorario-90/confronto.json)
- [confronto default](../library/techniques/rotazione-z-livello-3d/previews/default/confronto.json)
- [confronto giro-completo](../library/techniques/rotazione-z-livello-3d/previews/giro-completo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9980 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [antiorario-90](../library/techniques/rotazione-z-livello-3d/previews/antiorario-90/foglio.jpg) · [default](../library/techniques/rotazione-z-livello-3d/previews/default/foglio.jpg) · [giro-completo](../library/techniques/rotazione-z-livello-3d/previews/giro-completo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
