---
id: motion-153
slug: staggered-bars-timeline
name: Barre in timeline finta
category: grafico
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «staggered-bars-timeline»)"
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
keywords: ["barre","timeline","finta","staggered","bars"]
tags: [motion-design, after-effects-inspired, grafico]
generated_by: genera-note
updated: 2026-11-27
---
# Barre in timeline finta

## Ricerca · barre timeline finta staggered bars

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-153`, categoria grafico. Quattro barre arrotondate di colori e larghezze diverse entrano da lati alterni con opacità da 0 e posizione con curva a picco: partenza rapida e arresto con coda molto lunga. Ogni barra parte con un piccolo ritardo, come le clip di una timeline finta (rounded rectangle duplicato e ricolorato in After Effects).

## 2. Obiettivo visivo
Barre arrotondate di colori e larghezze diverse entrano da lati diversi con opacità e posizione a picco, fermandosi con un rallentamento lungo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Quadro vuoto: le barre sono fuori campo e trasparenti.
- Fine: Quattro barre impilate, allineate a sinistra, nei loro colori e larghezze.

## 5. Riferimenti e provenienza
- How to Create Viral Animated Timeline (bart-vfx) — https://www.youtube.com/watch?v=wee0qqMsHgQ&t=21s (0:21–1:46)
- I made SPOTIFY AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=4Bv00LnTXQ4&t=334s (5:34–6:16)

In After Effects (dalla fonte):
- Rounded rectangle tool; fill solido, stroke disattivato, arrotondamento ridotto
- Colore campionato dalla forma con il color picker
- Duplica il layer e cambia colore; deseleziona Constraint Proportions e varia X per cambiare la larghezza
- Seleziona tutti i layer, F9, Graph Editor: picco a sinistra e fine molto lenta
- Attiva lo switch Motion Blur; pre-componi tutto come 'timeline'
- P per position: keyframe all'inizio e poi in avanti
- Alt+Shift+T per l'opacità: 0% all'inizio
- Selezionare i keyframe e easy ease, con picco a sinistra nel graph editor

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `timeline` (group, dentro `frame`)
- `barra1` (shape, dentro `timeline`)
- `barra2` (shape, dentro `timeline`)
- `barra3` (shape, dentro `timeline`)
- `barra4` (shape, dentro `timeline`)

## 7. Principio di animazione
Barre arrotondate di colori e larghezze diverse entrano da lati diversi con opacità e posizione a picco, fermandosi con un rallentamento lungo.

## 8. Scomposizione temporale
Default: 54 fotogrammi a 30 fps (0-53).

## 9. Keyframe e trasformazioni
- `barra1.translate`: t=`0` → [`distanza`, `0`]; t=`1` → [`0`, `0`] (`easing`)
- `barra1.opacity`: t=`0` → `0`; t=`sfasamento` → `1` (`power2.out`)
- `barra2.translate`: t=`0` → [`distanza`, `0`]; t=`sfasamento` → [`distanza`, `0`]; t=`1` → [`0`, `0`] (`easing`)
- `barra2.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`)
- `barra3.translate`: t=`0` → [`distanza`, `0`]; t=`sfasamento` → [`distanza`, `0`]; t=`1` → [`0`, `0`] (`easing`)
- `barra3.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`)
- `barra4.translate`: t=`0` → [`distanza`, `0`]; t=`sfasamento` → [`distanza`, `0`]; t=`1` → [`0`, `0`] (`easing`)
- `barra4.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 54 | Durata (fotogrammi) |
| `distanza` | number | 1100 | Distanza di partenza fuori quadro (px) |
| `sfasamento` | number | 0.1 | Sfasamento tra le barre (frazione della durata) |
| `easing` | easing | "expo.out" | Easing dell'arrivo (coda lunga) |
| `altezzaBarra` | number | 120 | Altezza delle barre (px) |
| `gap` | number | 36 | Spazio tra le barre (px) |
| `raggio` | number | 32 | Raggio degli angoli (px) |
| `larghezza1` | number | 700 | Larghezza barra 1 (px) |
| `larghezza2` | number | 480 | Larghezza barra 2 (px) |
| `larghezza3` | number | 860 | Larghezza barra 3 (px) |
| `larghezza4` | number | 600 | Larghezza barra 4 (px) |
| `colore1` | color | "#ff6b57" | Colore barra 1 |
| `colore2` | color | "#ffc145" | Colore barra 2 |
| `colore3` | color | "#3ddc97" | Colore barra 3 |
| `colore4` | color | "#4cc9f0" | Colore barra 4 |
| `background` | color | "#14110f" | Sfondo |

## 13. Limitazioni tecniche
- Il tutorial non dà valori: durata, distanza, sfasamento, colori, larghezze e raggio sono stime.
- Il picco a sinistra del Graph Editor è reso con expo.out (coda lunga).
- Il motion blur dell'originale (switch AE) non è modellato.
- Le barre pari entrano da destra, le dispari da sinistra (scelta di resa, non dichiarata nel video).
- Con sfasamento alto le ultime barre hanno meno fotogrammi per arrivare: la durata resta quella dei parametri.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `staggered-bars-timeline`, `staggered-bars-timeline--barre-larghe-lente`, `staggered-bars-timeline--barre-sottili-rapide`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/staggered-bars-timeline/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/staggered-bars-timeline/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto barre-larghe-lente](../library/techniques/staggered-bars-timeline/previews/barre-larghe-lente/confronto.json)
- [confronto barre-sottili-rapide](../library/techniques/staggered-bars-timeline/previews/barre-sottili-rapide/confronto.json)
- [confronto default](../library/techniques/staggered-bars-timeline/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9998 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [barre-larghe-lente](../library/techniques/staggered-bars-timeline/previews/barre-larghe-lente/foglio.jpg) · [barre-sottili-rapide](../library/techniques/staggered-bars-timeline/previews/barre-sottili-rapide/foglio.jpg) · [default](../library/techniques/staggered-bars-timeline/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
