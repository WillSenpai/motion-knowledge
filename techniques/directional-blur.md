---
id: motion-106
slug: directional-blur
name: Sfocatura direzionale per movimento
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «directional-blur»)"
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
keywords: ["sfocatura","direzionale","per","movimento","directional","blur"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Sfocatura direzionale per movimento

## Ricerca · sfocatura direzionale per movimento directional blur

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-106`, categoria effetto. Un livello di regolazione con sfocatura direzionale (orizzontale o verticale) e scala 117% lampeggia per circa due fotogrammi sulla scena: crea uno shake o una transizione di sfocatura tra due scene. Filtro SVG feGaussianBlur con deviazione diversa su X e Y.

## 2. Obiettivo visivo
Adjustment layer con Gaussian Blur direzionale (orizzontale e poi verticale, anche scala 117% e direzione keyframata) crea shake o transizioni di sfocatura di due frame tra due scene.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena nitida, scala 1.
- Fine: Scena nitida, scala 1: la sfocatura vive solo nei primi fotogrammi.

## 5. Riferimenti e provenienza
- How to Create Expensive Looking Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=hHrHLDZt5aE&t=290s (4:50–5:32)
- Full 3D Animation Tutorial (Watch me edit) (bart-vfx) — https://www.youtube.com/watch?v=qsFpXYhL15A&t=558s (9:18–9:40)
- Steal my Viral 3D Editing Tricks (bart-vfx) — https://www.youtube.com/watch?v=yh-qxpzAE7s&t=665s (11:05–11:47)

In After Effects (dalla fonte):
- Duplicare il layer grid, rinominarlo 'blur', spostarlo di 2 frame a destra
- Eliminare il noise, aggiungere Transform con scala 117
- Directional Blur: blur tra 150 e 160
- Keyframe di Direction a 90 gradi al primo frame, poi un secondo keyframe nel frame successivo
- Nuovo adjustment layer chiamato Blur, tagliato a due frame
- Aggiungere Gaussian Blur, aumentare la sfocatura e impostare su Horizontal
- Adjustment layer con Gaussian Blur, valore aumentato, direzione Horizontal
- Duplicare il layer, impostare Vertical e posizionarlo sopra
- Aumentare i valori per un effetto piu intenso; verificare con motion blur attivo

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `scena` (group, dentro `frame`)
- `scFondo` (shape, dentro `scena`)
- `scAlto` (text, dentro `scena`)
- `scTesto` (text, dentro `scena`)
- `scBasso` (text, dentro `scena`)

## 7. Principio di animazione
Adjustment layer con Gaussian Blur direzionale (orizzontale e poi verticale, anche scala 117% e direzione keyframata) crea shake o transizioni di sfocatura di due frame tra due scene.

## 8. Scomposizione temporale
Default: 10 fotogrammi a 30 fps (0-9).

## 9. Keyframe e trasformazioni
- `fx.stdDeviation`: t=`0` → [`0`, `0`]; t=`0.111111` → `direzione` (per opzione) (`power2.out`); t=`0.333333` → `direzione` (per opzione); t=`1` → [`0`, `0`] (`easing`)
- `scena.scale`: t=`0` → `1`; t=`0.111111` → `scalaPicco` (`power2.out`); t=`0.333333` → `scalaPicco`; t=`1` → `1` (`easing`)

## 10. Curve di easing
- `easing`: power3.in (alternative: power2.in, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "BLUR" | Testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |
| `durationInFrames` | integer | 10 | Durata (fotogrammi) |
| `direzione` | enum | "orizzontale" | Direzione della sfocatura |
| `lunghezza` | number | 150 | Lunghezza della sfocatura (Directional Blur: 150-160) |
| `scalaPicco` | number | 1.17 | Scala al picco (117% = 1,17) |
| `easing` | easing | "power3.in" | Easing della ricaduta |
| `coloreScena` | color | "#2d4a8a" | Scena: colore |

## 13. Limitazioni tecniche
- La sfocatura è un filtro SVG (feGaussianBlur con deviazione diversa su X e Y), identico nei due motori; in HyperFrames usa il campionatore. Il picco dura 2 fotogrammi (dal 2° al 4°) e poi ricade.
- APPROSSIMAZIONE: la lunghezza del Directional Blur (150) non coincide con la deviazione gaussiana: si usa sigma ≈ 0,29 × lunghezza (media di un box blur, valore stimato), quindi circa 43 px.
- Il Gaussian Blur Horizontal + Vertical del secondo layer equivale alla scelta della direzione: la spec fa un solo filtro alla volta (per i due insieme, comporre due istanze). Il keyframe di Direction a 90° non è animato: la direzione è un parametro.
- Il motion blur di comp (verificare con motion blur attivo) non è modellato. La scena è una scena dimostrativa stimata.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `directional-blur`, `directional-blur--intensa`, `directional-blur--verticale`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/directional-blur/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/directional-blur/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/directional-blur/previews/default/confronto.json)
- [confronto intensa](../library/techniques/directional-blur/previews/intensa/confronto.json)
- [confronto verticale](../library/techniques/directional-blur/previews/verticale/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9942 · 10 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/directional-blur/previews/default/foglio.jpg) · [intensa](../library/techniques/directional-blur/previews/intensa/foglio.jpg) · [verticale](../library/techniques/directional-blur/previews/verticale/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
