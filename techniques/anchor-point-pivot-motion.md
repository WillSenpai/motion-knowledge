---
id: motion-091
slug: anchor-point-pivot-motion
name: Movimenti attorno al punto di ancoraggio
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «anchor-point-pivot-motion»)"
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
keywords: ["movimenti","attorno","punto","ancoraggio","anchor","point","pivot","motion"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Movimenti attorno al punto di ancoraggio

## Ricerca · movimenti attorno punto ancoraggio anchor point pivot motion

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-091`, categoria effetto. Spostare l'anchor point cambia il perno di rotazione e di scala. Qui la carta centrale cresce da zero dal suo perno (di default il bordo inferiore al centro) mentre ruota da -50° a 0° con un rimbalzo approssimato; tre copertine orbitano attorno al centro comune del null di gruppo, che ruota di 90° (opacità da 0%), restando dritte per controrotazione. Il perno è un parametro.

## 2. Obiettivo visivo
Spostare l'anchor point (al bordo, in basso al centro, al centro di un gruppo) fa ruotare o crescere il layer attorno a quel perno: oscillazione con rotazione negativa e bounce, crescita da zero dal bordo inferiore con rotazione da -50 a 0, orbita di copertine attorno a un centro comune con rotazione del null fino a 90 gradi. Ricentrare gli anchor delle lettere prima di raggrupparle.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Carta di scala 0 ruotata di -50° (invisibile); copertine in un punto al centro, opache 0.
- Fine: Carta a piena scala dritta; tre copertine a 120° una dall'altra sull'orbita, ruotate di 90°.

## 5. Riferimenti e provenienza
- How to actually Morph Shapes for UI Animations (bart-vfx) — https://www.youtube.com/watch?v=V3kmfAcidbg&t=518s (8:38–9:02)
- Master That Editing Style in 10 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=aa2G0AK_NEI&t=110s (1:50–2:12)
- How to Actually Create Viral Instagram Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=blCH-34Y6yo&t=1634s (27:14–28:21)
- Every Editor Should Know This | After Effects (bart-vfx) — https://www.youtube.com/watch?v=vYrYocFsONw&t=191s (3:11–4:00)

In After Effects (dalla fonte):
- Tasto Y per l'anchor point, trascinalo con Ctrl per lo snap
- Keyframe di Rotation, all'indietro, valore negativo
- Alt+click sullo stopwatch di Rotation e incolla l'espressione di rimbalzo
- Ricentra l'anchor point di ogni lettera con una scorciatoia personalizzata (il relatore la indica come Ctrl+Alt+Home, con dubbio)
- Tasto A per mostrare l'anchor point e posizionarlo al centro dell'orbita
- Tasto R per i keyframe di Rotation su tutti i livelli
- Ctrl+Alt sulla selezione per modificare proporzionalmente i valori e creare il cerchio
- Null di gruppo: rotazione di circa 90 gradi
- Alt+Shift+T per i keyframe di Opacity, partendo da 0%
- S e Shift+R per keyframe di scala e rotazione, spostare avanti di 3 frame

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `orbita` (group, dentro `frame`)
- `copertina1` (shape, dentro `orbita`)
- `copertina2` (shape, dentro `orbita`)
- `copertina3` (shape, dentro `orbita`)
- `carta` (shape, dentro `frame`)
- `testo` (text, dentro `carta`)

## 7. Principio di animazione
Spostare l'anchor point (al bordo, in basso al centro, al centro di un gruppo) fa ruotare o crescere il layer attorno a quel perno: oscillazione con rotazione negativa e bounce, crescita da zero dal bordo inferiore con rotazione da -50 a 0, orbita di copertine attorno a un centro comune con rotazione del null fino a 90 gradi. Ricentrare gli anchor delle lettere prima di raggrupparle.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `carta.scale`: t=`0` → `0`; t=`sfasamento` → `0`; t=`1` → `1` (`easing`)
- `carta.rotate`: t=`0` → `rotazioneIniziale`; t=`1` → `0` (`easing`)
- `carta.opacity`: t=`0` → `0`; t=`0.1` → `1` (`power2.out`)
- `orbita.rotate`: t=`0` → `0`; t=`1` → `rotazioneNull` (`easingOrbita`)
- `orbita.opacity`: t=`0` → `opacitaIniziale`; t=`0.3` → `1` (`power2.out`)
- `copertina1.translate`: t=`0` → [`0`, `0`]; t=`0.3` → [`raggioOrbita`, `raggioOrbita`] (`power2.out`); t=`1` → [`raggioOrbita`, `raggioOrbita`]
- `copertina1.rotate`: t=`0` → `0`; t=`1` → `rotazioneNull` (`easingOrbita`)
- `copertina2.translate`: t=`0` → [`0`, `0`]; t=`0.3` → [`raggioOrbita`, `raggioOrbita`] (`power2.out`); t=`1` → [`raggioOrbita`, `raggioOrbita`]
- `copertina2.rotate`: t=`0` → `0`; t=`1` → `rotazioneNull` (`easingOrbita`)
- `copertina3.translate`: t=`0` → [`0`, `0`]; t=`0.3` → [`raggioOrbita`, `raggioOrbita`] (`power2.out`); t=`1` → [`raggioOrbita`, `raggioOrbita`]
- `copertina3.rotate`: t=`0` → `0`; t=`1` → `rotazioneNull` (`easingOrbita`)

## 10. Curve di easing
- `easing`: back.out(1.5) (alternative: back.out(1.7), spring(0.5), expo.out, power2.inOut)
- `easingOrbita`: power2.inOut (alternative: expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "PIVOT" | Testo della carta |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `perno` | enum | "basso-centro" | Punto di ancoraggio della carta |
| `rotazioneIniziale` | number | -50 | Rotazione iniziale (gradi; -50) |
| `sfasamento` | number | 0.1 | Ritardo della scala rispetto alla rotazione (t; ≈ 3 fotogrammi) |
| `easing` | easing | "back.out(1.5)" | Easing della crescita (rimbalzo approssimato) |
| `rotazioneNull` | number | 90 | Rotazione del null di gruppo (gradi; 90) |
| `raggioOrbita` | number | 430 | Raggio dell'orbita (px) |
| `opacitaIniziale` | number | 0 | Opacità iniziale delle copertine (0-1; 0%) |
| `easingOrbita` | easing | "power2.inOut" | Easing dell'orbita |
| `coloreCarta` | color | "#e5683d" | Colore della carta |
| `coloreCopertina` | color | "#3d8fe5" | Colore delle copertine |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 90 | Dimensione (px) |
| `color` | color | "#ffffff" | Colore del testo |
| `background` | color | "#0d1117" | Sfondo |

## 13. Limitazioni tecniche
- Valori dal tutorial: rotazione iniziale -50, scala da zero, anchor in basso al centro, null di gruppo 90°, opacità da 0%, spostamento di 3 fotogrammi (0,1 in t su 36 fotogrammi: 0,1 × 35 ≈ 3,5, arrotondato a 4).
- Il rimbalzo del tutorial viene da un'espressione incollata: è approssimato con back.out(1.5) (anche spring 0,4-0,6 o back.out 1,4-1,7). Approssimazione dichiarata.
- Il perno è transformOrigin sull'elemento: le tracce scale e rotate agiscono attorno a quel punto, come l'anchor point di After Effects. Ricentrare gli anchor delle lettere prima di raggrupparle non ha equivalente: il text-split ruota già attorno al centro di ogni carattere.
- Le copertine sono posizionate al centro del quadro e portate sull'orbita con una traccia translate in px (raggio × coseno/seno a 120°); il raggio non cambia durante la rotazione del null.
- La controrotazione (-90°) tiene le copertine dritte; in After Effects è la scelta di collegare i livelli al null senza ruotarli. Senza controrotazione ruotano di 90° con il gruppo.
- Il Ctrl+Alt per l'orbita proporzionale e le scorciatoie citate non sono modellati.
- Easy Ease e grafico speed con keyframe a sinistra: reso con l'easing scelto.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `anchor-point-pivot-motion`, `anchor-point-pivot-motion--perno-bordo-alto`, `anchor-point-pivot-motion--perno-centro`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/anchor-point-pivot-motion/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/anchor-point-pivot-motion/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/anchor-point-pivot-motion/previews/default/confronto.json)
- [confronto perno-bordo-alto](../library/techniques/anchor-point-pivot-motion/previews/perno-bordo-alto/confronto.json)
- [confronto perno-centro](../library/techniques/anchor-point-pivot-motion/previews/perno-centro/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9995 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/anchor-point-pivot-motion/previews/default/foglio.jpg) · [perno-bordo-alto](../library/techniques/anchor-point-pivot-motion/previews/perno-bordo-alto/foglio.jpg) · [perno-centro](../library/techniques/anchor-point-pivot-motion/previews/perno-centro/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
