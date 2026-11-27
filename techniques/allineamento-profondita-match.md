---
id: motion-133
slug: allineamento-profondita-match
name: Allineamento 3D copiando posizione e scala
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «allineamento-profondita-match»)"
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
keywords: ["allineamento","copiando","posizione","scala","profondita","match"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Allineamento 3D copiando posizione e scala

## Ricerca · allineamento copiando posizione scala profondita match

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-133`, categoria 3d. Match cut tra due elementi che si scambiano (un anello e un disco con testo): il primo arriva dalla profondità, al taglio (fotogramma 16 di 30) il secondo prende il suo posto con la stessa posizione sullo schermo e la stessa dimensione apparente, ottenuta mettendolo più lontano in Z con scala maggiorata, e prosegue il movimento: il passaggio sembra continuo.

## 2. Obiettivo visivo
Due elementi che si scambiano (canestro/logo, corde/anello) vengono allineati copiando Position, stessa Z e stessa scala, con piccole correzioni su Y: il passaggio sembra continuo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo l'anello, lontano in profondità e piccolo.
- Fine: Solo il disco con il testo, avanzato in Z, nella stessa posizione sullo schermo in cui l'anello è scomparso.

## 5. Riferimenti e provenienza
- This Transition Makes Your Edits 10x Better | After Effects (bart-vfx) — https://www.youtube.com/watch?v=5BUKcZuUNP4&t=470s (7:50–8:54)
- How to Animate Storytelling Visuals (IShowSpeed at WrestleMania) (bart-vfx) — https://www.youtube.com/watch?v=TAVb4EzhP1M&t=243s (4:03–4:45)

In After Effects (dalla fonte):
- Basket in 3D sotto il secondo soggetto, poi spostato lontano dalla camera nella vista laterale
- Scala regolata per allinearlo al logo
- Z position più lontana con scala aumentata per più profondità 3D
- Conteggio dei frame sui layer (10, 15, 16) e trim di due layer di un frame per il taglio verso la terza scena
- Attivare 3D sulle corde, copiare Position dal ring e incollarla sulle corde
- Regolare Scale e Y position fino all'allineamento

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `a` (shape, dentro `frame`)
- `b` (shape, dentro `frame`)
- `bTesto` (text, dentro `b`)

## 7. Principio di animazione
Due elementi che si scambiano (canestro/logo, corde/anello) vengono allineati copiando Position, stessa Z e stessa scala, con piccole correzioni su Y: il passaggio sembra continuo.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `a.translate`: t=`0` → [`0`, `yA`]; t=`1` → [`0`, `yA`]
- `a.translateZ`: t=`0` → `zIniziale`; t=`quotaTaglio` → `0` (`easingA`)
- `a.opacity`: t=`0` → `1`; t=`quotaTaglio` → `1`; t=`quotaB` → `0`
- `b.translate`: t=`0` → [`0`, `yB`]; t=`1` → [`0`, `yB`]
- `b.scale`: t=`0` → `scalaB`; t=`1` → `scalaB`
- `b.translateZ`: t=`0` → `zB`; t=`quotaB` → `zB`; t=`1` → `zBFinale` (`easingB`)
- `b.opacity`: t=`0` → `0`; t=`quotaTaglio` → `0`; t=`quotaB` → `1`

## 10. Curve di easing
- `easingA`: power3.in (alternative: power2.in, power4.in)
- `easingB`: power3.out (alternative: power4.out, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LOGO" | Testo sul disco |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `quotaTaglio` | number | 0.55 | Ultimo fotogramma dell'anello (frazione della durata: 0,55 su 30 = fotogramma 16) |
| `quotaB` | number | 0.586 | Primo fotogramma del disco (= quotaTaglio + 1 fotogramma: 0,586 su 30 = fotogramma 17) |
| `prospettiva` | number | 1000 | Prospettiva (px) |
| `zIniziale` | number | -900 | Profondità di partenza dell'anello (px; negativo = lontano) |
| `zB` | number | -300 | Profondità del disco al taglio (px) |
| `scalaB` | number | 1.3 | Scala del disco: (prospettiva - zB) / prospettiva compensa la profondità |
| `zBFinale` | number | -50 | Profondità finale del disco (px): avanza da zB |
| `yA` | number | -120 | Posizione verticale dell'anello (px) |
| `yB` | number | -156 | Posizione verticale del disco (px): yA x scalaB, la correzione di Y |
| `easingA` | easing | "power3.in" | Easing dell'anello (arriva accelerando) |
| `easingB` | easing | "power3.out" | Easing del disco (parte dalla velocità finale) |
| `coloreA` | color | "#ff8a3d" | Colore dell'anello |
| `coloreB` | color | "#f4efe6" | Colore del disco |
| `colorTesto` | color | "#0b0909" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione del testo (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Non è un'animazione ma una ricetta di allineamento: la copia di Position e Scale di After Effects è resa con gli stessi parametri sui due elementi, calcolati insieme: dimensione apparente = scala x prospettiva / (prospettiva - z); con prospettiva 1000, z -300 e scala 1,3 il disco è alto quanto l'anello a z 0.
- Anche la posizione sullo schermo cambia con Z (la proiezione scala la traslazione): yB = yA x scalaB (-156 = -120 x 1,3). È la «piccola correzione su Y» del tutorial.
- Il taglio di Bart a 16 fotogrammi (valore citato) è resa da quotaTaglio 0,55 su 30 fotogrammi (fotogramma 16) e quotaB 0,586 (fotogramma 17): i due valori sono frazioni della durata, con un'altra durata il fotogramma cambia.
- I due oggetti del tutorial (canestro/logo, corde/anello) sono sostituiti da un anello e un disco con testo; colori, dimensioni (360 px), profondità di partenza (-900), profondità finale (-50), easing e testo sono stimati.
- Gli easing sono scelti perché la velocità di arrivo dell'anello (power3.in, massima al taglio) coincida con quella di partenza del disco (power3.out, massima all'inizio).
- La prospettiva è CSS sul frame (come card-flip-3d): equivale a una camera di After Effects con focale fissa.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `allineamento-profondita-match`, `allineamento-profondita-match--prospettiva-corta`, `allineamento-profondita-match--testo-lungo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/allineamento-profondita-match/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/allineamento-profondita-match/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/allineamento-profondita-match/previews/default/confronto.json)
- [confronto prospettiva-corta](../library/techniques/allineamento-profondita-match/previews/prospettiva-corta/confronto.json)
- [confronto testo-lungo](../library/techniques/allineamento-profondita-match/previews/testo-lungo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9998 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/allineamento-profondita-match/previews/default/foglio.jpg) · [prospettiva-corta](../library/techniques/allineamento-profondita-match/previews/prospettiva-corta/foglio.jpg) · [testo-lungo](../library/techniques/allineamento-profondita-match/previews/testo-lungo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
