---
id: motion-137
slug: ritaglio-carta-contorno
name: Ritaglio di carta con contorno bianco
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «ritaglio-carta-contorno»)"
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
keywords: ["ritaglio","carta","con","contorno","bianco"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Ritaglio di carta con contorno bianco

## Ricerca · ritaglio carta con contorno bianco

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-137`, categoria effetto. Il soggetto duplicato e riempito di bianco, con Rough Edges (bordi irregolari) e uno spessore di contorno, forma un ritaglio di carta attorno al testo; un secondo foglio grigio sta dietro. Posterize Time a 5 fps e wiggle (3 Hz) fanno vibrare i fogli a scatti, ognuno con ampiezza diversa.

## 2. Obiettivo visivo
Il soggetto duplicato, riempito di bianco con Rough Edges (Border circa 10, Complexity 10) e maschera netta forma un contorno da ritaglio di carta; posterizeTime e wiggle lo fanno vibrare a scatti.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo nitido con due fogli (bianco e grigio) dai bordi ruvidi dietro, già vibranti.
- Fine: Stesso aspetto con i fogli spostati dal wiggle a scatti.

## 5. Riferimenti e provenienza
- Every Editor Should Know This | After Effects (bart-vfx) — https://www.youtube.com/watch?v=vYrYocFsONw&t=124s (2:04–2:50)
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=x25TWuXAn1E&t=588s (9:48–11:33)

In After Effects (dalla fonte):
- Ctrl+D sul livello, rinominare il livello inferiore in paper, effetto Fill colore bianco
- Effetto Rough Edges, Border 10.8, Complexity 10
- Duplicare e spostare a destra, sinistra e in basso per creare la pila di carta
- Penna per una maschera netta (non curva) attorno al soggetto, duplicare e applicare Fill grigio al livello inferiore
- Alt+clic sullo stopwatch della posizione, scrivere posterize(5) e wiggle(3,3) (sul secondo livello wiggle(3,5))
- Effetto Roughen Edges: Complexity 10, Edge Sharpness 10, Border 18, copiato su paper 1
- Precomp del soggetto e pre-compose con nome Mr Beast

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `foglio2` (group, dentro `frame`)
- `testoFoglio2` (text, dentro `foglio2`)
- `foglio1` (group, dentro `frame`)
- `testoFoglio1` (text, dentro `foglio1`)
- `soggetto` (text, dentro `frame`)

## 7. Principio di animazione
Il soggetto duplicato, riempito di bianco con Rough Edges (Border circa 10, Complexity 10) e maschera netta forma un contorno da ritaglio di carta; posterizeTime e wiggle lo fanno vibrare a scatti.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29); movimento a scatti con `posterizeFps`.

## 9. Keyframe e trasformazioni
- `fx.displaceScale`: t=`0` → `ruvidezza`; t=`1` → `ruvidezza`
- `fx.baseFrequency`: t=`0` → `complessita`; t=`1` → `complessita`
- `foglio1.wiggle`: t=`0` → [`ampiezza1`, `ampiezza1`, `wiggleHz`, `0`]; t=`1` → [`ampiezza1`, `ampiezza1`, `wiggleHz`, `0`]
- `foglio2.wiggle`: t=`0` → [`ampiezza1`, `ampiezza2`, `wiggleHz`, `0`]; t=`1` → [`ampiezza1`, `ampiezza2`, `wiggleHz`, `0`]

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "PAPER" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `posterizeFps` | number | 5 | Posterize Time (fps) |
| `contorno` | number | 28 | Spessore del contorno (px) |
| `ruvidezza` | number | 11 | Border Rough Edges (px di spostamento) |
| `complessita` | number | 10 | Complexity |
| `wiggleHz` | number | 3 | Frequenza wiggle (Hz) |
| `ampiezza1` | number | 3 | Ampiezza wiggle primo foglio (px) |
| `ampiezza2` | number | 5 | Ampiezza wiggle secondo foglio (px) |
| `coloreCarta` | color | "#ffffff" | Colore del foglio |
| `coloreOmbra` | color | "#9b9ea6" | Colore del secondo foglio |
| `color` | color | "#14161c" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 230 | Dimensione (px) |
| `background` | color | "#3b6bd6" | Sfondo |

## 13. Limitazioni tecniche
- Valori di Bart: Rough Edges Border 10,8 e Complexity 10; posterize(5); wiggle(3,3) sul primo foglio e wiggle(3,5) sul secondo. Contorno 28 px e scostamento 22/26 px del foglio grigio sono stimati.
- Rough Edges è un feDisplacementMap con feTurbulence (come rough-edges-mano): bordo spostato, non «mangiato». Edge Sharpness e la pila di fogli a destra, sinistra e sotto non sono modellati (due fogli).
- La maschera netta a penna attorno al soggetto è sostituita dal contorno del testo (WebkitTextStroke): il soggetto è un testo, non un'immagine ritagliata.
- Il wiggle usa la funzione deterministica del runtime (seme per foglio), non l'espressione di After Effects; il posterize a 5 fps vale per tutto il movimento.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `ritaglio-carta-contorno`, `ritaglio-carta-contorno--contorno-sottile`, `ritaglio-carta-contorno--fogli-nervosi`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/ritaglio-carta-contorno/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/ritaglio-carta-contorno/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto contorno-sottile](../library/techniques/ritaglio-carta-contorno/previews/contorno-sottile/confronto.json)
- [confronto default](../library/techniques/ritaglio-carta-contorno/previews/default/confronto.json)
- [confronto fogli-nervosi](../library/techniques/ritaglio-carta-contorno/previews/fogli-nervosi/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9948 · 1 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio guardato (22/11): motori coerenti, effetto appena visibile) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [contorno-sottile](../library/techniques/ritaglio-carta-contorno/previews/contorno-sottile/foglio.jpg) · [default](../library/techniques/ritaglio-carta-contorno/previews/default/foglio.jpg) · [fogli-nervosi](../library/techniques/ritaglio-carta-contorno/previews/fogli-nervosi/foglio.jpg)

## 19. Problemi noti
- Il foglio mostra il testo praticamente fermo: il contorno a carta ritagliata è poco visibile a questa scala. Da verificare con un caso più marcato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
