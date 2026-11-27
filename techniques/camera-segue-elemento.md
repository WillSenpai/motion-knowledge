---
id: motion-084
slug: camera-segue-elemento
name: Camera che segue un elemento o il puntatore
category: camera
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «camera-segue-elemento»)"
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
keywords: ["camera","che","segue","elemento","puntatore"]
tags: [motion-design, after-effects-inspired, camera]
generated_by: genera-note
updated: 2026-11-27
---
# Camera che segue un elemento o il puntatore

## Ricerca · camera che segue elemento puntatore

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-084`, categoria camera. Una catena di controller (gruppi annidati, come i null parentati di After Effects) sposta e ingrandisce la scena mentre un puntatore la attraversa: il controller 1 insegue l'inizio del movimento, il controller 2 ne porta la coda con keyframe sovrapposti, il controller 3 avvicina con una scala. L'inquadratura sembra inseguire il puntatore. Versione 2D: niente camera 3D.

## 2. Obiettivo visivo
Un controller principale con controller secondari parentati in catena sposta la scena in 2D o in 3D in sincronia con il puntatore del mouse o con un oggetto (onda, cursore), così l'inquadratura sembra inseguirlo. Le sovrapposizioni dei keyframe mantengono il movimento continuo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Inquadratura ferma sulla scena, puntatore in basso a sinistra.
- Fine: Scena spostata e ingrandita: il puntatore, arrivato in alto a destra, resta vicino al centro dell'inquadratura.

## 5. Riferimenti e provenienza
- Boost Your Edits with This Must-Have Effect (bart-vfx) — https://www.youtube.com/watch?v=4BqeKvrP-N8&t=360s (6:00–6:21)
- Steal that Interactive UI Animation! (bart-vfx) — https://www.youtube.com/watch?v=PInsfrmov2s&t=1027s (17:07–19:51)
- How to Edit Premium UI Animations (Starbucks Edition)  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=Y_ySbQJ-kEE&t=931s (15:31–17:42)
- How to actually make UI Editing Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=gD-ypLsKls4&t=1632s (27:12–28:35)

In After Effects (dalla fonte):
- Muovere la camera in modo che segua l'onda verso il basso (indicato come tocco extra, non mostrato)
- Creare una camera con preset 35 mm e posizionarla in basso.
- Creare un null cam control e parentarvi la camera.
- Attivare il 3D su tutti i livelli e creare keyframe di Position sul null.
- Duplicare il null con Ctrl+D, premere U, cancellare l'ultimo keyframe, parentare il null 1 al 2 e ripetere per 2 al 3, 3 al 4 e 4 al 5.
- Applicare il picco al centro (mid-graph) a ogni movimento e sincronizzarne il tempo con il puntatore.
- Null all controller 1; pick whip di tutti i layer tranne lo sfondo e il puntatore
- Keyframe di posizione del controller, mid graph; Ctrl+D, eliminare l'ultimo keyframe, parentare a controller 2
- Controller 3 con scala per avvicinarsi alla tazza; controller 4 per la coda del movimento, senza scala
- Sovrapporre i keyframe tra i controller per continuita

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `controller1` (group, dentro `frame`)
- `controller2` (group, dentro `controller1`)
- `controller3` (group, dentro `controller2`)
- `cardA` (shape, dentro `controller3`)
- `cardB` (shape, dentro `controller3`)
- `cardC` (shape, dentro `controller3`)
- `bersaglio` (shape, dentro `controller3`)
- `puntatore` (shape, dentro `controller3`)

## 7. Principio di animazione
Un controller principale con controller secondari parentati in catena sposta la scena in 2D o in 3D in sincronia con il puntatore del mouse o con un oggetto (onda, cursore), così l'inquadratura sembra inseguirlo. Le sovrapposizioni dei keyframe mantengono il movimento continuo.

## 8. Scomposizione temporale
Default: 72 fotogrammi a 30 fps (0-71).

## 9. Keyframe e trasformazioni
- `controller1.translate`: t=`0` → [`0`, `0`]; t=`0.6` → [`camX1`, `camY1`] (`easing`); t=`1` → [`camX1`, `camY1`]
- `controller2.translate`: t=`0` → [`0`, `0`]; t=`inizioCoda` → [`0`, `0`]; t=`1` → [`camX2`, `camY2`] (`easing`)
- `controller3.scale`: t=`0` → `1`; t=`inizioZoom` → `1`; t=`1` → `zoom` (`easing`)
- `puntatore.translate`: t=`0` → [`puntatoreXa`, `puntatoreYa`]; t=`1` → [`puntatoreXb`, `puntatoreYb`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 72 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing dei controller e del puntatore |
| `camX1` | number | -170 | Controller 1: spostamento della scena in X (px; negativo = la camera va a destra) |
| `camY1` | number | 300 | Controller 1: spostamento della scena in Y (px; positivo = la camera sale) |
| `camX2` | number | -100 | Controller 2 (coda): spostamento aggiuntivo in X (px) |
| `camY2` | number | 210 | Controller 2 (coda): spostamento aggiuntivo in Y (px) |
| `inizioCoda` | number | 0.4 | Dove parte il controller 2 (0-1 della durata: lo spazio fino a 0,6 è sovrapposto al controller 1) |
| `zoom` | number | 1.35 | Controller 3: scala finale (avvicinamento) |
| `inizioZoom` | number | 0.3 | Dove parte l'avvicinamento (0-1 della durata) |
| `puntatoreXa` | number | -250 | Puntatore: partenza X (px dal centro) |
| `puntatoreYa` | number | 450 | Puntatore: partenza Y (px dal centro) |
| `puntatoreXb` | number | 200 | Puntatore: arrivo X (px dal centro) |
| `puntatoreYb` | number | -400 | Puntatore: arrivo Y (px dal centro) |
| `colorePuntatore` | color | "#ffb27a" | Colore del puntatore |
| `coloreCard` | color | "#2a2523" | Colore dei riquadri della scena |
| `coloreBersaglio` | color | "#f4efe6" | Colore del riquadro bersaglio (dove arriva il puntatore) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Versione 2D: i controller sono gruppi annidati con translate e scale. La camera 3D (35 mm, Position nello spazio) non è modellata: gli spostamenti in profondità diventano una scala.
- I keyframe sovrapposti dei controller (controller 2 parte a inizioCoda mentre il controller 1 finisce a 0,6) danno la continuità del movimento; il picco centrale (mid-graph) è approssimato con power2.inOut.
- Valori stimati (il tutorial non cita numeri): spostamenti, zoom 1,35, partenze dei controller, percorso del puntatore.
- Per cambiare scena, sostituire o aggiungere elementi dentro «controller3»: tutto ciò che sta dentro segue la camera.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `camera-segue-elemento`, `camera-segue-elemento--solo-pan`, `camera-segue-elemento--zoom-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/camera-segue-elemento/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/camera-segue-elemento/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[null-controller-globale]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/camera-segue-elemento/previews/default/confronto.json)
- [confronto solo-pan](../library/techniques/camera-segue-elemento/previews/solo-pan/confronto.json)
- [confronto zoom-forte](../library/techniques/camera-segue-elemento/previews/zoom-forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9990 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/camera-segue-elemento/previews/default/foglio.jpg) · [solo-pan](../library/techniques/camera-segue-elemento/previews/solo-pan/foglio.jpg) · [zoom-forte](../library/techniques/camera-segue-elemento/previews/zoom-forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
