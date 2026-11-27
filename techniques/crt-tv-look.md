---
id: motion-112
slug: crt-tv-look
name: Look CRT e schermo TV
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «crt-tv-look»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
  - chromatic-aberration
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["look","crt","schermo","tv"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Look CRT e schermo TV

## Ricerca · look crt schermo tv

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-112`, categoria effetto. Look di vecchia TV a tubo catodico: aberrazione cromatica sul contenuto, griglia sottile in Soft Light, vignetta scura ai bordi, ombre virate al blu e uno zoom che elimina i bordi neri. Equivale allo stack di adjustment layer di Bart (VR Chromatic Aberrations, Grid, CC Vignette, Lumetri) senza la deformazione convessa di CC Lens.

## 2. Obiettivo visivo
Griglia sottile in Soft Light, vignetta, CC Lens convesso, aberrazione cromatica e ombre blu ricreano lo schermo bombato di una vecchia TV; uno zoom elimina i bordi neri.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena pulita: nessuna aberrazione, griglia, vignetta o tinta; scala 1.
- Fine: Look CRT completo: canali separati, griglia a righe e colonne, bordi scuri, ombre blu, scena ingrandita.

## 5. Riferimenti e provenienza
- My Secret Editing Sauce | After Effects (bart-vfx) — https://www.youtube.com/watch?v=63GQXtRq3f4&t=369s (6:09–7:12)
- This Editing Niche is Underrated | After Effects (bart-vfx) — https://www.youtube.com/watch?v=Oc9OO2oStQQ&t=857s (14:17–16:27)
- Every Editor Should Know This | After Effects (bart-vfx) — https://www.youtube.com/watch?v=vYrYocFsONw&t=1727s (28:47–31:14)

In After Effects (dalla fonte):
- Adjustment layer con VR Chromatic Aberrations: aberration red 2, blue 0
- CC Lens: size 165, poi convergence -80 per renderla convessa
- Transform con scala aumentata per nascondere i bordi neri
- Adjustment layer 'grid' con effetto Grid: Corner Point su Width Slider, width 6, border 3, colore nero, Feather width 2 e height 2, modalità Soft Light, opacità 50%
- Adjustment layer 'chroma plus zoom' con VR Chromatic Aberrations: Horizontal Field of View 210, Aberration Red 1, Aberration Green -2, Aberration Blue 0, distanza impostata a 0
- Transform sullo stesso layer: scala aumentata per eliminare i bordi deformati
- CC Vignette: Amount 170, Angle of View 55, Pin Highlights 20
- Solido nero Vignette on Blinds: Transition Completion 47%, Direction 90, Width 4, Feather 0.1, modalità Soft Light, opacità 50%
- CC Lens: Size 163, Convergence -54; Transform scala 115 per coprire i bordi neri
- Lumetri Color: saturazione ridotta, S-curve, ombre e mezzitoni verso il blu

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `cornice` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `tinta` (shape, dentro `frame`)
- `griglia` (shape, dentro `frame`)
- `vignetta` (shape, dentro `frame`)

## 7. Principio di animazione
Griglia sottile in Soft Light, vignetta, CC Lens convesso, aberrazione cromatica e ombre blu ricreano lo schermo bombato di una vecchia TV; uno zoom elimina i bordi neri.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `fx.shift`: t=`0` → `0`; t=`1` → `aberrazione` (`easing`)
- `scena.scale`: t=`0` → `1`; t=`1` → `zoom` (`easing`)
- `griglia.opacity`: t=`0` → `0`; t=`1` → `opacitaGriglia` (`easing`)
- `vignetta.opacity`: t=`0` → `0`; t=`1` → `vignetta` (`easing`)
- `tinta.opacity`: t=`0` → `0`; t=`1` → `intensitaTinta` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "CRT" | Testo della scena |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `aberrazione` | number | 6 | Separazione dei canali rosso/blu (px) |
| `zoom` | number | 1.15 | Zoom che nasconde i bordi (1,15 = scala 115) |
| `passoGriglia` | number | 6 | Passo della griglia (px; Width 6) |
| `spessoreGriglia` | number | 3 | Spessore delle righe (px; Border 3) |
| `opacitaGriglia` | number | 0.5 | Opacità della griglia (0,5 = 50%) |
| `vignetta` | number | 0.85 | Intensità della vignetta (0-1) |
| `inizioVignetta` | number | 45 | Dove inizia la vignetta (% dal centro) |
| `coloreTinta` | color | "#5a7fd0" | Colore delle ombre (blu) |
| `intensitaTinta` | number | 0.4 | Intensità della tinta blu (0-1) |
| `easing` | easing | "power2.inOut" | Easing |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 300 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#000000" | Sfondo del quadro (bordi dello schermo) |

## 13. Limitazioni tecniche
- Non modellata la deformazione convessa di CC Lens (size 163-165, convergence -54/-80): richiederebbe un displacement a barile che gli adapter non hanno. Resta lo zoom (scala 115) che nel tutorial serviva a coprire i bordi neri.
- Aberrazione cromatica = filtro SVG «chromatic» (rosso +shift, blu -shift, verde fermo). I valori di Bart (VR Chromatic: red 2/1, green -2, blue 0, FOV 210) sono unità del plugin: 6 px a 1080 è una stima.
- Griglia: Grid Width 6, Border 3, Feather 2, Soft Light 50% (valori di Bart). Qui righe orizzontali e verticali nere di passo 6 px e spessore 3 px, senza feather: stima su 1080x1920.
- Vignetta (CC Vignette amount 170, angle 55) e Vignette on Blinds (47%, Soft Light 50%) sono rese da un solo gradiente radiale nero; le righe verticali sfumate della seconda non sono modellate a parte.
- Lumetri (saturazione ridotta, S-curve, ombre e mezzitoni blu) è approssimato con una tinta blu in Multiply; non c'è desaturazione né curva.
- Il contenuto ha elementi ai bordi (cornice chiara) perché vignetta, zoom e aberrazione agiscono sui margini. sfondoScena e cornice hanno zIndex -1: un elemento position:absolute viene disegnato sopra i fratelli non posizionati (il testo).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `crt-tv-look`, `crt-tv-look--forte`, `crt-tv-look--leggero`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/crt-tv-look/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/crt-tv-look/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[chromatic-aberration]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/crt-tv-look/previews/default/confronto.json)
- [confronto forte](../library/techniques/crt-tv-look/previews/forte/confronto.json)
- [confronto leggero](../library/techniques/crt-tv-look/previews/leggero/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9937 · 9 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/crt-tv-look/previews/default/foglio.jpg) · [forte](../library/techniques/crt-tv-look/previews/forte/foglio.jpg) · [leggero](../library/techniques/crt-tv-look/previews/leggero/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
