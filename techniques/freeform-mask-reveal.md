---
id: motion-202
slug: freeform-mask-reveal
name: Maschera a forma libera che si espande
category: forma
difficulty: intermediate
version: 1.0.0
source_type: original
source_reference: Capacità «mask-shape» richiesta da 151 voci del catalogo Bart_VFX (maschere disegnate con la penna, Mask Path animato, Mask Feather). Implementata nel motore come proprietà maskPath.
source_license: tecnica originale; nessun materiale della fonte incluso
status_remotion: validated
status_hyperframes: validated
requires: []
related:
  - organic-expanding-mask-reveal
  - edge-blur-mask
  - circle-mask-expand-reveal
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["maschera","forma libera","mask path","penna","bezier","feather","sfumatura","rivelazione","freeform mask","organica","freeform","mask","reveal"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Maschera a forma libera che si espande

## Ricerca · maschera forma libera mask path penna bezier feather sfumatura rivelazione freeform mask organica freeform mask reveal

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-202`, categoria forma. Un pannello (gradiente) viene rivelato da una maschera a forma libera: un tracciato Bézier a mano libera che si trasforma da una piccola macchia a una forma che copre tutta la scena, con bordo sfumato regolabile. Equivale a una maschera disegnata con la penna in After Effects con la forma di maschera animata (Mask Path) e Mask Feather. Il tracciato è un parametro: si può sostituire con qualunque forma purché i due tracciati abbiano la stessa struttura.

## 2. Obiettivo visivo
Una maschera a forma libera è un tracciato Bézier usato come maschera alfa. Animare il tracciato (stessa struttura, punti spostati) rivela o nasconde un livello con un bordo organico; la sfumatura ammorbidisce il bordo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Una piccola macchia al centro (il pannello è visibile solo dentro la macchia).
- Fine: La forma copre l'intera scena: il pannello è tutto visibile (con invertita il pannello sparisce).

## 5. Riferimenti e provenienza
Capacità «mask-shape» richiesta da 151 voci del catalogo Bart_VFX (maschere disegnate con la penna, Mask Path animato, Mask Feather). Implementata nel motore come proprietà maskPath.


## 6. Elementi grafici coinvolti
- `frame` (frame)
- `pannello` (group, dentro `frame`)
- `testo` (text, dentro `pannello`)

## 7. Principio di animazione
Una maschera a forma libera è un tracciato Bézier usato come maschera alfa. Animare il tracciato (stessa struttura, punti spostati) rivela o nasconde un livello con un bordo organico; la sfumatura ammorbidisce il bordo.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `pannello.maskPath`: t=`0` → `formaIniziale`; t=`1` → `formaFinale` (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FORMA" | Testo sul pannello |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `formaIniziale` | string | "M540 960 C560 940 580 960 570 990 C580 1010 560 1030 540 1020 C520 1030 500 1010 510 990 C500 960 520 940 540 960 Z" | Tracciato iniziale della maschera (SVG, spazio 1080x1920) |
| `formaFinale` | string | "M-200 -200 C300 -420 900 -260 1300 -160 C1500 400 1380 1200 1320 2100 C700 2300 100 2200 -300 2100 C-460 1400 -380 600 -200 -200 Z" | Tracciato finale (stessa struttura dell'iniziale) |
| `sfumatura` | number | 18 | Sfumatura del bordo (px) |
| `invertita` | boolean | false | Maschera invertita (visibile fuori dalla forma) |
| `easing` | easing | "expo.out" | Easing dell'espansione |
| `coloreA` | color | "#e0533d" | Colore del pannello (alto, se il gradiente è attivo) |
| `coloreB` | color | "#e0533d" | Colore in basso (diverso da quello in alto = gradiente) |
| `color` | color | "#fff6e8" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `background` | color | "#0b0910" | Sfondo |

## 13. Limitazioni tecniche
- Maschera a forma libera: il tracciato SVG è nello spazio 1080×1920 della composizione e viene scalato sul riquadro del pannello (qui coincidenti).
- L'interpolazione fra i due tracciati richiede la stessa struttura (stessi comandi e stesso numero di punti): non si può trasformare un cerchio in una stella con più punti.
- Il bordo sfumato è una sfocatura gaussiana (px) del tracciato, non il Mask Feather di After Effects (che sfuma in modo diverso nello spazio dei pixel): il risultato è simile, non identico.
- Una sola maschera per elemento; le maschere multiple con operazioni (aggiungi, sottrai) si ottengono con più elementi sovrapposti o con un tracciato composto con la regola evenodd.
- Il pannello di default è a colore piatto (coloreA = coloreB): con un gradiente i due motori differiscono di un rumore di fondo (SSIM 0,994 invece di 0,998-0,9999) per la dithering del gradiente, non per la maschera. Provato: stesso tracciato, gradiente → 0,9942; colore piatto → 0,9979-0,9999.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `freeform-mask-reveal`, `freeform-mask-reveal--invertita`, `freeform-mask-reveal--netta`, `freeform-mask-reveal--solo-forma`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/freeform-mask-reveal/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/freeform-mask-reveal/motion-spec.json).

## 16. Relazioni
### RELATED_TO
- [[organic-expanding-mask-reveal]]
- [[edge-blur-mask]]
- [[circle-mask-expand-reveal]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/freeform-mask-reveal/previews/default/confronto.json)
- [confronto invertita](../library/techniques/freeform-mask-reveal/previews/invertita/confronto.json)
- [confronto netta](../library/techniques/freeform-mask-reveal/previews/netta/confronto.json)
- [confronto solo-forma](../library/techniques/freeform-mask-reveal/previews/solo-forma/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 3 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 4 casi × 5 fotogrammi per motore | SSIM minimo 0.9970 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Fogli dei casi guardati (23/11): maschera a forma libera identica nei due motori; il tracciato si trasforma, la sfumatura e l'inversione funzionano) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/freeform-mask-reveal/previews/default/foglio.jpg) · [invertita](../library/techniques/freeform-mask-reveal/previews/invertita/foglio.jpg) · [netta](../library/techniques/freeform-mask-reveal/previews/netta/foglio.jpg) · [solo-forma](../library/techniques/freeform-mask-reveal/previews/solo-forma/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
