---
id: motion-150
slug: play-button-pop
name: Pulsante play che pulsa
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «play-button-pop»)"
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
keywords: ["pulsante","play","che","pulsa","button","pop"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Pulsante play che pulsa

## Ricerca · pulsante play che pulsa button pop

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-150`, categoria ui. Triangolo bianco di play (stella a 3 punti ruotata) che sale al suo posto, si schiaccia in scala come premuto e svanisce, con un bagliore morbido attorno (Deep Glow con esposizione ridotta).

## 2. Obiettivo visivo
Un triangolo bianco di play (stella a 3 punti) compare con movimento verticale, si schiaccia in scala e svanisce, oppure riceve un deep glow con esposizione ridotta.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Il play è invisibile, spostato in basso, senza bagliore.
- Fine: Il play è sparito (opacità finale) dopo la pressione.

## 5. Riferimenti e provenienza
- How to actually edit in Documentary Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=PbBBClzQDUE&t=288s (4:48–5:34)
- I made NETFLIX AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=gCE4T6ebYy8&t=408s (6:48–7:52)

In After Effects (dalla fonte):
- Creare un triangolo con lo strumento stella (poligono, rotazione 90) oppure usare un pulsante Motion Essence.
- Creare un keyframe di Scale e ridurlo nel momento in cui i livelli compaiono.
- Copiare il primo keyframe e incollarlo più avanti per l'effetto di pressione.
- Aggiungere keyframe di Opacity per la dissolvenza.
- Strumento Star con punti a 3, colore bianco, rotazione -90
- Keyframe di Position per triangolo e testo: il testo sale e il play lo sostituisce
- Effetto Deep Glow (o Glow) sul pulsante play
- Exposure a -2.5 su un livello vicino (il parlato non specifica quale, la verifica visiva serve)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `play` (svg, dentro `frame`)
- `triangolo` (path, dentro `play`)

## 7. Principio di animazione
Un triangolo bianco di play (stella a 3 punti) compare con movimento verticale, si schiaccia in scala e svanisce, oppure riceve un deep glow con esposizione ridotta.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `play.translate`: t=`0` → [`0`, `salita`]; t=`0.4` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]
- `play.opacity`: t=`0` → `0`; t=`0.25` → `1` (`power3.out`); t=`0.75` → `1`; t=`1` → `opacitaFinale` (`power3.in`)
- `play.scale`: t=`0` → `1`; t=`0.45` → `1`; t=`0.6` → `pressione` (`power2.inOut`); t=`0.8` → `1` (`power2.inOut`); t=`1` → `1`
- `play.shadow`: t=`0` → [`0`, `0`, `raggioGlow`, `0`]; t=`0.4` → [`0`, `0`, `raggioGlow`, `intensitaGlow`] (`power2.out`); t=`1` → [`0`, `0`, `raggioGlow`, `intensitaGlow`]

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `colore` | color | "#ffffff" | Colore del triangolo |
| `dimensione` | number | 420 | Dimensione (px) |
| `arrotondamento` | number | 16 | Arrotondamento degli angoli (px) |
| `salita` | number | 120 | Salita dal basso (px) |
| `pressione` | number | 0.78 | Scala minima della pressione |
| `opacitaFinale` | number | 0 | Opacità finale (0 = svanisce) |
| `coloreGlow` | color | "#ffffff" | Colore del bagliore |
| `raggioGlow` | number | 40 | Raggio del bagliore (px) |
| `intensitaGlow` | number | 0.55 | Intensità del bagliore (0-1) |
| `easing` | easing | "expo.out" | Easing dell'arrivo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Triangolo = Star Tool a 3 punti, rotazione -90 (punta a destra); gli angoli arrotondati sono un tratto con giunzione tonda.
- Exposure -2.5 del video (livello non chiaro dal parlato) non è modellata: il bagliore è un drop-shadow con raggio e intensità stimati.
- Il testo che sale insieme al play non è incluso: si compone con un'altra tecnica. Tempi, salita e scala minima sono stime.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `play-button-pop`, `play-button-pop--piccolo-lento`, `play-button-pop--resta-visibile`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/play-button-pop/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/play-button-pop/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/play-button-pop/previews/default/confronto.json)
- [confronto resta-visibile](../library/techniques/play-button-pop/previews/resta-visibile/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi per motore | SSIM minimo 0.9991 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/play-button-pop/previews/default/foglio.jpg) · [resta-visibile](../library/techniques/play-button-pop/previews/resta-visibile/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
