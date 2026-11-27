---
id: motion-124
slug: outline-frame-shape
name: Outline Frame Shape
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «outline-frame-shape»)"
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
keywords: ["cornice","solo","contorno","outline","frame","shape"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Outline Frame Shape

## Ricerca · cornice solo contorno outline frame shape

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-124`, categoria forma. Cornice a rettangolo arrotondato solo contorno (opzionalmente tratteggiato, riempimento al 10%) dietro il titolo, più una seconda cornice ingrandita e quasi invisibile (5%) che dà profondità senza competere con il testo.

## 2. Obiettivo visivo
Un contorno sottile (anche tratteggiato, 5% di opacità o 3D dietro il testo) aggiunge profondità senza competere con il titolo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cornice e testo invisibili, cornice leggermente più piccola.
- Fine: Cornice tratteggiata al 100% con riempimento al 10%, cornice di profondità ingrandita al 5%, testo pieno.

## 5. Riferimenti e provenienza
- Steal This 3D Technique to SKYROCKET Engagement on Instagram (bart-vfx) — https://www.youtube.com/watch?v=LFlr05B9crM&t=236s (3:56–4:18)
- Creating From Scratch by BartVFX (bart-vfx) — https://www.youtube.com/watch?v=_X2sGlpk7a4&t=190s (3:10–3:52)
- Use that Viral Editing Trick for Instagram Reels (bart-vfx) — https://www.youtube.com/watch?v=cxLqNIKZnMU&t=21s (0:21–0:41)

In After Effects (dalla fonte):
- Duplicare il layer 'Shift', metterlo sotto e convertire lo stroke in blu
- Tasto P, allontanare e scalare
- Tasto T: opacita 5%, eventualmente un po' di piu
- Rounded rectangle con stroke attivo e fill disattivato; spessore ridotto
- Layer in 3D, scala aumentata
- Keyframe di opacita sul testo e Easy Ease
- Strumento rettangolo arrotondato; creare la cornice sotto il mento
- Fill e Stroke entrambi attivi, bianchi
- Properties > Fill: opacita 10%
- Stroke > Dashes: premere + e impostare il valore dei trattini a circa 60

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `eco` (shape, dentro `frame`)
- `cornice` (shape, dentro `frame`)
- `riempimento` (shape, dentro `cornice`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Un contorno sottile (anche tratteggiato, 5% di opacità o 3D dietro il testo) aggiunge profondità senza competere con il titolo.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `cornice.opacity`: t=`0` → `0`; t=`0.5` → `1` (`power2.out`); t=`1` → `1`
- `cornice.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `riempimento.opacity`: t=`0` → `opacitaFill`; t=`1` → `opacitaFill`
- `eco.opacity`: t=`0` → `0`; t=`0.6` → `opacitaEco` (`power2.out`); t=`1` → `opacitaEco`
- `eco.scale`: t=`0` → `1`; t=`1` → `scalaEco` (`easing`)
- `testo.opacity`: t=`0` → `0`; t=`0.5` → `1` (`power2.inOut`); t=`1` → `1`

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SHIFT" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `larghezza` | number | 860 | Larghezza cornice (px) |
| `altezza` | number | 380 | Altezza cornice (px) |
| `raggio` | number | 60 | Raggio angoli (px) |
| `spessore` | number | 6 | Spessore contorno (px) |
| `stile` | enum | "dashed" | Tratto del contorno |
| `coloreContorno` | color | "#ffffff" | Colore contorno |
| `coloreFill` | color | "#ffffff" | Colore riempimento |
| `opacitaFill` | number | 0.1 | Opacità riempimento (0-1) |
| `opacitaEco` | number | 0.05 | Opacità cornice di profondità (0-1) |
| `scalaEco` | number | 1.35 | Scala cornice di profondità |
| `scalaIniziale` | number | 0.92 | Scala iniziale |
| `easing` | easing | "expo.out" | Easing |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |
| `color` | color | "#ffffff" | Colore testo |
| `background` | color | "#101319" | Sfondo |

## 13. Limitazioni tecniche
- Valori dichiarati: contorno al 5% per l'eco, riempimento 10%, tratti ~60 (in CSS il tratteggio dashed ha lunghezza fissa dal browser, non regolabile).
- Il «3D» dietro il testo è reso con una seconda cornice ingrandita (scala 1,35, stimata): niente profondità Z reale.
- Spessore 6 px, raggio 60 px, dimensioni, easing e durata stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `outline-frame-shape`, `outline-frame-shape--eco-forte`, `outline-frame-shape--pieno-continuo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/outline-frame-shape/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/outline-frame-shape/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/outline-frame-shape/previews/default/confronto.json)
- [confronto eco-forte](../library/techniques/outline-frame-shape/previews/eco-forte/confronto.json)
- [confronto pieno-continuo](../library/techniques/outline-frame-shape/previews/pieno-continuo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9996 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/outline-frame-shape/previews/default/foglio.jpg) · [eco-forte](../library/techniques/outline-frame-shape/previews/eco-forte/foglio.jpg) · [pieno-continuo](../library/techniques/outline-frame-shape/previews/pieno-continuo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
