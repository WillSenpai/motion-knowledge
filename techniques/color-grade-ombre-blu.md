---
id: motion-017
slug: color-grade-ombre-blu
name: Color Grade Ombre Blu
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 15 video (voce di catalogo «color-grade-ombre-blu»)"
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
keywords: ["color","grade","con","ombre","blu","curva"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Color Grade Ombre Blu

## Ricerca · color grade con ombre blu curva

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-017`, categoria effetto. Color grade freddo e cinematografico, approssimazione di un adjustment layer Lumetri: ombre spinte verso il blu (tinta a fusione «lighten», che alza il blu solo nelle zone scure), contrasto che imita la curva a S, luminosità e saturazione regolate. La tinta entra in dissolvenza.

## 2. Obiettivo visivo
Adjustment layer Lumetri: ombre spinte verso il blu (leggero è più pulito), curva a S per contrasto, alte luci e saturazione regolate; tono freddo e cinematografico che unifica elementi animati e scena.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena con contrasto, luminosità e saturazione già applicati, senza tinta blu.
- Fine: Scena con le ombre spinte verso il blu in misura pari all'intensità.

## 5. Riferimenti e provenienza
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=3dCImrHBHD0&t=1659s (27:39–28:21)
- Master Realistic Edits in 10 Minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=3yMu6A5u4Kc&t=662s (11:02–11:23)
- This Transition Makes Your Edits 10x Better | After Effects (bart-vfx) — https://www.youtube.com/watch?v=5BUKcZuUNP4&t=851s (14:11–14:54)
- How to Actually Stylize Your Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=8w9MPl3e9lE&t=316s (5:16–5:57)
- This animation opens Iman Gadzhi�s most popular video (bart-vfx) — https://www.youtube.com/watch?v=ERzbAhSttC4&t=450s (7:30–7:50)
- That UI Animation came out so SMOOTH (bart-vfx) — https://www.youtube.com/watch?v=F9NYRzG1pRs&t=196s (3:16–3:16)

In After Effects (dalla fonte):
- Adjustment layer rinominato, con Lumetri Color
- Curves: S-curve leggera per il contrasto
- Esposizione alzata, ombre alzate
- Color wheels: un po' di blu
- Adjustment layer chiamato color, con Lumetri Color
- Color wheels: ombre spostate verso i blu
- Curves: S-curve leggera
- Adjustment layer chiamato color: colore spostato verso il blu
- Curves: S-curve leggera, alte luci alzate, ombre abbassate
- Basic correction: saturazione ridotta

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `tinta` (shape, dentro `scena`)

## 7. Principio di animazione
Adjustment layer Lumetri: ombre spinte verso il blu (leggero è più pulito), curva a S per contrasto, alte luci e saturazione regolate; tono freddo e cinematografico che unifica elementi animati e scena.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `tinta.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "GRADE" | Testo |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing dell'ingresso della tinta |
| `intensita` | number | 1 | Intensità della tinta blu nelle ombre (0-1; leggero è più pulito) |
| `coloreOmbre` | color | "#07162e" | Colore delle ombre (blu scuro) |
| `contrasto` | number | 1.12 | Contrasto (curva a S leggera) |
| `luminosita` | number | 1.08 | Luminosità (esposizione) |
| `saturazione` | number | 95 | Saturazione (%) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `coloreChiaro` | color | "#b8a58f" | Scena: colore delle alte luci |
| `coloreScuro` | color | "#2b231c" | Scena: colore delle ombre |
| `background` | color | "#000000" | Sfondo |

## 13. Limitazioni tecniche
- Approssimazione con strumenti web, non un Lumetri: la curva a S è un contrasto uniforme, le ombre blu sono una tinta a fusione lighten (alza i canali sotto il colore scelto: nelle zone scure vira al blu, nelle chiare non agisce), temperatura e alte luci non sono regolabili a parte.
- Contrasto, luminosità e saturazione sono filtri CSS statici sulla scena: si anima solo l'opacità della tinta.
- Valori di Bart: saturazione 95, esposizione +0,7 e alte luci +25 (unità Lumetri, non convertibili: la luminosità è un valore stimato), temperatura -16. Colore delle ombre, contrasto, luminosità e scena dimostrativa sono valori stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `color-grade-ombre-blu`, `color-grade-ombre-blu--freddo`, `color-grade-ombre-blu--leggero`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/color-grade-ombre-blu/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/color-grade-ombre-blu/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/color-grade-ombre-blu/previews/default/confronto.json)
- [confronto freddo](../library/techniques/color-grade-ombre-blu/previews/freddo/confronto.json)
- [confronto leggero](../library/techniques/color-grade-ombre-blu/previews/leggero/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9905 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/color-grade-ombre-blu/previews/default/foglio.jpg) · [freddo](../library/techniques/color-grade-ombre-blu/previews/freddo/foglio.jpg) · [leggero](../library/techniques/color-grade-ombre-blu/previews/leggero/foglio.jpg)

## 19. Problemi noti
- SSIM tra i motori 0,9905 (sotto la soglia 0,995): i filtri contrast e brightness su un gradiente producono bande di colore diverse tra Remotion (rendering software) e HyperFrames (GPU). Differenza visibile solo sulle sfumature; stato lasciato a 'prototyped'.
- Corretto nel motore: lo sfondo assoluto copriva il testo (ordine dei livelli), ora ogni elemento segue l'ordine della spec.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
