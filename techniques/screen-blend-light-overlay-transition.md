---
id: motion-223
slug: screen-blend-light-overlay-transition
name: Transizione luminosa con blend Screen
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «screen-blend-light-overlay-transition»)"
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
keywords: ["transizione","luminosa","con","blend","screen","light","overlay","transition"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Transizione luminosa con blend Screen

## Ricerca · transizione luminosa con blend screen light overlay transition

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-223`, categoria transizione. Un film burn o light leak sovrapposto in fusione Screen: le zone chiare si sommano e danno un bagliore che copre il taglio. Il picco della luce coincide con lo stacco tra due scene; il leak è ruotato (Z 90°) e scorre. Senza file la luce è procedurale; con un file reale in «immagine» si usa il vero film burn.

## 2. Obiettivo visivo
Un film burn o light leak sovrapposto al video in modalità Screen: le zone chiare si sommano e danno un bagliore che copre il taglio. Allineare la parte più chiara al punto di stacco, accorciare l'inizio per renderla più veloce, ruotare se serve.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena A visibile, luce spenta.
- Fine: Scena B visibile, luce uscita; al picco la luce copre il quadro e subito dopo avviene lo stacco A → B.

## 5. Riferimenti e provenienza
- Making Animation in 10 minutes (Editing Challenge) (bart-vfx) — https://www.youtube.com/watch?v=BMkp7LLVqvY&t=302s (5:02–5:46)
- Use This Effect to Break Anything! (bart-vfx) — https://www.youtube.com/watch?v=FGSinmiAC4c&t=459s (7:39–8:01)
- I Will Recreate the First Reel That Pops Up on my Instagram Feed (bart-vfx) — https://www.youtube.com/watch?v=PIVW7eS1kZ8&t=641s (10:41–11:26)

In After Effects (dalla fonte):
- Film burn in Full HD, convertito in 3D e posto sotto i livelli
- Rotazione Z di 90 gradi, poi cambio di modalità in Screen
- Raggio aumentato (valore non dato)
- Video portato a 50 (il parametro non è chiarito nel parlato)
- Transizione del pack allineata con la parte più chiara sopra il video
- Modalità di fusione Screen
- Trascinare una light leak lunga dal pacchetto effetti
- Modalità di fusione: Screen
- Tagliare l'inizio per renderla più rapida

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sceneA` (group, dentro `scena`)
- `sceneB` (group, dentro `scena`)
- `sfondoA` (shape, dentro `sceneA`)
- `testoA` (text, dentro `sceneA`)
- `sfondoB` (shape, dentro `sceneB`)
- `testoB` (text, dentro `sceneB`)
- `leak` (image, dentro `scena`)

## 7. Principio di animazione
Un film burn o light leak sovrapposto al video in modalità Screen: le zone chiare si sommano e danno un bagliore che copre il taglio. Allineare la parte più chiara al punto di stacco, accorciare l'inizio per renderla più veloce, ruotare se serve.

## 8. Scomposizione temporale
Default: 21 fotogrammi a 30 fps (0-20).

## 9. Keyframe e trasformazioni
- `leak.opacity`: t=`0` → `0`; t=`picco` → `intensita` (`easingIn`); t=`1` → `0` (`easingOut`)
- `leak.rotate`: t=`0` → `rotazioneZ`; t=`1` → `rotazioneZ`
- `leak.translate`: t=`0` → [`scorrimento`, `0`]; t=`1` → [`scorrimento`, `0`] (`easingMoto`)
- `sceneB.opacity`: t=`0` → `0`; t=`picco` → `0`; t=`1` → `1` (`expo.out`)
- `sceneA.opacity`: t=`0` → `1`; t=`picco` → `1`; t=`1` → `0` (`expo.out`)

## 10. Curve di easing
- `easingIn`: expo.out (alternative: power4.out, power2.out)
- `easingOut`: power3.in (alternative: power2.in, sine.in)
- `easingMoto`: power2.inOut (alternative: sine.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 240 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |
| `durationInFrames` | integer | 21 | Durata (fotogrammi) |
| `testoA` | string | "SCENA A" | Testo della prima scena |
| `testoB` | string | "SCENA B" | Testo della seconda scena |
| `coloreA` | color | "#1a2a4a" | Colore della scena A |
| `coloreB` | color | "#3a1a4a" | Colore della scena B |
| `immagine` | string | "" | Film burn / light leak: file o URL (vuoto = luce procedurale) |
| `modalita` | enum | "screen" | Fusione |
| `rotazioneZ` | number | 90 | Rotazione Z del leak (gradi; Bart: 90) |
| `intensita` | number | 1 | Opacità al picco (0-1) |
| `picco` | number | 0.5 | Momento del picco e dello stacco (0-1 della durata) |
| `scorrimento` | number | 300 | Scorrimento laterale della luce (px) |
| `easingIn` | easing | "expo.out" | Easing dell'arrivo |
| `easingOut` | easing | "power3.in" | Easing dell'uscita |
| `easingMoto` | easing | "power2.inOut" | Easing dello scorrimento |

## 13. Limitazioni tecniche
- Il film burn / light leak del pacchetto è un video proprietario: non incluso. Senza file la luce è fatta di gradienti radiali caldi in Screen (arancio con nucleo giallo); con un file reale in «immagine» si ottiene il vero film burn. Il leak è un quadrato 2400 px per poter ruotare di 90° senza mostrare i bordi.
- Stimati: durata 21 fotogrammi (Bart: transizione breve, inizio tagliato «per renderla più rapida»), picco e stacco al 50%, scorrimento 300 px, easing in expo.out / out power3.in. Il «50» detto per il video non è chiarito nel parlato: non modellato.
- Lo stacco tra le scene è una dissolvenza rapida (expo.out) che parte dal picco: la luce in Screen, ancora quasi al massimo, ne copre il passaggio. In una produzione il leak va sopra due clip e la parte più chiara sul punto di stacco.
- Differenza da light-leak-screen-overlay (motion-069): qui ci sono due scene e lo stacco, e la rotazione Z di 90° è un parametro; lì il leak copre una scena sola.
- Il livello 3D e il «raggio aumentato» (valore non dato) non sono modellati oltre la rotazione.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `screen-blend-light-overlay-transition`, `screen-blend-light-overlay-transition--burn-lungo-add`, `screen-blend-light-overlay-transition--rapido`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/screen-blend-light-overlay-transition/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/screen-blend-light-overlay-transition/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto burn-lungo-add](../library/techniques/screen-blend-light-overlay-transition/previews/burn-lungo-add/confronto.json)
- [confronto default](../library/techniques/screen-blend-light-overlay-transition/previews/default/confronto.json)
- [confronto rapido](../library/techniques/screen-blend-light-overlay-transition/previews/rapido/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9876 · 16 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [burn-lungo-add](../library/techniques/screen-blend-light-overlay-transition/previews/burn-lungo-add/foglio.jpg) · [default](../library/techniques/screen-blend-light-overlay-transition/previews/default/foglio.jpg) · [rapido](../library/techniques/screen-blend-light-overlay-transition/previews/rapido/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
