---
id: motion-107
slug: color-grade-caldo
name: Color grade caldo con ombre fredde
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «color-grade-caldo»)"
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
keywords: ["color","grade","caldo","con","ombre","fredde"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Color grade caldo con ombre fredde

## Ricerca · color grade caldo con ombre fredde

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-107`, categoria effetto. Approssimazione di un adjustment layer Lumetri: temperatura calda (tinta arancio a fusione overlay), saturazione regolata, ombre virate verso un colore a scelta (blu, rosso o giallo) con tinta «lighten» e vignetta CC Vignette che scurisce i bordi. Tono vintage o gloomy; tutto entra in dissolvenza.

## 2. Obiettivo visivo
Lumetri con temperatura calda (circa 60), saturazione ridotta e ombre virate verso blu, rosso o giallo danno un tono vintage o gloomy; la vignetta scurisce i bordi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena con la saturazione già applicata, senza tinte né vignetta.
- Fine: Tinta calda, ombre colorate e vignetta ai valori scelti.

## 5. Riferimenti e provenienza
- Crispy Editing Style You Need. (bart-vfx) — https://www.youtube.com/watch?v=GlARDZv3ZAI&t=388s (6:28–6:53)
- How to actually edit in Documentary Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=PbBBClzQDUE&t=718s (11:58–12:41)
- I recreated Vox Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=hkuX84lHDa8&t=1337s (22:17–23:20)

In After Effects (dalla fonte):
- Livello di regolazione con Lumetri Color
- Temperatura piu calda
- Color wheels: aggiungere un po' di blu alle ombre
- Creare un adjustment layer chiamato color e applicare Lumetri Color.
- In Basic Correction, impostare Temperature a 60 e Saturation a 60.
- In Curves, alzare le alte luci.
- In Color Wheels, spostare le ombre verso il blu per contrastare il caldo.
- Livello di regolazione con CC Vignette, Amount a 235
- Livello di regolazione con Lumetri Color: Basic Correction, saturazione 120, temperatura 10
- Ruote colore: spostare le ombre verso rosso e giallo

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `scFondo` (shape, dentro `scena`)
- `scAlto` (text, dentro `scena`)
- `scTesto` (text, dentro `scena`)
- `scBasso` (text, dentro `scena`)
- `tintaCalda` (shape, dentro `scena`)
- `ombreColorate` (shape, dentro `scena`)
- `vignettaBordi` (shape, dentro `scena`)

## 7. Principio di animazione
Lumetri con temperatura calda (circa 60), saturazione ridotta e ombre virate verso blu, rosso o giallo danno un tono vintage o gloomy; la vignetta scurisce i bordi.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `tintaCalda.opacity`: t=`0` → `0`; t=`1` → `temperatura` (`easing`)
- `ombreColorate.opacity`: t=`0` → `0`; t=`1` → `forzaOmbre` (`easing`)
- `vignettaBordi.opacity`: t=`0` → `0`; t=`1` → `vignetta` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "WARM" | Testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing dell'ingresso del grade |
| `temperatura` | number | 10 | Temperatura (Lumetri, 0-50: ×0,02 = opacità della tinta calda) |
| `coloreCaldo` | color | "#ff9a3c" | Colore della tinta calda |
| `saturazione` | number | 120 | Saturazione (%) |
| `coloreOmbre` | color | "#07162e" | Colore delle ombre (blu, rosso scuro, giallo scuro) |
| `forzaOmbre` | number | 0.8 | Forza delle ombre colorate (0-1) |
| `vignetta` | number | 0.7 | Intensità vignetta (0-1; CC Vignette Amount 235 stimato) |
| `inizioVignetta` | number | 35 | Inizio vignetta (% centro-angolo) |
| `coloreChiaro` | color | "#d9c9a8" | Scena: colore chiaro |
| `coloreScuro` | color | "#40342a" | Scena: colore scuro |

## 13. Limitazioni tecniche
- Approssimazione con strumenti web di un Lumetri: la temperatura è una tinta arancio a fusione overlay (opacità = temperatura × 0,02, mappa stimata, non gradi Kelvin); le alte luci (Curves) non sono modellate a parte; la saturazione è un filtro CSS statico sulla scena.
- Le ombre virate sono una tinta «lighten» (alza i canali scuri verso il colore scelto: nelle zone scure vira, nelle chiare non agisce). Per rosso o giallo basta cambiare coloreOmbre.
- Valori del tutorial: temperatura 10 e saturazione 120 (variante gloomy), CC Vignette Amount 235; la variante vintage ha temperatura 60 e saturazione 60 (la spec arriva a 50: oltre, la tinta satura). L'intensità di vignetta, i colori e la scena dimostrativa sono stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `color-grade-caldo`, `color-grade-caldo--ombre-gialle`, `color-grade-caldo--ombre-rosse`, `color-grade-caldo--vintage`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/color-grade-caldo/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/color-grade-caldo/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/color-grade-caldo/previews/default/confronto.json)
- [confronto ombre-gialle](../library/techniques/color-grade-caldo/previews/ombre-gialle/confronto.json)
- [confronto ombre-rosse](../library/techniques/color-grade-caldo/previews/ombre-rosse/confronto.json)
- [confronto vintage](../library/techniques/color-grade-caldo/previews/vintage/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 3 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 4 casi × 5 fotogrammi per motore | SSIM minimo 0.9900 · 20 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/color-grade-caldo/previews/default/foglio.jpg) · [ombre-gialle](../library/techniques/color-grade-caldo/previews/ombre-gialle/foglio.jpg) · [ombre-rosse](../library/techniques/color-grade-caldo/previews/ombre-rosse/foglio.jpg) · [vintage](../library/techniques/color-grade-caldo/previews/vintage/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
