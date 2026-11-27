---
id: motion-143
slug: lancio-esplosione-elementi
name: Elementi lanciati ed esplosione
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «lancio-esplosione-elementi»)"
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
keywords: ["elementi","lanciati","esplosione","lancio"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Elementi lanciati ed esplosione

## Ricerca · elementi lanciati esplosione lancio

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-143`, categoria forma. Dodici elementi (sei carte e sei chip più lontani) partono dal centro in direzioni diverse con posizione e rotazione animate a ventaglio. Il picco di velocità è all'inizio (curva Speed con picco a sinistra): lancio rapido che poi decelera, con coda lunga. Due modalità: «esplosione» (a raggiera su 360°) e «lancio» (a ventaglio verso l'alto). Ogni elemento ruota verso l'esterno mentre si allontana.

## 2. Obiettivo visivo
Elementi duplicati salgono o partono dal centro in direzioni diverse con posizione e rotazione keyframate a ventaglio e picco a sinistra nel grafico: lancio rapido che poi decelera.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Tutti gli elementi sovrapposti al centro, piccoli e senza rotazione.
- Fine: Elementi sparsi a raggiera (o a ventaglio) alla distanza scelta, a scala piena e ruotati verso l'esterno.

## 5. Riferimenti e provenienza
- Master Clean Asset Reveal (bart-vfx) — https://www.youtube.com/watch?v=pLSaS2GTUtA&t=65s (1:05–1:51)
- When You Make Apple Style Dynamic (bart-vfx) — https://www.youtube.com/watch?v=qwCMFqPTF88&t=222s (3:42–5:32)

In After Effects (dalla fonte):
- Selezionare i layer, premere P, Shift+clic su R e creare i keyframe
- Spostare avanti i keyframe e trascinare il layer verso il basso al centro
- Ruotare ogni asset separatamente verso l'esterno (tasto W per ruotare), portare i keyframe all'inizio
- Selezionare tutto, Easy Ease, grafico Speed con picco a sinistra
- Duplicare la cartella (Ctrl+D), U per i keyframe, scalare e spostare
- Posizione e rotazione in keyframe, F9 e grafico con picco a sinistra
- Trascinare il punto giallo più a sinistra per un'esplosione più secca

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `carta1` (shape, dentro `frame`)
- `carta2` (shape, dentro `frame`)
- `carta3` (shape, dentro `frame`)
- `carta4` (shape, dentro `frame`)
- `carta5` (shape, dentro `frame`)
- `carta6` (shape, dentro `frame`)
- `chip1` (shape, dentro `frame`)
- `chip2` (shape, dentro `frame`)
- `chip3` (shape, dentro `frame`)
- `chip4` (shape, dentro `frame`)
- `chip5` (shape, dentro `frame`)
- `chip6` (shape, dentro `frame`)
- `centro` (shape, dentro `frame`)

## 7. Principio di animazione
Elementi duplicati salgono o partono dal centro in direzioni diverse con posizione e rotazione keyframate a ventaglio e picco a sinistra nel grafico: lancio rapido che poi decelera.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `carta1.translate`: t=`0` → [`0`, `0`]; t=`1` → `modo` (per opzione) (`easing`)
- `carta1.rotate`: t=`0` → `0`; t=`1` → `modo` (per opzione) (`easing`)
- `carta1.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `carta2.translate`: t=`0` → [`0`, `0`]; t=`1` → `modo` (per opzione) (`easing`)
- `carta2.rotate`: t=`0` → `0`; t=`1` → `modo` (per opzione) (`easing`)
- `carta2.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `carta3.translate`: t=`0` → [`0`, `0`]; t=`1` → `modo` (per opzione) (`easing`)
- `carta3.rotate`: t=`0` → `0`; t=`1` → `modo` (per opzione) (`easing`)
- `carta3.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `carta4.translate`: t=`0` → [`0`, `0`]; t=`1` → `modo` (per opzione) (`easing`)
- `carta4.rotate`: t=`0` → `0`; t=`1` → `modo` (per opzione) (`easing`)
- `carta4.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `carta5.translate`: t=`0` → [`0`, `0`]; t=`1` → `modo` (per opzione) (`easing`)
- `carta5.rotate`: t=`0` → `0`; t=`1` → `modo` (per opzione) (`easing`)
- `carta5.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `carta6.translate`: t=`0` → [`0`, `0`]; t=`1` → `modo` (per opzione) (`easing`)
- `carta6.rotate`: t=`0` → `0`; t=`1` → `modo` (per opzione) (`easing`)
- `carta6.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `chip1.translate`: t=`0` → [`0`, `0`]; t=`1` → `modo` (per opzione) (`easing`)
- `chip1.rotate`: t=`0` → `0`; t=`1` → `modo` (per opzione) (`easing`)
- `chip1.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `chip2.translate`: t=`0` → [`0`, `0`]; t=`1` → `modo` (per opzione) (`easing`)
- `chip2.rotate`: t=`0` → `0`; t=`1` → `modo` (per opzione) (`easing`)
- `chip2.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `chip3.translate`: t=`0` → [`0`, `0`]; t=`1` → `modo` (per opzione) (`easing`)
- `chip3.rotate`: t=`0` → `0`; t=`1` → `modo` (per opzione) (`easing`)
- `chip3.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `chip4.translate`: t=`0` → [`0`, `0`]; t=`1` → `modo` (per opzione) (`easing`)
- `chip4.rotate`: t=`0` → `0`; t=`1` → `modo` (per opzione) (`easing`)
- `chip4.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `chip5.translate`: t=`0` → [`0`, `0`]; t=`1` → `modo` (per opzione) (`easing`)
- `chip5.rotate`: t=`0` → `0`; t=`1` → `modo` (per opzione) (`easing`)
- `chip5.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `chip6.translate`: t=`0` → [`0`, `0`]; t=`1` → `modo` (per opzione) (`easing`)
- `chip6.rotate`: t=`0` → `0`; t=`1` → `modo` (per opzione) (`easing`)
- `chip6.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `centro.scale`: t=`0` → `1`; t=`1` → `0.0001` (`easing`)

## 10. Curve di easing
- `easing`: power4.out (alternative: expo.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `modo` | enum | "esplosione" | Direzione |
| `easing` | easing | "power4.out" | Easing (picco di velocità a sinistra) |
| `distanza` | number | 340 | Distanza delle carte dal centro (px; i chip arrivano a 1,5 volte) |
| `rotazione` | number | 40 | Rotazione verso l'esterno (gradi) |
| `scalaIniziale` | number | 0.4 | Scala alla partenza |
| `colore1` | color | "#ff7a45" | Colore carte 1 |
| `colore2` | color | "#ffd166" | Colore carte 2 |
| `colore3` | color | "#4ecdc4" | Colore carte 3 |
| `coloreChip` | color | "#f4efe6" | Colore dei chip |
| `coloreCentro` | color | "#ffffff" | Colore del nucleo (si restringe nell'esplosione) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Gli angoli sono fissi (a passi di 60° per 6 carte e 6 chip; nel lancio ±75° per le carte), pre-calcolati: la distanza è un parametro, il numero di elementi no.
- Nel tutorial si selezionano i layer esistenti e si trascinano a mano: valori di posizione e rotazione non dichiarati. Distanza 340 px, rotazione 40°, scala iniziale 0,4 e i 1,5 volte dei chip sono stimati.
- Il picco a sinistra del grafico Speed e il punto giallo trascinato per un'esplosione più secca sono resi con power4.out (o expo.out per più secca). Non si usano rimbalzi.
- Il secondo anello (duplicato della cartella, scalato) è modellato dai chip a 1,5 volte la distanza.
- La rotazione è proporzionale al seno dell'angolo con un termine alternato ±0,35, così elementi vicini ruotano in senso opposto.
- Il nucleo centrale è decorativo e non è nel tutorial.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `lancio-esplosione-elementi`, `lancio-esplosione-elementi--lancio`, `lancio-esplosione-elementi--secca`, `lancio-esplosione-elementi--vicino`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/lancio-esplosione-elementi/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/lancio-esplosione-elementi/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/lancio-esplosione-elementi/previews/default/confronto.json)
- [confronto lancio](../library/techniques/lancio-esplosione-elementi/previews/lancio/confronto.json)
- [confronto secca](../library/techniques/lancio-esplosione-elementi/previews/secca/confronto.json)
- [confronto vicino](../library/techniques/lancio-esplosione-elementi/previews/vicino/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 3 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 4 casi × 5 fotogrammi per motore | SSIM minimo 0.9996 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/lancio-esplosione-elementi/previews/default/foglio.jpg) · [lancio](../library/techniques/lancio-esplosione-elementi/previews/lancio/foglio.jpg) · [secca](../library/techniques/lancio-esplosione-elementi/previews/secca/foglio.jpg) · [vicino](../library/techniques/lancio-esplosione-elementi/previews/vicino/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
