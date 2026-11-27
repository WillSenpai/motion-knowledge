---
id: motion-185
slug: circle-follows-path
name: Cerchio lungo un tracciato
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «circle-follows-path»)"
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
keywords: ["cerchio","lungo","tracciato","circle","follows","path"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Cerchio lungo un tracciato

## Ricerca · cerchio lungo tracciato circle follows path

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-185`, categoria forma. Il tracciato si disegna (Trim Paths) e un cerchio ne percorre la punta: la posizione del cerchio è legata al path, con la stessa curva a picco a sinistra («Intro Graph»). Il tracciato è un arco di 270° e il cerchio, ancorato a un braccio che ruota di 270°, resta esattamente sulla punta del tratto perché trim e rotazione usano lo stesso easing.

## 2. Obiettivo visivo
Il path della linea viene copiato sulla posizione del cerchio: il punto percorre la linea mentre questa si disegna, con curva a picco a sinistra.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cerchio in cima all'arco, tracciato non ancora disegnato.
- Fine: Arco di 270° completo, cerchio alla sua estremità (a sinistra).

## 5. Riferimenti e provenienza
- How to Edit that Cinematic Chart  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=mMkDoQKY8VE&t=204s (3:24–3:48)

In After Effects (dalla fonte):
- Copiare il path della forma (Ctrl+C), attivare il cerchio, premere P e incollare sulla posizione (Ctrl+V)
- Allineare il keyframe, poi applicare Intro Graph (picco a sinistra)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `guida` (svg, dentro `frame`)
- `tratto` (path, dentro `guida`)
- `orbita` (shape, dentro `frame`)
- `punto` (shape, dentro `orbita`)

## 7. Principio di animazione
Il path della linea viene copiato sulla posizione del cerchio: il punto percorre la linea mentre questa si disegna, con curva a picco a sinistra.

## 8. Scomposizione temporale
Default: 40 fotogrammi a 30 fps (0-39).

## 9. Keyframe e trasformazioni
- `tratto.trim`: t=`0` → [`0`, `0`]; t=`1` → [`0`, `1`] (`easing`)
- `tratto.opacity`: t=`0` → `0`; t=`0.06` → `1`; t=`1` → `1`
- `orbita.rotate`: t=`0` → `0`; t=`1` → `270` (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 40 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing (curva a picco a sinistra) |
| `size` | number | 760 | Dimensione del quadro del tracciato (px) |
| `spessore` | number | 8 | Spessore della linea (unità del quadro, viewBox 400) |
| `diametro` | number | 56 | Diametro del cerchio (px) |
| `coloreLinea` | color | "#f4efe6" | Colore della linea |
| `colorePunto` | color | "#ffd23f" | Colore del cerchio |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il motore non ha il «posizione su un path» di After Effects (copia del path sulla posizione). Il cerchio segue un arco circolare: il braccio ruota di 270° con lo stesso easing del trim, quindi punta e cerchio coincidono. Un tracciato libero richiederebbe waypoint precalcolati con la curva incorporata, perdendo l'easing parametrico.
- L'arco è fisso (raggio 140 su viewBox 400, partenza in alto, senso orario); la dimensione si cambia con `size`.
- Valori del lotto assenti: durata, colori e dimensioni sono stime.
- Con linecap rotondo un tratto di lunghezza 0 sarebbe un punto: l'opacità della linea parte da 0 e sale in 2 fotogrammi (come in trim-path-draw).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `circle-follows-path`, `circle-follows-path--grande`, `circle-follows-path--morbido`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/circle-follows-path/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/circle-follows-path/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/circle-follows-path/previews/default/confronto.json)
- [confronto grande](../library/techniques/circle-follows-path/previews/grande/confronto.json)
- [confronto morbido](../library/techniques/circle-follows-path/previews/morbido/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9997 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/circle-follows-path/previews/default/foglio.jpg) · [grande](../library/techniques/circle-follows-path/previews/grande/foglio.jpg) · [morbido](../library/techniques/circle-follows-path/previews/morbido/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
