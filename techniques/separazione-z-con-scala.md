---
id: motion-026
slug: separazione-z-con-scala
name: Separazione in profondità con scala compensata
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 11 video (voce di catalogo «separazione-z-con-scala»)"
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
keywords: ["separazione","profondità","con","scala","compensata","script depth","scala compensata","zoom camera","distribuire in Z","z"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Separazione in profondità con scala compensata

## Ricerca · separazione profondità con scala compensata script depth scala compensata zoom camera distribuire in Z z

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-026`, categoria 3d. Tre piani 3D (sfondo, scheda, testo) si separano lungo Z con la scala compensata: lo sfondo va indietro e si ingrandisce, il testo avanza e si riduce, così ognuno mantiene la stessa dimensione a schermo. La profondità si vede appena la scena ruota di pochi gradi (parallasse), come muovendo la camera.

## 2. Obiettivo visivo
Un livello (testo, sfondo, soggetto) viene spinto indietro su Z e ingrandito per mantenere la stessa dimensione a schermo, oppure avanzato verso la camera: la distanza tra i piani crea il senso di profondità anche senza movimento di camera. Compensazione esatta in After Effects (Vijay Gupta, script Depth): un livello spinto indietro di z px si scala del fattore (zoom + z) / zoom, dove zoom è la distanza della camera (50 mm su comp 1920x1080 = 2666,7 px): così resta della stessa dimensione a schermo. Lo script Depth (gratuito) lo fa per tutti i livelli selezionati: focale, distanza del primo livello, spaziatura (es. 1000 px), crea una camera a due nodi con un null e ridimensiona ogni livello (es. scala ~200%); il livello più in alto nella timeline è il più vicino alla camera.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Tre piani sovrapposti alla stessa profondità (Z quasi 0, scala 1): vista piatta.
- Fine: Piani separati lungo Z con la scala compensata, scena ruotata dell'angolo scelto: la profondità si legge dalla parallasse.

## 5. Riferimenti e provenienza
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=3dCImrHBHD0&t=188s (3:08–4:13)
- Learn Movement and Transitions for 3D Scenes (bart-vfx) — https://www.youtube.com/watch?v=DzSmyKPqCa0&t=137s (2:17–2:38)
- How to actually make eye-catching 3D Scenes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=I5_TTAhPrxI&t=124s (2:04–4:01)
- I Spilled My 3D Editing Secrets (bart-vfx) — https://www.youtube.com/watch?v=Nf586dnwrl8&t=21s (0:21–1:27)
- Turn Anything Into Eye-Catching Asset (bart-vfx) — https://www.youtube.com/watch?v=OpCXGcGm9Ww&t=204s (3:24–3:24)
- Master That Editing Style in 10 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=aa2G0AK_NEI&t=389s (6:29–7:18)
- Understand 3D Camera in After Effects (Finally!) (Vijay Gupta) — https://www.youtube.com/watch?v=r8ogd5AvBko&t=2754s (45:54–50:13)

In After Effects (dalla fonte):
- Testo tipo type tool, colore dalla palette, attivare 3D
- Vista custom 1 dal lato per vedere la camera e le frecce del livello
- Spingere il testo indietro lungo Z e ingrandirlo (shift+clic su S)
- Ridurre la scala e spostarlo in alto per l'equilibrio
- Attivare 3D sul layer
- Logo ridotto in scala, precomp con all attributes, nome logo
- Ricentrare e posizionare il logo davanti al soggetto
- Vista laterale (second view) per controllare la profondità
- Nuova camera con preset 35 mm, tipo Two-Node, camera collegata a un null 'CamControl1'
- Assegnare colori ai livelli di controllo (ciano)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondo` (shape, dentro `scena`)
- `scheda` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)

## 7. Principio di animazione
Un livello (testo, sfondo, soggetto) viene spinto indietro su Z e ingrandito per mantenere la stessa dimensione a schermo, oppure avanzato verso la camera: la distanza tra i piani crea il senso di profondità anche senza movimento di camera. Compensazione esatta in After Effects (Vijay Gupta, script Depth): un livello spinto indietro di z px si scala del fattore (zoom + z) / zoom, dove zoom è la distanza della camera (50 mm su comp 1920x1080 = 2666,7 px): così resta della stessa dimensione a schermo. Lo script Depth (gratuito) lo fa per tutti i livelli selezionati: focale, distanza del primo livello, spaziatura (es. 1000 px), crea una camera a due nodi con un null e ridimensiona ogni livello (es. scala ~200%); il livello più in alto nella timeline è il più vicino alla camera.

## 8. Scomposizione temporale
Default: 48 fotogrammi a 30 fps (0-47).

