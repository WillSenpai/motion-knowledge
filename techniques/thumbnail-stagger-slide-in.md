---
id: motion-155
slug: thumbnail-stagger-slide-in
name: Miniature che salgono in cascata
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «thumbnail-stagger-slide-in»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["miniature","che","salgono","cascata","thumbnail","stagger","slide","in"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Miniature che salgono in cascata

## Ricerca · miniature che salgono cascata thumbnail stagger slide in

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-155`, categoria ui. Tre miniature arrotondate salgono dal basso dentro un frame che le ritaglia: posizione con curva a picco (partenza veloce, arresto lungo), opacità da 0 e keyframe sfasati miniatura per miniatura (Ctrl+Alt in After Effects), così lo scorrimento respira.

## 2. Obiettivo visivo
Più miniature arrotondate salgono dal basso con opacità da 0 e keyframe sfasati (Ctrl+Alt) con curva a picco a sinistra, mascherate dal frame.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Frame vuoto: le miniature sono sotto il bordo inferiore, trasparenti e ritagliate.
- Fine: Tre miniature affiancate al centro del frame.

## 5. Riferimenti e provenienza
- I made a FAKE APPLE AD for Severance and showed you how (bart-vfx) — https://www.youtube.com/watch?v=OGGCp4Q6S6Q&t=394s (6:34–8:06)
- Watch Me Edit with New After Effects BETA (much faster) (bart-vfx) — https://www.youtube.com/watch?v=_x-8yElZwkY&t=698s (11:38–12:40)

In After Effects (dalla fonte):
- Posizionare le miniature precomposte (thumbnail) e ridurne la scala con S.
- Selezionare tutte le miniature, premere P e creare un keyframe di posizione con il movimento dal basso.
- Selezionare i keyframe, F9, e creare un picco a sinistra nel Graph Editor.
- Sfalsare i keyframe per dare respiro allo scorrimento.
- Impostare il Track Matte delle miniature sul frame e riattivare la visibilità.
- Keyframe di posizione su tutte le miniature (Alt+Shift+P), spostate in basso
- F9 e Graph Editor con picco a sinistra, poi comprimere
- Keyframe di opacita sulle miniature
- Selezionare la prima e la terza, Ctrl+Alt per sfasare

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `finestra` (shape, dentro `frame`)
- `miniatura1` (image, dentro `finestra`)
- `miniatura2` (image, dentro `finestra`)
- `miniatura3` (image, dentro `finestra`)

## 7. Principio di animazione
Più miniature arrotondate salgono dal basso con opacità da 0 e keyframe sfasati (Ctrl+Alt) con curva a picco a sinistra, mascherate dal frame.

## 8. Scomposizione temporale
Default: 48 fotogrammi a 30 fps (0-47).

## 9. Keyframe e trasformazioni
- `miniatura1.translate`: t=`0` → [`0`, `distanza`]; t=`1` → [`0`, `0`] (`easing`)
- `miniatura1.opacity`: t=`0` → `0`; t=`sfasamento` → `1` (`power2.out`)
- `miniatura2.translate`: t=`0` → [`0`, `distanza`]; t=`sfasamento` → [`0`, `distanza`]; t=`1` → [`0`, `0`] (`easing`)
- `miniatura2.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`)
- `miniatura3.translate`: t=`0` → [`0`, `distanza`]; t=`sfasamento` → [`0`, `distanza`]; t=`1` → [`0`, `0`] (`easing`)
- `miniatura3.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 48 | Durata (fotogrammi) |
| `distanza` | number | 620 | Distanza di partenza dal basso (px) |
| `sfasamento` | number | 0.1 | Sfasamento tra le miniature (frazione della durata) |
| `easing` | easing | "expo.out" | Easing della salita |
| `larghezzaFinestra` | number | 980 | Larghezza del frame di ritaglio (px) |
| `altezzaFinestra` | number | 560 | Altezza del frame di ritaglio (px) |
| `raggioFinestra` | number | 48 | Raggio del frame (px) |
| `larghezzaMiniatura` | number | 270 | Larghezza miniatura (px) |
| `altezzaMiniatura` | number | 420 | Altezza miniatura (px) |
| `raggio` | number | 36 | Raggio delle miniature (px) |
| `gap` | number | 32 | Spazio tra le miniature (px) |
| `immagine1` | string | "" | Miniatura 1 (URL o file; vuoto = gradiente) |
| `immagine2` | string | "" | Miniatura 2 (URL o file; vuoto = gradiente) |
| `immagine3` | string | "" | Miniatura 3 (URL o file; vuoto = gradiente) |
| `coloreFinestra` | color | "rgba(255,255,255,0.07)" | Colore del frame |
| `background` | color | "#0e1118" | Sfondo |

## 13. Limitazioni tecniche
- Il tutorial non dà valori: distanza, sfasamento, dimensioni, raggi e colori sono stime.
- Il Track Matte sul frame è un overflow hidden del frame (rettangolo arrotondato).
- Senza immagini mostra tre gradienti segnaposto.
- La distanza deve superare metà dell'altezza del frame più metà della miniatura, altrimenti la miniatura è visibile alla partenza.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `thumbnail-stagger-slide-in`, `thumbnail-stagger-slide-in--cascata-lenta`, `thumbnail-stagger-slide-in--miniature-larghe`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/thumbnail-stagger-slide-in/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/thumbnail-stagger-slide-in/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto cascata-lenta](../library/techniques/thumbnail-stagger-slide-in/previews/cascata-lenta/confronto.json)
- [confronto default](../library/techniques/thumbnail-stagger-slide-in/previews/default/confronto.json)
- [confronto miniature-larghe](../library/techniques/thumbnail-stagger-slide-in/previews/miniature-larghe/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9992 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [cascata-lenta](../library/techniques/thumbnail-stagger-slide-in/previews/cascata-lenta/foglio.jpg) · [default](../library/techniques/thumbnail-stagger-slide-in/previews/default/foglio.jpg) · [miniature-larghe](../library/techniques/thumbnail-stagger-slide-in/previews/miniature-larghe/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
