---
id: motion-053
slug: scatter-3d-casuale
name: Elementi sparsi in 3D a profondità casuali
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 6 video (voce di catalogo «scatter-3d-casuale»)"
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
keywords: ["elementi","sparsi","profondità","casuali","scatter","casuale","3d"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Elementi sparsi in 3D a profondità casuali

## Ricerca · elementi sparsi profondità casuali scatter casuale 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-053`, categoria 3d. Otto copie di un elemento (banconote, nastri, polaroid, pagine) sono disperse nel quadro cambiando solo Z e orientamento, con scala identica: così non sembrano di misure diverse ma di profondità diverse. La camera avanza attraverso le copie e ne crea la stratificazione tridimensionale (prospettiva con focale 80 mm, 2400 px).

## 2. Obiettivo visivo
Gli elementi (banconote, nastri, polaroid, pagine) sono duplicati e dispersi cambiando solo Z e orientation (scala identica) così non sembrano di misure diverse; la camera li attraversa per creare stratificazione tridimensionale.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Copie sparse a profondità e orientamenti diversi, camera ferma.
- Fine: Camera avanzata di «avanzamento» px: le copie vicine si ingrandiscono per prospettiva e le più lontane restano piccole.

## 5. Riferimenti e provenienza
- BartVFX Secret to 3D Editing (bart-vfx) — https://www.youtube.com/watch?v=49Mta68ZNH0&t=116s (1:56–2:40)
- Making Animation in 10 minutes (Editing Challenge) (bart-vfx) — https://www.youtube.com/watch?v=BMkp7LLVqvY&t=388s (6:28–7:11)
- I Spilled My 3D Editing Secrets (bart-vfx) — https://www.youtube.com/watch?v=Nf586dnwrl8&t=67s (1:07–2:10)
- Steal that 3D Animation to get views on Instagram (bart-vfx) — https://www.youtube.com/watch?v=h9iER4TgUDg&t=176s (2:56–5:42)
- Creating UI Animation that feels 3D (bart-vfx) — https://www.youtube.com/watch?v=jczP2euorYc&t=510s (8:30–10:12)
- Full 3D Viral Editing by BartVFX (bart-vfx) — https://www.youtube.com/watch?v=wPUDhGWc8-w&t=196s (3:16–4:43)

In After Effects (dalla fonte):
- Duplica l'asset (Motion Essence 8) e spostalo in alto a destra e verso il fondo
- Ripeti con più copie in posizioni diverse
- Ruota gli oggetti per variare l'orientamento
- Polaroid convertite in 3D e messe davanti allo schermo
- Scala aumentata e modifica di Orientation per girarle
- Posizione nello sfondo, con un secondo livello spostato sullo schermo
- Bloccare gli altri layer; scalare le banconote; posizionarle in punti casuali
- Duplicare una banconota e avvicinarla alla camera; modificare orientamento e posizione
- Selezionare tutte, tasto P, keyframe di posizione e spostare; scalare il gruppo
- Sbloccare i layer; keyframe Position del Cam Control all'inizio e avvicinarsi al personaggio

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `copia1` (shape, dentro `scena`)
- `valore1` (text, dentro `copia1`)
- `copia2` (shape, dentro `scena`)
- `valore2` (text, dentro `copia2`)
- `copia3` (shape, dentro `scena`)
- `valore3` (text, dentro `copia3`)
- `copia4` (shape, dentro `scena`)
- `valore4` (text, dentro `copia4`)
- `copia5` (shape, dentro `scena`)
- `valore5` (text, dentro `copia5`)
- `copia6` (shape, dentro `scena`)
- `valore6` (text, dentro `copia6`)
- `copia7` (shape, dentro `scena`)
- `valore7` (text, dentro `copia7`)
- `copia8` (shape, dentro `scena`)
- `valore8` (text, dentro `copia8`)

## 7. Principio di animazione
Gli elementi (banconote, nastri, polaroid, pagine) sono duplicati e dispersi cambiando solo Z e orientation (scala identica) così non sembrano di misure diverse; la camera li attraversa per creare stratificazione tridimensionale.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `scena.translateZ`: t=`0` → `0`; t=`1` → `avanzamento` (`easingCamera`)
- `copia1.translateZ`: t=`0` → `profondita`; t=`1` → `profondita`
- `copia1.rotateX`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia1.rotateY`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia1.rotate`: t=`0` → `rotazioneZ`; t=`1` → `rotazioneZ`
- `copia2.translateZ`: t=`0` → `profondita`; t=`1` → `profondita`
- `copia2.rotateX`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia2.rotateY`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia2.rotate`: t=`0` → `rotazioneZ`; t=`1` → `rotazioneZ`
- `copia3.translateZ`: t=`0` → `profondita`; t=`1` → `profondita`
- `copia3.rotateX`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia3.rotateY`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia3.rotate`: t=`0` → `rotazioneZ`; t=`1` → `rotazioneZ`
- `copia4.translateZ`: t=`0` → `profondita`; t=`1` → `profondita`
- `copia4.rotateX`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia4.rotateY`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia4.rotate`: t=`0` → `rotazioneZ`; t=`1` → `rotazioneZ`
- `copia5.translateZ`: t=`0` → `profondita`; t=`1` → `profondita`
- `copia5.rotateX`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia5.rotateY`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia5.rotate`: t=`0` → `rotazioneZ`; t=`1` → `rotazioneZ`
- `copia6.translateZ`: t=`0` → `profondita`; t=`1` → `profondita`
- `copia6.rotateX`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia6.rotateY`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia6.rotate`: t=`0` → `rotazioneZ`; t=`1` → `rotazioneZ`
- `copia7.translateZ`: t=`0` → `profondita`; t=`1` → `profondita`
- `copia7.rotateX`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia7.rotateY`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia7.rotate`: t=`0` → `rotazioneZ`; t=`1` → `rotazioneZ`
- `copia8.translateZ`: t=`0` → `profondita`; t=`1` → `profondita`
- `copia8.rotateX`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia8.rotateY`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `copia8.rotate`: t=`0` → `rotazioneZ`; t=`1` → `rotazioneZ`

## 10. Curve di easing
- `easingCamera`: power2.inOut (alternative: sine.inOut, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "$" | Testo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `prospettiva` | number | 2400 | Prospettiva (px; lunghezza focale 80 mm su 36 mm di larghezza: 80 × 1080 / 36 = 2400) |
| `profondita` | number | 1000 | Dispersione in Z (px: le copie stanno tra -profondità e +40% di profondità) |
| `inclinazione` | number | 40 | Orientamento massimo X/Y (°) |
| `rotazioneZ` | number | 20 | Rotazione Z massima (°) |
| `avanzamento` | number | 900 | Avanzamento della camera attraverso le copie (px) |
| `easingCamera` | easing | "power2.inOut" | Easing della camera |
| `larghezzaCard` | number | 380 | Larghezza copia (px) |
| `altezzaCard` | number | 200 | Altezza copia (px) |
| `raggio` | number | 18 | Raggio degli angoli (px) |
| `colore` | color | "#2e7d4f" | Colore copie pari |
| `coloreAlt` | color | "#3f9a62" | Colore copie dispari |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione (px) |
| `background` | color | "#14110f" | Sfondo |

## 13. Limitazioni tecniche
- La prospettiva CSS sul quadro sostituisce la camera 80 mm (focale in px = 80 × 1080 / 36 = 2400, ipotizzando 36 mm di larghezza del sensore). La camera è resa spostando in Z il gruppo «scena», non una camera vera.
- Posizioni nel quadro, valori di Z, orientamento e rotazione sono assegnati in modo deterministico (non casuale) per ogni copia, in proporzione ai parametri profondita, inclinazione e rotazioneZ: il tutorial non dà valori numerici oltre la focale.
- Copie con Z positiva + avanzamento oltre la prospettiva (2400) passerebbero dietro la camera: tieni profondita*0,4 + avanzamento sotto la prospettiva.
- Il flip orizzontale per il lato opposto (Flip Horizontal) si ottiene con inclinazioni di segno opposto; non modellato come tecnica a parte.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `scatter-3d-casuale`, `scatter-3d-casuale--leggera`, `scatter-3d-casuale--profonda`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/scatter-3d-casuale/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/scatter-3d-casuale/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/scatter-3d-casuale/previews/default/confronto.json)
- [confronto leggera](../library/techniques/scatter-3d-casuale/previews/leggera/confronto.json)
- [confronto profonda](../library/techniques/scatter-3d-casuale/previews/profonda/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9976 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/scatter-3d-casuale/previews/default/foglio.jpg) · [leggera](../library/techniques/scatter-3d-casuale/previews/leggera/foglio.jpg) · [profonda](../library/techniques/scatter-3d-casuale/previews/profonda/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
