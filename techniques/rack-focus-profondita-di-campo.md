---
id: motion-219
slug: rack-focus-profondita-di-campo
name: Rack focus con profondità di campo
category: camera
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 12 video (voce di catalogo «rack-focus-profondita-di-campo»)"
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
keywords: ["rack","focus","con","profondità","campo","profondita","di"]
tags: [motion-design, after-effects-inspired, camera]
generated_by: genera-note
updated: 2026-11-27
---
# Rack focus con profondità di campo

## Ricerca · rack focus con profondità campo profondita di

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-219`, categoria camera. Con Depth of Field attivo il piano a fuoco è deciso dal Focus Distance e tutto il resto sfuma. Il Focus Distance è animato: il fuoco passa dallo sfondo al soggetto e infine al testo in primo piano. Approssimazione 2D: tre livelli (sfondo, soggetto, testo), ciascuno con blur animato proporzionale alla distanza dal piano a fuoco, più una lieve scala di avvicinamento.

## 2. Obiettivo visivo
Con Depth of Field attivo (Aperture 150-500) il piano a fuoco è deciso dal Focus Distance (rettangolo in Custom View): tutto il resto sfuma. Keyframando il Focus Distance il fuoco passa da sfondo a soggetto a testo o logo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Fuoco sullo sfondo: sfondo nitido, soggetto mezzo sfocato, testo molto sfocato.
- Fine: Fuoco sul testo: testo nitido, soggetto mezzo sfocato, sfondo molto sfocato.

## 5. Riferimenti e provenienza
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=3dCImrHBHD0&t=1724s (28:44–30:57)
- Creating 3D Scene from Scratch (bart-vfx) — https://www.youtube.com/watch?v=7uu3rbpD2vM&t=392s (6:32–6:53)
- My Techniques for Viral 3D Editing (bart-vfx) — https://www.youtube.com/watch?v=ADv2S5wsB54&t=43s (0:43–3:02)
- Slow It Down (3D Editing) (bart-vfx) — https://www.youtube.com/watch?v=H5rGPLmVjhs&t=312s (5:12–5:58)
- Steal This 3D Technique to SKYROCKET Engagement on Instagram (bart-vfx) — https://www.youtube.com/watch?v=LFlr05B9crM&t=279s (4:39–4:59)
- Steal My Editing Workflow (bart-vfx) — https://www.youtube.com/watch?v=ghKIjJfIGyo&t=627s (10:27–10:47)

In After Effects (dalla fonte):
- Camera options: attivare depth of field, qualità alta per il costo
- Vista custom 1 per posizionare il rettangolo di focus sul soggetto
- Keyframe di focus distance, poi spostarlo verso il testo nel momento in cui è visibile
- Aumentare l'aperture per sfocare il soggetto; keyframe su aperture per disattivarlo più avanti
- Tornare allo sfondo a metà animazione per mostrare entrambi
- Nelle opzioni della camera attivare Depth of Field
- Impostare Aperture a 500
- Spostare il triangolo di focus sul testo o sulla barra di ricerca
- Creare un keyframe di Focus Distance, spostarsi avanti e regolarlo finche' il testo e' a fuoco
- Camera Options > Depth of Field: attivare

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondo` (image, dentro `scena`)
- `griglia` (shape, dentro `scena`)
- `soggetto` (image, dentro `scena`)
- `testo` (text, dentro `scena`)

## 7. Principio di animazione
Con Depth of Field attivo (Aperture 150-500) il piano a fuoco è deciso dal Focus Distance (rettangolo in Custom View): tutto il resto sfuma. Keyframando il Focus Distance il fuoco passa da sfondo a soggetto a testo o logo.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `sfondo.blur`: t=`0` → `0`; t=`0.5` → `sfocatura` (`easing`); t=`1` → `sfocatura` (`easing`)
- `griglia.blur`: t=`0` → `0`; t=`0.5` → `sfocatura` (`easing`); t=`1` → `sfocatura` (`easing`)
- `soggetto.blur`: t=`0` → `sfocatura`; t=`0.5` → `0` (`easing`); t=`1` → `sfocatura` (`easing`)
- `testo.blur`: t=`0` → `sfocatura`; t=`0.5` → `sfocatura` (`easing`); t=`1` → `0` (`easing`)
- `sfondo.scale`: t=`0` → `1`; t=`1` → `scalaFinale` (`easing`)
- `soggetto.scale`: t=`0` → `1`; t=`1` → `scalaFinale` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FOCUS" | Testo |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `immagine` | string | "" | Sfondo: file o URL (vuoto = gradiente) |
| `soggetto` | string | "" | Soggetto: file o URL (vuoto = sagoma a gradiente) |
| `sfocatura` | number | 20 | Sfocatura massima fuori fuoco (px; Aperture 200-250 ≈ 20 px) |
| `scalaFinale` | number | 1.06 | Scala finale di sfondo e soggetto (1 = fermo) |
| `easing` | easing | "power2.inOut" | Easing del passaggio di fuoco |

## 13. Limitazioni tecniche
- Approssimazione 2D della profondità di campo 3D: tre piani a distanza 0 (sfondo), 1 (soggetto) e 2 (testo); il blur di ogni piano = sfocatura × |distanza dal fuoco| / 2. Il fuoco attraversa i piani a t = 0, 0,5 e 1. Nessun bokeh né sfocatura continua per profondità.
- Aperture di After Effects → px: 200-250 (valori tipici di Bart) ≈ 20 px a questa scala, stimato; i valori 350-570 visti in altri video corrispondono a 30-50 px, il 75 finale a ~7 px. Parametro «sfocatura».
- Il livello a fuoco resta a blur 0; il passaggio usa lo stesso easing sui due segmenti (power2.inOut, camera e riempimenti).
- Soggetto e sfondo: senza file mostrano una sagoma e un gradiente con griglia verticale (serve a rendere visibile la sfocatura). Con «immagine» e «soggetto» si usano le immagini reali.
- Il Focus Distance sul grafico (picco a sinistra) non è modellato oltre l'easing; la qualità alta del rendering non esiste in HTML.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `rack-focus-profondita-di-campo`, `rack-focus-profondita-di-campo--fermo`, `rack-focus-profondita-di-campo--fuoco-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/rack-focus-profondita-di-campo/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/rack-focus-profondita-di-campo/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/rack-focus-profondita-di-campo/previews/default/confronto.json)
- [confronto fermo](../library/techniques/rack-focus-profondita-di-campo/previews/fermo/confronto.json)
- [confronto fuoco-forte](../library/techniques/rack-focus-profondita-di-campo/previews/fuoco-forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9951 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/rack-focus-profondita-di-campo/previews/default/foglio.jpg) · [fermo](../library/techniques/rack-focus-profondita-di-campo/previews/fermo/foglio.jpg) · [fuoco-forte](../library/techniques/rack-focus-profondita-di-campo/previews/fuoco-forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
