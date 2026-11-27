---
id: motion-046
slug: ombra-interna
name: Ombra interna e vignetta di forma
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 7 video (voce di catalogo «ombra-interna»)"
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
keywords: ["ombra","interna","vignetta","forma"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Ombra interna e vignetta di forma

## Ricerca · ombra interna vignetta forma

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-046`, categoria forma. Layer style Inner Shadow: con distanza 0 e size alta una vignetta interna scurisce i bordi di una forma e la fa sembrare incavata; con una distanza si sceglie il lato da cui cade l'ombra. L'opacità animata fa comparire l'effetto.

## 2. Obiettivo visivo
Layer style Inner Shadow con distanza 0 e size aumentata crea una vignetta interna o un bordo in ombra, rendendo la forma incavata. Con la distanza si sceglie il lato; l'opacità keyframata la fa comparire e sparire.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Pannello piatto, senza ombra.
- Fine: Pannello con ombra interna: vignetta lungo i bordi (o da un lato se la distanza non è 0).

## 5. Riferimenti e provenienza
- Make Animated PC Menu (bart-vfx) — https://www.youtube.com/watch?v=BDXRuLqf1dk&t=0s (0:00–0:59)
- Turn Anything Into Eye-Catching Asset (bart-vfx) — https://www.youtube.com/watch?v=OpCXGcGm9Ww&t=136s (2:16–2:16)
- Complex 3D Edit Made Easy (bart-vfx) — https://www.youtube.com/watch?v=ZdTzeKZKWKI&t=320s (5:20–5:41)
- Draw Attention with that Text Animation (bart-vfx) — https://www.youtube.com/watch?v=ZnvVvjPYshs&t=107s (1:47–1:47)
- Steal My Editing Workflow (bart-vfx) — https://www.youtube.com/watch?v=ghKIjJfIGyo&t=688s (11:28–11:48)
- This animation is not for beginners (bart-vfx) — https://www.youtube.com/watch?v=hrMDzK2v2bA&t=954s (15:54–16:14)

In After Effects (dalla fonte):
- Tasto destro sul livello > Layer Styles > Inner Shadow
- Per effetto vignetta: Distance = 0, poi aumentare Size
- Per ombra solo da sinistra: Distance = 2.5
- Aggiungere un secondo colore, ad esempio grigio
- Layer Styles > Inner Shadow sullo screenshot
- Distance 0, Size aumentata
- Layer Styles > Inner Shadow sul solido: Opacity 100 percento, distanza ridotta, dimensione aumentata
- Clic destro sul layer 'line' > Layer Styles > Inner Shadow
- Distance a 0, Size aumentata
- Effetto Inner Shadow applicato ai blocchi

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `pannello` (shape, dentro `frame`)
- `testo` (text, dentro `pannello`)
- `ombraInterna` (shape, dentro `pannello`)

## 7. Principio di animazione
Layer style Inner Shadow con distanza 0 e size aumentata crea una vignetta interna o un bordo in ombra, rendendo la forma incavata. Con la distanza si sceglie il lato; l'opacità keyframata la fa comparire e sparire.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `ombraInterna.opacity`: t=`0` → `0`; t=`1` → `opacita` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "INNER" | Testo nel pannello |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing dell'opacità |
| `opacita` | number | 100 | Opacità dell'ombra (%) |
| `size` | number | 75 | Size (sfocatura, px) |
| `spread` | number | 0 | Choke (espansione, px) |
| `distanzaX` | number | 0 | Distanza X (px) |
| `distanzaY` | number | 0 | Distanza Y (px) |
| `coloreOmbra` | color | "#000000" | Colore dell'ombra |
| `larghezza` | number | 800 | Larghezza (px) |
| `altezza` | number | 520 | Altezza (px) |
| `raggio` | number | 60 | Angoli arrotondati (px) |
| `colorePannello` | color | "#d9d4c8" | Colore del pannello |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `color` | color | "#2a2430" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Inner Shadow = box-shadow inset su un livello trasparente sopra il pannello (stessi angoli), con opacità animata. Il testo sta sotto l'ombra, come in After Effects.
- Valori di Bart: distanza 0 per la vignetta, 2,5 per l'ombra solo da un lato, opacità 100%, size 75 (detto «ok, da verificare»). La size di After Effects e la sfocatura CSS in px non coincidono: 1:1 stimato.
- La distanza di Bart ha un angolo (luce da sinistra): qui sono due parametri X e Y. 2,5 con size 75 è quasi invisibile: per un'ombra netta da un lato aumentare la distanza.
- Dimensioni del pannello, colori e testo sono dimostrativi (stimati). Il colore secondario grigio citato nella fonte è coloreOmbra.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `ombra-interna`, `ombra-interna--grigia-debole`, `ombra-interna--laterale`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/ombra-interna/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/ombra-interna/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/ombra-interna/previews/default/confronto.json)
- [confronto grigia-debole](../library/techniques/ombra-interna/previews/grigia-debole/confronto.json)
- [confronto laterale](../library/techniques/ombra-interna/previews/laterale/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9982 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/ombra-interna/previews/default/foglio.jpg) · [grigia-debole](../library/techniques/ombra-interna/previews/grigia-debole/foglio.jpg) · [laterale](../library/techniques/ombra-interna/previews/laterale/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