## 9. Keyframe e trasformazioni
- `sfondo.translateZ`: t=`0` → `-1`; t=`0.6` → `profondita` (`easing`); t=`1` → `profondita`
- `sfondo.scale`: t=`0` → `1`; t=`0.6` → `scalaSfondo` (`easing`); t=`1` → `scalaSfondo`
- `scheda.translateZ`: t=`0` → `-0.5`; t=`0.6` → `profonditaScheda` (`easing`); t=`1` → `profonditaScheda`
- `scheda.scale`: t=`0` → `1`; t=`0.6` → `scalaScheda` (`easing`); t=`1` → `scalaScheda`
- `testo.translateZ`: t=`0` → `0`; t=`0.6` → `avanzamento` (`easing`); t=`1` → `avanzamento`
- `testo.scale`: t=`0` → `1`; t=`0.6` → `scalaTesto` (`easing`); t=`1` → `scalaTesto`
- `scena.rotateY`: t=`0` → `0`; t=`1` → `angolo` (`easingCamera`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out)
- `easingCamera`: power2.inOut (alternative: sine.inOut, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "DEPTH" | Testo |
| `durationInFrames` | integer | 48 | Durata (fotogrammi) |
| `prospettiva` | number | 1400 | Prospettiva (distanza della camera, px) |
| `profondita` | number | 700 | Quanto va indietro lo sfondo (px) |
| `scalaSfondo` | number | 1.9 | Scala dello sfondo (compensazione: 1 + profondita / prospettiva = 1,5 per tenerlo identico, 1,9 aggiunge margine per la rotazione) |
| `profonditaScheda` | number | 250 | Quanto va indietro la scheda (px) |
| `scalaScheda` | number | 1.18 | Scala della scheda (compensazione: 1 + profonditaScheda / prospettiva) |
| `avanzamento` | number | 250 | Quanto avanza il testo verso la camera (px) |
| `scalaTesto` | number | 0.82 | Scala del testo (compensazione: 1 - avanzamento / prospettiva) |
| `angolo` | number | 20 | Rotazione della scena attorno a Y (°, 0 = vista frontale, piani indistinguibili) |
| `easing` | easing | "expo.out" | Easing della separazione |
| `easingCamera` | easing | "power2.inOut" | Easing della rotazione |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione del testo (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `coloreSfondo1` | color | "#3a2a8c" | Colore dello sfondo (alto) |
| `coloreSfondo2` | color | "#12082e" | Colore dello sfondo (basso) |
| `coloreScheda` | color | "#ff8a3d" | Colore della scheda |
| `background` | color | "#000000" | Sfondo dietro la scena |

## 13. Limitazioni tecniche
- Prospettiva CSS sul quadro (perspective) al posto della camera 35 mm di After Effects: la scala compensata di un livello a profondità z è 1 - z / prospettiva (z positivo = verso la camera). I tre valori di scala sono parametri indipendenti, da aggiornare insieme a prospettiva e profondità.
- Valori del tutorial: camera 35 mm; sfondo a scala 350% (con la profondità del progetto, non riproducibile a parità di prospettiva). Qui 1,9 con prospettiva 1400 e profondità 700, valori stimati; testo e scheda avanzano e arretrano di 250 px (stimati).
- Con vista frontale e scala compensata i piani sono identici a schermo: serve una rotazione (angolo > 0) per far leggere la profondità. La rotazione dell'intera scena attorno al centro sostituisce il movimento di camera e la vista laterale del tutorial.
- Z iniziale di -1 e -0,5 per sfondo e scheda: evita che tre piani coincidenti (coplanari) si sovrappongano in modo instabile; l'ordine è ribadito dai zIndex.
- Non modellati: camera two-node con null di controllo, controllo proporzionale con Ctrl+Alt di After Effects 26, precomp del logo.
- Lo sfondo è un piano di 1800x3000 px (più grande del quadro) con una griglia per mostrare la parallasse; con rotazioni oltre 30 gradi o scalaSfondo vicina a 1 i bordi possono comunque scoprirsi.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `separazione-z-con-scala`, `separazione-z-con-scala--profondo`, `separazione-z-con-scala--testo-avanti`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/separazione-z-con-scala/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/separazione-z-con-scala/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/separazione-z-con-scala/previews/default/confronto.json)
- [confronto profondo](../library/techniques/separazione-z-con-scala/previews/profondo/confronto.json)
- [confronto testo-avanti](../library/techniques/separazione-z-con-scala/previews/testo-avanti/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9962 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/separazione-z-con-scala/previews/default/foglio.jpg) · [profondo](../library/techniques/separazione-z-con-scala/previews/profondo/foglio.jpg) · [testo-avanti](../library/techniques/separazione-z-con-scala/previews/testo-avanti/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
