---
id: motion-050
slug: track-matte-shape-reveal
name: Rivelazione con track matte a forma
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 6 video (voce di catalogo «track-matte-shape-reveal»)"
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
keywords: ["rivelazione","con","track","matte","forma","shape","reveal"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Rivelazione con track matte a forma

## Ricerca · rivelazione con track matte forma shape reveal

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-050`, categoria transizione. Un rettangolo arrotondato fa da track matte per logo, banner o immagine: il contenuto si vede solo nella sagoma, che si apre da una larghezza minima. In modalità «copri» (matte invertito) una copertura arrotondata scorre via e rivela il contenuto.

## 2. Obiettivo visivo
Un rettangolo arrotondato o cover fa da track matte (anche invertito) per logo, banner o immagini: il contenuto si vede solo nella sagoma, che si apre con Size o scala orizzontale da zero.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Sagoma invisibile (opacità 0); in modo apri sottile, in modo copri coperta dalla copertura.
- Fine: Sagoma arrotondata a piena larghezza con il contenuto interamente visibile.

## 5. Riferimenti e provenienza
- How to make Viral SAAS Editing Style (bart-vfx) — https://www.youtube.com/watch?v=-vOouetMTno&t=163s (2:43–3:51)
- Every Editor Uses that Bounce Effect - You Should Too (bart-vfx) — https://www.youtube.com/watch?v=JgQrFKR6LGk&t=89s (1:29–3:39)
- I made a FAKE APPLE AD for Severance and showed you how (bart-vfx) — https://www.youtube.com/watch?v=OGGCp4Q6S6Q&t=89s (1:29–1:51)
- How to actually make Apple UI Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=e8PBPn6G73w&t=309s (5:09–6:50)
- I made NETFLIX AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=gCE4T6ebYy8&t=263s (4:23–6:05)
- I Accidentally Created a SICK 3D Edit (bart-vfx) — https://www.youtube.com/watch?v=tT2KzNIVyhk&t=84s (1:24–1:49)

In After Effects (dalla fonte):
- Round rectangle tool con constraint proportions disattivato, dimensioni 705 e 920
- Il livello BG usa la cornice come track matte, così lo sfondo è visibile solo dentro la forma
- Ridurre il roundness degli angoli per avvicinarsi allo stile Stripe
- Duplicare la cornice in stroke: fill disattivato, stroke grigio chiaro, stroke width 1
- Modes: track matte del logo impostato sul layer 'logo BG', riabilitare il layer
- Keyframe di posizione del logo e dimensione X del rettangolo impostata a 50 all'inizio
- Nel secondo movimento espandere X del rettangolo e spostare il logo nell'angolo sinistro
- Creare un rettangolo di copertura (Cover) senza stroke e con fill.
- Nel livello del logo, impostare il Track Matte su Cover.
- Invertire il matte e spostare la copertura per rivelare il logo.

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `sagoma` (shape, dentro `frame`)
- `contenuto` (shape, dentro `sagoma`)
- `testo` (text, dentro `contenuto`)
- `bordo` (shape, dentro `sagoma`)
- `copertura` (shape, dentro `sagoma`)

## 7. Principio di animazione
Un rettangolo arrotondato o cover fa da track matte (anche invertito) per logo, banner o immagini: il contenuto si vede solo nella sagoma, che si apre con Size o scala orizzontale da zero.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `sagoma.width`: t=`0` → `modo` (per opzione); t=`1` → `larghezza` (`easing`)
- `sagoma.opacity`: t=`0` → `0`; t=`0.2` → `1` (`power2.out`); t=`1` → `1`
- `copertura.opacity`: t=`0` → `modo` (per opzione); t=`1` → `modo` (per opzione)
- `copertura.translate`: t=`0` → [`0`, `0`]; t=`1` → `distanza` (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LOGO" | Testo del contenuto |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `modo` | enum | "apri" | Modo: apri = la sagoma si allarga; copri = la copertura scorre via (matte invertito) |
| `direzione` | enum | "right" | Direzione in cui scorre la copertura (modo copri) |
| `easing` | easing | "expo.out" | Easing |
| `larghezza` | number | 705 | Larghezza (px) |
| `altezza` | number | 920 | Altezza (px) |
| `xIniziale` | number | 50 | Larghezza iniziale (px, modo apri) |
| `raggio` | number | 90 | Angoli arrotondati (px) |
| `distanza` | number | 1000 | Corsa della copertura (px, modo copri) |
| `spessoreBordo` | number | 1 | Spessore del bordo (px) |
| `coloreBordo` | color | "#c8c4d0" | Colore del bordo |
| `coloreContenuto` | color | "#2a2540" | Colore del contenuto |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo (e colore della copertura) |

## 13. Limitazioni tecniche
- Il track matte è la sagoma stessa: un div arrotondato con overflow hidden che ritaglia il contenuto (come in contenuto-track-matte-frame). Un matte a forma libera non è disponibile.
- Il matte invertito di After Effects non esiste: in modo «copri» una copertura arrotondata dello stesso colore dello sfondo scorre via e rivela il contenuto. Funziona solo se lo sfondo è un colore pieno (parametro background, usato anche per la copertura). La copertura è clippata dalla sagoma.
- Il contenuto ha larghezza fissa e resta centrato mentre la sagoma si apre (stessa impressione della dimensione X animata dal centro).
- Valori di Bart: dimensioni 705×920, bordo (stroke) 1 px grigio chiaro, larghezza iniziale 50, opacità iniziale 0. Stimati: raggio 90 (Bart «ridurre la roundness» per lo stile Stripe), corsa della copertura 1000, colori, testo, durata e easing.
- Non modellati: il logo che si muove nell'angolo (secondo movimento), la scala X iniziale 0, il track matte di un livello immagine reale (qui testo su fondo pieno).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `track-matte-shape-reveal`, `track-matte-shape-reveal--copri-sinistra`, `track-matte-shape-reveal--pillola`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/track-matte-shape-reveal/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/track-matte-shape-reveal/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto copri-sinistra](../library/techniques/track-matte-shape-reveal/previews/copri-sinistra/confronto.json)
- [confronto default](../library/techniques/track-matte-shape-reveal/previews/default/confronto.json)
- [confronto pillola](../library/techniques/track-matte-shape-reveal/previews/pillola/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9944 · 2 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori; SSIM sotto soglia per antialiasing e grana) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [copri-sinistra](../library/techniques/track-matte-shape-reveal/previews/copri-sinistra/foglio.jpg) · [default](../library/techniques/track-matte-shape-reveal/previews/default/foglio.jpg) · [pillola](../library/techniques/track-matte-shape-reveal/previews/pillola/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
