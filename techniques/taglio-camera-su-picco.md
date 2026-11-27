---
id: motion-065
slug: taglio-camera-su-picco
name: Taglio di camera sul picco di velocità
category: camera
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «taglio-camera-su-picco»)"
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
keywords: ["taglio","camera","sul","picco","velocità","su"]
tags: [motion-design, after-effects-inspired, camera]
generated_by: genera-note
updated: 2026-11-27
---
# Taglio di camera sul picco di velocità

## Ricerca · taglio camera sul picco velocità su

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-065`, categoria camera. La prima camera sale e termina a velocità massima; al fotogramma del taglio una seconda inquadratura (il cam control duplicato) riprende da quel punto con la stessa direzione e la stessa velocità, frenando con una curva a picco e un leggero zoom. Il taglio netto cade sul picco, quindi si nasconde nel movimento.

## 2. Obiettivo visivo
Il movimento di una camera termina a velocità alta e la camera successiva (cam control duplicato) riprende da quel punto, con un taglio netto tra le due inquadrature. Il picco del grafico cade sul cut per renderlo invisibile e più incisivo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Camera 1 ferma e visibile.
- Fine: Camera 2 ferma al centro, zoom 1.

## 5. Riferimenti e provenienza
- Creating 3D Scene from Scratch (bart-vfx) — https://www.youtube.com/watch?v=7uu3rbpD2vM&t=123s (2:03–3:09)
- How to Create Viral Camera Switch (bart-vfx) — https://www.youtube.com/watch?v=CXzx8RVqHZQ&t=21s (0:21–1:27)
- Watch Me Edit with New After Effects BETA (much faster) (bart-vfx) — https://www.youtube.com/watch?v=_x-8yElZwkY&t=910s (15:10–18:43)
- Edit Like Iman Gadzhi in 2025 (bart-vfx) — https://www.youtube.com/watch?v=oEPz3vCSvGo&t=283s (4:43–5:07)
- These Minimalistic Animations are The Viral Code (bart-vfx) — https://www.youtube.com/watch?v=qnMmGx6_fbM&t=110s (1:50–2:56)

In After Effects (dalla fonte):
- Duplicare il cam controller, eliminare l'ultimo keyframe e parentarlo al precedente
- Spostare la camera con X, selezionare i keyframe, F9 e applicare un grafico con picco molto appuntito
- Tagliare al momento del movimento veloce con Ctrl+Shift+D (split layer)
- Regolare la camera 2 con lo zoom e il tool di orbita per stare dietro la spalla del personaggio
- Creare un ulteriore movimento sulla camera 2 con keyframe ravvicinati e grafico a picco a sinistra
- Nuova camera, preset 35mm
- Camera parentata a un null (cam control), rinominato e colorato
- 3D attivo sul cam control e sul livello IG; sfondo lasciato com'è
- P sul cam control: keyframe e spostamento verso il basso
- Selezionare i keyframe, Easy Ease, Graph Editor: curva a metà (mid graph), estesa per renderla più morbida

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `camera1` (group, dentro `frame`)
- `camera1Sfondo` (shape, dentro `camera1`)
- `camera1Barra` (shape, dentro `camera1`)
- `camera1Testo` (text, dentro `camera1`)
- `camera2` (group, dentro `frame`)
- `camera2Sfondo` (shape, dentro `camera2`)
- `camera2Barra` (shape, dentro `camera2`)
- `camera2Testo` (text, dentro `camera2`)

## 7. Principio di animazione
Il movimento di una camera termina a velocità alta e la camera successiva (cam control duplicato) riprende da quel punto, con un taglio netto tra le due inquadrature. Il picco del grafico cade sul cut per renderlo invisibile e più incisivo.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `camera1.translate`: t=`0` → [`0`, `0`]; t=`tTaglio` → [`0`, `distanza`] (`easingIn`); t=`1` → [`0`, `distanza`]
- `camera1.opacity`: t=`0` → `1`; t=`tTaglio` → `1`; t=`tDopo` → `0` (`none`); t=`1` → `0`
- `camera2.opacity`: t=`0` → `0`; t=`tTaglio` → `0`; t=`tDopo` → `1` (`none`); t=`1` → `1`
- `camera2.translate`: t=`0` → [`0`, `distanza`]; t=`tTaglio` → [`0`, `distanza`]; t=`1` → [`0`, `0`] (`easingOut`)
- `camera2.scale`: t=`0` → `zoomB`; t=`tTaglio` → `zoomB`; t=`1` → `1` (`easingOut`)

## 10. Curve di easing
- `easingIn`: power3.in (alternative: power4.in, expo.in)
- `easingOut`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `testoA` | string | "CAM 1" | Testo dell'inquadratura 1 |
| `testoB` | string | "CAM 2" | Testo dell'inquadratura 2 |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `tTaglio` | number | 0.482759 | Ultimo istante della camera 1 (frazione della durata: fotogramma / (durata - 1); 0,482759 = fotogramma 14 a durata 30) |
| `tDopo` | number | 0.517241 | Primo istante della camera 2 (frazione: un fotogramma dopo il taglio; 0,517241 = fotogramma 15) |
| `distanza` | number | 900 | Spostamento di ciascuna camera (px) |
| `zoomB` | number | 1.15 | Zoom di partenza della camera 2 |
| `easingIn` | easing | "power3.in" | Easing della camera 1 (arriva al picco di velocità) |
| `easingOut` | easing | "expo.out" | Easing della camera 2 (frena dal picco) |
| `coloreA1` | color | "#2b5fd9" | Camera 1: colore in alto |
| `coloreA2` | color | "#0e1a4a" | Camera 1: colore in basso |
| `coloreB1` | color | "#e8553d" | Camera 2: colore in alto |
| `coloreB2` | color | "#3d0f26" | Camera 2: colore in basso |
| `coloreBarra` | color | "#f4efe6" | Colore delle barre (riferimento del movimento) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il taglio è netto: camera 1 resta visibile fino a «tTaglio» incluso e da «tDopo» c'è solo la camera 2 (opacità a gradino di un fotogramma, easing none).
- I tempi dei keyframe sono frazioni della durata: fotogramma × 0,034483 = 1/(durata-1) per durata 30. Con un'altra durata la spec va ricalibrata (scala del tempo) oppure si lasciano durata 30 e si sposta il taglio.
- La camera 1 arriva al taglio con power3.in (velocità massima proprio sul taglio); la camera 2 riparte nella stessa direzione con expo.out (picco a sinistra) e un leggero zoom out. Orbita, Z e posizione «dietro la spalla del personaggio» della camera 2 richiedono 3D reale e non sono modellati; il preset 35 mm non ha effetto in 2D.
- Stimati: distanza 900 px, zoom 1,15, taglio al fotogramma 14, colori e barre (servono a far vedere il movimento). Il cam control duplicato è reso con due gruppi (null) con contenuti diversi per mostrare il taglio.
- Gli sfondi sono più grandi del quadro (1480 × 4920 px) così nessuna camera scopre il fondo spostandosi di 900-1400 px, e hanno zIndex -1 per non coprire barre e testo (position:absolute copre i fratelli non posizionati). Con «distanza» oltre 1500 px alzare anche l'altezza degli sfondi.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `taglio-camera-su-picco`, `taglio-camera-su-picco--spostamento-forte`, `taglio-camera-su-picco--taglio-tardi`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/taglio-camera-su-picco/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/taglio-camera-su-picco/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/taglio-camera-su-picco/previews/default/confronto.json)
- [confronto spostamento-forte](../library/techniques/taglio-camera-su-picco/previews/spostamento-forte/confronto.json)
- [confronto taglio-tardi](../library/techniques/taglio-camera-su-picco/previews/taglio-tardi/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9935 · 14 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori; SSIM sotto soglia per antialiasing e grana) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/taglio-camera-su-picco/previews/default/foglio.jpg) · [spostamento-forte](../library/techniques/taglio-camera-su-picco/previews/spostamento-forte/foglio.jpg) · [taglio-tardi](../library/techniques/taglio-camera-su-picco/previews/taglio-tardi/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
