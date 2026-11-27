---
id: motion-122
slug: roundness-morph
name: Morph con Roundness
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «roundness-morph»)"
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
keywords: ["morph","con","roundness"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Morph con Roundness

## Ricerca · morph con roundness

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-122`, categoria forma. Una forma parte come cerchio (Roundness al massimo) e si trasforma in pillola e poi in rettangolo con angoli ridotti: larghezza, altezza e raggio degli angoli sono keyframati con tempi sfasati e curva a picco al centro. Il testo del logo compare quando la forma ha raggiunto le dimensioni.

## 2. Obiettivo visivo
Roundness passa dal massimo (cerchio) a valori bassi e Size si allarga: cerchio, pillola o angoli netti con keyframe sfasati.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cerchio di diametro `diametro` (Roundness massima), senza testo.
- Fine: Forma larghezza × altezza con raggio finale e testo visibile.

## 5. Riferimenti e provenienza
- Learn Apple Style Motion Graphics in 20 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=cpQzSKuEAkM&t=333s (5:33–6:40)
- ChatGPT told me what to EDIT in only 15 minutes (bart-vfx) — https://www.youtube.com/watch?v=gqNfYCC_J7k&t=339s (5:39–6:00)
- I made After Effects AD and showed you how (Full Tutorial) (bart-vfx) — https://www.youtube.com/watch?v=hG32mk5VVp4&t=128s (2:08–3:12)

In After Effects (dalla fonte):
- Tasto P per i keyframe di Position sul cerchio
- Keyframe di Size, poi deselezionare Constraint Proportions per allargare solo in orizzontale
- Copiare l'espressione di Size e incollarla su Position con Alt+click sul cronometro
- Spostare un keyframe di un frame in avanti per un effetto di spinta
- Keyframe di Roundness sul riquadro
- Portare la roundness al massimo per ottenere il cerchio
- Applicare il mid graph
- Keyframe di Size e Roundness sul 'Logo Background', Constrain Proportions disattivato
- Roundness alta all'inizio per ottenere un cerchio, poi ridotta
- F9 e graph con picco al centro, keyframe spostati all'indietro

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `forma` (shape, dentro `frame`)
- `testo` (text, dentro `forma`)

## 7. Principio di animazione
Roundness passa dal massimo (cerchio) a valori bassi e Size si allarga: cerchio, pillola o angoli netti con keyframe sfasati.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `forma.width`: t=`0` → `diametro`; t=`1` → `larghezza` (`easing`)
- `forma.height`: t=`0` → `diametro`; t=`ritardoAltezza` → `diametro`; t=`1` → `altezza` (`easing`)
- `forma.radius`: t=`0` → `diametro`; t=`1` → `raggioFinale` (`easing`)
- `testo.opacity`: t=`0` → `0`; t=`0.55` → `0`; t=`0.9` → `1` (`power2.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: power3.inOut (alternative: expo.inOut, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LOGO" | Testo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `diametro` | number | 200 | Diametro del cerchio iniziale (px) |
| `larghezza` | number | 820 | Larghezza finale (px) |
| `altezza` | number | 260 | Altezza finale (px) |
| `raggioFinale` | number | 130 | Raggio finale degli angoli (px; 0 = angoli netti) |
| `ritardoAltezza` | number | 0.15 | Ritardo dell'altezza (frazione) |
| `easing` | easing | "power3.inOut" | Easing (curva a picco al centro) |
| `color` | color | "#d97757" | Colore della forma |
| `coloreTesto` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 120 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Cerchio = raggio pari a metà del diametro; con `raggioFinale` 0 l'arrivo ha angoli netti, con raggio pari a metà dell'altezza è una pillola.
- Il raggio è espresso in px, non in % come Roundness: gli angoli non si deformano durante la crescita.
- Lo spostamento di un fotogramma di Position (spinta) non è modellato: la forma cresce dal centro. Valori (diametro, dimensioni, raggio, ritardo) stimati: il video non cita numeri.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `roundness-morph`, `roundness-morph--angoli-netti`, `roundness-morph--pillola`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/roundness-morph/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/roundness-morph/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto angoli-netti](../library/techniques/roundness-morph/previews/angoli-netti/confronto.json)
- [confronto default](../library/techniques/roundness-morph/previews/default/confronto.json)
- [confronto pillola](../library/techniques/roundness-morph/previews/pillola/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9986 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [angoli-netti](../library/techniques/roundness-morph/previews/angoli-netti/foglio.jpg) · [default](../library/techniques/roundness-morph/previews/default/foglio.jpg) · [pillola](../library/techniques/roundness-morph/previews/pillola/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
