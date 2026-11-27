---
id: motion-208
slug: repeater-road-lines
name: Linee strada con Repeater
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «repeater-road-lines»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["linee","strada","con","repeater","road","lines"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Linee strada con Repeater

## Ricerca · linee strada con repeater road lines

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-208`, categoria effetto. Una strada verticale e 12 linee orizzontali (strade trasversali) replicate con il Repeater a passo costante in Y; le linee compaiono dall'opacità 0 e scorrono di un passo dando l'idea di guida. In uscita (fase out) i keyframe sono invertiti nel tempo: strade e linee scompaiono.

## 2. Obiettivo visivo
Le linee orizzontali della strada si replicano con Repeater e scorrono, con opacità da 0%, dando l'idea di guida.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Fase in: sfondo vuoto, strada e linee a opacità 0. Fase out: strade e linee in posizione, scorse di `scorrimento` px.
- Fine: Fase in: strada verticale e 12 linee orizzontali a passo 160 px, scorse di un passo. Fase out: sfondo vuoto.

## 5. Riferimenti e provenienza
- I Edited 3D GPS Map and showed you how | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=2uqByzETpYU&t=139s (2:19–4:49)

In After Effects (dalla fonte):
- Pen tool con stroke attivo per la strada verticale, track matte su car BG, spessore 40-45
- Linee orizzontali con pen tool che vanno oltre il rettangolo
- Repeater con copie a 12, position X a 0, position Y aumentata per distanziare le linee
- Keyframe di position all'inizio e alla fine, per il movimento della strada
- Alt+Shift+T per i keyframe di opacità, poi valore 0% all'inizio
- Al termine (circa 9:42), le strade scompaiono con keyframe di opacità invertiti nel tempo (Time Reverse Keyframes)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `strada` (shape, dentro `frame`)
- `scorrimento` (group, dentro `frame`)
- `linee` (repeater, dentro `scorrimento`)

## 7. Principio di animazione
Le linee orizzontali della strada si replicano con Repeater e scorrono, con opacità da 0%, dando l'idea di guida.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `strada.opacity`: t=`0` → `0`; t=`0.4` → `1` (`power2.out`); t=`1` → `1`
- `linee.translate`: t=`0` → [`0`, `yIniziale`]; t=`1` → [`0`, `yIniziale`]
- `linee.opacity`: t=`0` → `0`; t=`0.4` → `1` (`power2.out`); t=`1` → `1`
- `scorrimento.translate`: t=`0` → [`0`, `0`]; t=`1` → [`0`, `scorrimento`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, sine.inOut)
- `exitEasing`: power3.in (alternative: power2.in, expo.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `phase` | enum | "in" | Fase (out = keyframe invertiti nel tempo: le strade scompaiono) |
| `copie` | integer | 12 | Numero di linee (Repeater Copies) |
| `passoY` | number | 160 | Distanza tra le linee (px; Repeater position Y) |
| `yIniziale` | number | -880 | Y della prima linea dal centro (px; −(copie − 1) × passoY / 2 per centrare) |
| `scorrimento` | number | 160 | Scorrimento verticale della strada (px; = passoY per un ciclo identico a se stesso) |
| `spessoreStrada` | number | 44 | Spessore della strada verticale (px; 40-45 nel tutorial) |
| `spessoreLinee` | number | 40 | Spessore delle linee orizzontali (px; 40-45 nel tutorial) |
| `easing` | easing | "power2.inOut" | Easing dello scorrimento |
| `exitEasing` | easing | "power3.in" | Easing d'uscita |
| `coloreStrada` | color | "#5b6b8c" | Colore delle strade |
| `background` | color | "#0b0f1a" | Sfondo |

## 13. Limitazioni tecniche
- Strada verticale e linee orizzontali (oltre il rettangolo: 1300 px su 1080) con lo stesso colore; il track matte su «car BG» del tutorial non è modellato.
- Spessori 44 e 40 px (valori citati 40-45 nel tutorial, composizione non dichiarata), passo 160 px, scorrimento di un passo (stima: ciclo identico a se stesso) e colori sono stimati. Con `copie` × `passoY` > 1920 le linee eccedono il quadro; `yIniziale` va ricalcolato a mano per ricentrarle.
- L'opacità dal 0% all'inizio vale sia per la strada sia per le linee. Il movimento di «position keyframe all'inizio e alla fine» è lo scorrimento del gruppo, uguale per tutte le copie (Repeater position Y = 160 px, X = 0).
- Fase out = tempo invertito (Time-Reverse Keyframes, circa 9:42 nel tutorial) con `exitEasing`.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `repeater-road-lines`, `repeater-road-lines--strade-rade-gialle`, `repeater-road-lines--uscita`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/repeater-road-lines/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/repeater-road-lines/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/repeater-road-lines/previews/default/confronto.json)
- [confronto strade-rade-gialle](../library/techniques/repeater-road-lines/previews/strade-rade-gialle/confronto.json)
- [confronto uscita](../library/techniques/repeater-road-lines/previews/uscita/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/repeater-road-lines/previews/default/foglio.jpg) · [strade-rade-gialle](../library/techniques/repeater-road-lines/previews/strade-rade-gialle/foglio.jpg) · [uscita](../library/techniques/repeater-road-lines/previews/uscita/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
