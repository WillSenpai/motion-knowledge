---
id: motion-198
slug: glow-circle-flash
name: Cerchio con glow che esplode
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «glow-circle-flash»)"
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
keywords: ["cerchio","con","glow","che","esplode","circle","flash"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Cerchio con glow che esplode

## Ricerca · cerchio con glow che esplode circle flash

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-198`, categoria effetto. Un cerchio con Optical Glow si espande in scala dietro il logo e si dissolve (Amount del glow fino a 0); un adjustment layer di un solo fotogramma con Invert aggiunge un flash bianco-nero all'impatto e il logo riceve un piccolo colpo di scala (115).

## 2. Obiettivo visivo
Un cerchio con Optical Glow (Alpha Channel su Extend) si espande in scala dietro i loghi e si dissolve; un adjustment layer di un frame con Invert aggiunge un flash bianco-nero per dare forza all'impatto.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Flash invertito sul fotogramma 0; cerchio piccolo con glow pieno, logo ingrandito al 115%.
- Fine: Cerchio grande, dissolto, glow a 0; logo a scala 1.

## 5. Riferimenti e provenienza
- How I Edited 3D Smooth Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=8GgQYioIewc&t=794s (13:14–14:17)

In After Effects (dalla fonte):
- Creare un cerchio con lo Ellipse Tool, con riempimento attivo e tratto disattivato
- Applicare Optical Glow, impostare Alpha Channel su Extend e regolare Amount e Size
- Portare la scala dello shake a 115
- Creare un livello di regolazione di un frame con effetto Invert
- Keyframe di Amount sull'Optical Glow e decrescerlo fino a 0 per la dissolvenza

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `cerchio` (shape, dentro `scena`)
- `logo` (text, dentro `scena`)
- `inversione` (shape, dentro `frame`)

## 7. Principio di animazione
Un cerchio con Optical Glow (Alpha Channel su Extend) si espande in scala dietro i loghi e si dissolve; un adjustment layer di un frame con Invert aggiunge un flash bianco-nero per dare forza all'impatto.

## 8. Scomposizione temporale
Default: 24 fotogrammi a 30 fps (0-23).

## 9. Keyframe e trasformazioni
- `cerchio.scale`: t=`0` → `0.2`; t=`1` → `scalaFinale` (`easing`)
- `cerchio.opacity`: t=`0` → `1`; t=`0.3` → `1`; t=`1` → `0` (`power3.in`)
- `cerchio.shadow`: t=`0` → [`0`, `0`, `raggio`, `intensita`]; t=`1` → [`0`, `0`, `raggio`, `0`] (`power3.in`)
- `logo.scale`: t=`0` → `scalaColpo`; t=`0.5` → `1` (`power2.out`)
- `inversione.opacity`: t=`0` → `mescola`; t=`0.0435` → `0` (`power3.in`); t=`1` → `0`

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LOGO" | Testo del logo |
| `durationInFrames` | integer | 24 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing dell'espansione |
| `diametro` | number | 380 | Diametro del cerchio (px) |
| `scalaFinale` | number | 2.6 | Scala finale del cerchio |
| `raggio` | number | 120 | Raggio del glow (px) |
| `intensita` | number | 0.9 | Intensità del glow (Amount, 0-1) |
| `scalaColpo` | number | 115 | Scala del logo al colpo (%) |
| `mescola` | number | 1 | Flash Invert (0-1) |
| `coloreCerchio` | color | "#ffffff" | Colore del cerchio |
| `coloreGlow` | color | "#7ad1ff" | Colore del glow |
| `color` | color | "#f4efe6" | Colore del logo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Valore da Bart: scala dello shake 115 (qui il colpo di scala del logo). Il resto (diametro, scala finale, raggio e intensità del glow, colori) è stimato.
- Optical Glow con Alpha Channel su Extend è un drop-shadow a offset 0 sul cerchio; il decrescere di Amount fino a 0 è la traccia shadow.
- Il flash Invert di un solo fotogramma è un riquadro bianco in fusione difference con opacità piena al fotogramma 0 (t di un fotogramma = 1/(durata-1), calibrato su 24 fotogrammi: 0,0435).
- Lo shake del logo non è modellato, solo il colpo di scala.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `glow-circle-flash`, `glow-circle-flash--ambra`, `glow-circle-flash--lungo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/glow-circle-flash/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/glow-circle-flash/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto ambra](../library/techniques/glow-circle-flash/previews/ambra/confronto.json)
- [confronto default](../library/techniques/glow-circle-flash/previews/default/confronto.json)
- [confronto lungo](../library/techniques/glow-circle-flash/previews/lungo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9942 · 2 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): motori coerenti) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [ambra](../library/techniques/glow-circle-flash/previews/ambra/foglio.jpg) · [default](../library/techniques/glow-circle-flash/previews/default/foglio.jpg) · [lungo](../library/techniques/glow-circle-flash/previews/lungo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
