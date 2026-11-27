---
id: motion-146
slug: line-draw-text-reveal
name: Testo rivelato dalla linea che si disegna
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «line-draw-text-reveal»)"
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
keywords: ["testo","rivelato","dalla","linea","che","disegna","line","draw","text","reveal"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Testo rivelato dalla linea che si disegna

## Ricerca · testo rivelato dalla linea che disegna line draw text reveal

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-146`, categoria testo. Una linea orizzontale si disegna con Trim Paths (End da 0 a 100%, curva di velocità a campana con picco al centro) e, mentre avanza, scopre il testo da sinistra: in After Effects una copia della linea è il track matte del testo. Qui il matte è una finestra rettangolare che si apre alla stessa velocità della linea. A fine disegno la linea resta o esce.

## 2. Obiettivo visivo
Una linea con Trim Paths (End da 0 a 100, curva a campana) si disegna e una sua copia, usata come track matte, rivela il testo mentre avanza.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Niente linea e niente testo.
- Fine: Testo del tutto visibile; la linea resta disegnata (o è uscita, con lineaFinale = esce).

## 5. Riferimenti e provenienza
- Draw Attention with that Text Animation (bart-vfx) — https://www.youtube.com/watch?v=ZnvVvjPYshs&t=59s (0:59–1:47)
- I recreated Vox Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=hkuX84lHDa8&t=331s (5:31–6:38)

In After Effects (dalla fonte):
- Add > Trim Paths sulla linea; keyframe di End spostato in avanti e impostato a 0%; seleziona entrambi e applica Easy Ease
- Graph Editor: curva 'mid' (picco al centro)
- Duplica il layer 'line' (F4), in Modes imposta il track matte del testo su 'line 2'
- Scrivere il testo, ricentrare e precomporre
- Con lo strumento penna creare una linea a due punti (Shift per la retta) e aumentare lo spessore del tratto
- Aggiungere Trim Paths alla forma e impostare un keyframe su End, spostarlo in avanti e portare End a 0% all'inizio
- Nei Modes del testo impostare il Track Matte sul livello di linea 'emphasis'

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)
- `linea` (svg, dentro `frame`)
- `tratto` (path, dentro `linea`)

## 7. Principio di animazione
Una linea con Trim Paths (End da 0 a 100, curva a campana) si disegna e una sua copia, usata come track matte, rivela il testo mentre avanza.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `tratto.trim`: t=`0` → [`0`, `0`]; t=`quotaDisegno` → [`0`, `1`] (`easing`); t=`1` → `lineaFinale` (per opzione) (`power3.in`)
- `testo.clip`: t=`0` → [`0`, `100`, `0`, `0`]; t=`quotaDisegno` → [`0`, `0`, `0`, `0`] (`easing`); t=`1` → [`0`, `0`, `0`, `0`]

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "REVEAL" | Testo |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `quotaDisegno` | number | 0.6 | Quota della durata in cui la linea si disegna (0-1) |
| `easing` | easing | "power2.inOut" | Easing del disegno (curva a campana) |
| `lineaFinale` | enum | "resta" | Linea a fine disegno |
| `lineaY` | number | 150 | Posizione della linea sotto il centro (px) |
| `spessore` | number | 10 | Spessore della linea (px) |
| `coloreLinea` | color | "#ffb27a" | Colore della linea |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- La finestra del matte è rettangolare quanto il testo: in After Effects è lo spessore della linea a decidere quale fascia del testo si vede. Qui il testo si scopre a tutta altezza, da sinistra a destra, con la stessa curva della linea.
- La linea è un tracciato fisso di 740 px (da x = 170 a x = 910 su 1080) e il testo deve avere una larghezza simile, altrimenti la linea e il bordo di rivelazione non coincidono: con testo o font diversi va regolato il tracciato.
- Trim Paths End da 0 a 100 con curva a campana è reso con power2.inOut; il valore iniziale 0% è quello del tutorial. La posizione della linea sotto il testo, lo spessore (10 px) e il colore sono stimati.
- Il testo è precomposto in After Effects: qui basta un elemento testo con clip (inset).
- La quota di durata del disegno (60%) e l'uscita opzionale della linea sono stimate.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `line-draw-text-reveal`, `line-draw-text-reveal--campana-secca`, `line-draw-text-reveal--esce`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/line-draw-text-reveal/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/line-draw-text-reveal/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto campana-secca](../library/techniques/line-draw-text-reveal/previews/campana-secca/confronto.json)
- [confronto default](../library/techniques/line-draw-text-reveal/previews/default/confronto.json)
- [confronto esce](../library/techniques/line-draw-text-reveal/previews/esce/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9987 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [campana-secca](../library/techniques/line-draw-text-reveal/previews/campana-secca/foglio.jpg) · [default](../library/techniques/line-draw-text-reveal/previews/default/foglio.jpg) · [esce](../library/techniques/line-draw-text-reveal/previews/esce/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
