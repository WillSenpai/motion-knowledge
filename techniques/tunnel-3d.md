---
id: motion-204
slug: tunnel-3d
name: Tunnel 3D di pannelli
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «tunnel-3d»)"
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
keywords: ["tunnel","pannelli","3d"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Tunnel 3D di pannelli

## Ricerca · tunnel pannelli 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-204`, categoria 3d. Copie di pannelli (strisce, banner, polaroid) sono disposte a distanze uguali su Z e ruotate di ±90° sui due lati a formare le pareti di un tunnel; la camera le attraversa (i pannelli scorrono verso lo spettatore) mentre l'intero tunnel ruota da zero. Camera 35 mm = prospettiva CSS sul quadro; il null ruotato è il gruppo «tunnel».

## 2. Obiettivo visivo
Copie di strisce, banner, polaroid o griglia sono disposte a distanze uguali su Z, con rotazione ±90° sui lati a formare le pareti; la camera (80-135 mm) le attraversa e una rotazione del null da zero accentua il tunnel, con keyframe estremi se serve.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Tunnel diritto (rotazione 0): due file di pannelli sulle pareti, la prima copia a Z = 0 e le altre sempre più lontane e più scure.
- Fine: La camera è avanzata di `avanzamento` px (ogni pannello è venuto incontro allo spettatore) e il tunnel è ruotato di `rotazioneFinale` gradi.

## 5. Riferimenti e provenienza
- How to create 3D Timeline Effect (bart-vfx) — https://www.youtube.com/watch?v=7AlUAz5cuBE&t=21s (0:21–2:10)
- How to actually make Trending UI Animations in After Effects! (bart-vfx) — https://www.youtube.com/watch?v=YXOSnWXWo_I&t=1904s (31:44–34:52)
- BartVFX creates 3D Animation (bart-vfx) — https://www.youtube.com/watch?v=o99OBn458K0&t=60s (1:00–1:46)
- I Accidentally Created a SICK 3D Edit (bart-vfx) — https://www.youtube.com/watch?v=tT2KzNIVyhk&t=109s (1:49–2:34)

In After Effects (dalla fonte):
- Nuova camera con preset 35 mm
- Null object parentato alla camera, colore ciano
- Attivare 3D su tutti i layer
- Rotazione X a -90
- Posizione Z per allineare la striscia con la linea inferiore, poi con la superiore
- Ctrl+D e rotazione Y a 90 per i lati
- Precomp «timelines» con Continuously Rasterize
- Shift+clic su R e keyframe della rotazione a zero
- Primo valore del keyframe portato a 1 per ottenere 360 gradi
- F9, poi Graph Editor con picco al centro

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `tunnel` (group, dentro `frame`)
- `muroSx` (repeater, dentro `tunnel`)
- `muroDx` (repeater, dentro `tunnel`)

## 7. Principio di animazione
Copie di strisce, banner, polaroid o griglia sono disposte a distanze uguali su Z, con rotazione ±90° sui lati a formare le pareti; la camera (80-135 mm) le attraversa e una rotazione del null da zero accentua il tunnel, con keyframe estremi se serve.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `tunnel.rotate`: t=`0` → `0`; t=`1` → `rotazioneFinale` (`easing`)
- `muroSx.translate`: t=`0` → [`distanzaMuri`, `0`]; t=`1` → [`distanzaMuri`, `0`]
- `muroSx.rotateY`: t=`0` → `angoloMuri`; t=`1` → `angoloMuri`
- `muroSx.translateZ`: t=`0` → `0`; t=`1` → `avanzamento` (`easing`)
- `muroSx.opacity`: t=`0` → `1`; t=`1` → `1`
- `muroDx.translate`: t=`0` → [`distanzaMuri`, `0`]; t=`1` → [`distanzaMuri`, `0`]
- `muroDx.rotateY`: t=`0` → `angoloMuri`; t=`1` → `angoloMuri`
- `muroDx.translateZ`: t=`0` → `0`; t=`1` → `avanzamento` (`easing`)
- `muroDx.opacity`: t=`0` → `1`; t=`1` → `1`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "TUNNEL" | Testo di ogni pannello |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `prospettiva` | number | 1050 | Prospettiva (px; focale 35 mm su 36 mm di sensore: 35 × 1080 / 36 = 1050; 80 mm = 2400, 135 mm = 4050) |
| `copie` | integer | 8 | Pannelli per parete |
| `passoZ` | number | 460 | Distanza tra i pannelli su Z (px; larghezza del pannello + spazio) |
| `avanzamento` | number | 460 | Avanzamento della camera (px; = passoZ per un ciclo identico a se stesso) |
| `larghezzaPannello` | number | 420 | Lunghezza del pannello lungo il tunnel (px) |
| `altezzaPannello` | number | 1400 | Altezza del pannello (px) |
| `distanzaMuri` | number | 380 | Distanza di ogni parete dall'asse (px) |
| `angoloMuri` | number | 90 | Rotazione Y delle pareti (°, +90 sinistra, −90 destra) |
| `rotazioneFinale` | number | 120 | Rotazione finale del tunnel (° da zero) |
| `passoOpacita` | number | -0.07 | Dissolvenza per pannello (verso il fondo) |
| `easing` | easing | "power2.inOut" | Easing della camera e della rotazione |
| `coloreSinistra` | color | "#ff8a3d" | Colore pareti sinistra |
| `coloreDestra` | color | "#4b6bff" | Colore pareti destra |
| `coloreFondo` | color | "#1a1230" | Colore di fondo dei pannelli (sfumatura) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 64 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Camera 35 mm = prospettiva CSS di 1050 px sul quadro (35 × 1080 / 36 con sensore di 36 mm, ipotesi). Il preset 80 mm del tutorial corrisponde a 2400 px e lo zoom a 135 mm a 4050 px: si cambiano dal parametro `prospettiva`.
- La camera non si muove: sono i pannelli a venirle incontro su Z (stesso risultato visivo di una camera che avanza). Con `avanzamento` = `passoZ` la scena finale è identica alla iniziale (ciclo continuo).
- Pareti sinistra e destra: rotazione Y ±90° (valori del tutorial); il tutorial parte da rotazione X −90 per le strisce e ruota i duplicati di Y 90: qui i pannelli sono già verticali. Il tunnel non ha pavimento né soffitto (griglia con bordo 1 px, maschera ellittica e CC Light Sweep non modellati).
- La rotazione del null da 0 a 120° (valore finale citato) ruota il gruppo «tunnel» su Z. I keyframe estremi/time-reverse del tutorial si ottengono con `rotazioneFinale` negativo.
- Distanza dalle pareti (380 px), altezza del pannello (1400 px), passo su Z (460 px), numero di pannelli (8) e dissolvenza verso il fondo sono stimati. Il contenuto (testo, gradiente) è dimostrativo: nel tutorial i pannelli sono strisce, banner, polaroid o una griglia.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `tunnel-3d`, `tunnel-3d--camera-80mm`, `tunnel-3d--pochi-pannelli`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/tunnel-3d/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/tunnel-3d/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto camera-80mm](../library/techniques/tunnel-3d/previews/camera-80mm/confronto.json)
- [confronto default](../library/techniques/tunnel-3d/previews/default/confronto.json)
- [confronto pochi-pannelli](../library/techniques/tunnel-3d/previews/pochi-pannelli/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9972 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [camera-80mm](../library/techniques/tunnel-3d/previews/camera-80mm/foglio.jpg) · [default](../library/techniques/tunnel-3d/previews/default/foglio.jpg) · [pochi-pannelli](../library/techniques/tunnel-3d/previews/pochi-pannelli/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
