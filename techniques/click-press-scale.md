---
id: motion-024
slug: click-press-scale
name: Pressione del click con scala
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 12 video (voce di catalogo «click-press-scale»)"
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
keywords: ["pressione","del","click","con","scala","press","scale"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Pressione del click con scala

## Ricerca · pressione del click con scala press scale

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-024`, categoria ui. Un cursore arriva sul pulsante (hover: scala 109, colore di hover), poi il click: il cursore e il pulsante scendono insieme per pochi fotogrammi (95 e 80) e risalgono; un anello di selezione risponde nello stesso istante e il colore passa da un valore intermedio.

## 2. Obiettivo visivo
Il cursore o il pulsante scende a scala 80-96% per 2-3 frame e risale (keyframe copiato), con easing; gli elementi collegati (cornice, tasto, selezione) rispondono nello stesso istante.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Pulsante a riposo a scala 1, colore base; cursore lontano (in basso a destra); anello nascosto.
- Fine: Pulsante in hover (scala e colore di hover), cursore fermo sul pulsante, anello svanito.

## 5. Riferimenti e provenienza
- Steal that one Animation and Save Hours of Editing | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=-YOQbrIcdKU&t=431s (7:11–7:57)
- How to make Viral SAAS Editing Style (bart-vfx) — https://www.youtube.com/watch?v=-vOouetMTno&t=762s (12:42–25:34)
- Your Edits Look CHEAP? Watch This | After Effects (bart-vfx) — https://www.youtube.com/watch?v=6NzEuOXCS10&t=1020s (17:00–18:47)
- Make Animated PC Menu (bart-vfx) — https://www.youtube.com/watch?v=BDXRuLqf1dk&t=298s (4:58–5:41)
- Banger Animation Step by Step | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=EGbdyIUKCgk&t=449s (7:29–7:53)
- Steal that Interactive UI Animation! (bart-vfx) — https://www.youtube.com/watch?v=PInsfrmov2s&t=414s (6:54–7:15)

In After Effects (dalla fonte):
- Keyframe di scala sul pointer nel momento della presa
- Secondo keyframe: scala a 80
- Selezionare i due keyframe, copiarli e incollarli più avanti, poi Keyframe Assistant > Time Reverse Keyframes
- Rendere il movimento più netto accorciando i tempi
- Round rectangle con stroke blu e roundness regolato, poi converti in Bezier path
- Freccia: due triangoli aperti (Shape > Mask path > deseleziona closed), duplicati con Ctrl+D e ruotati di 180 gradi
- Anchor point della freccia spostato di 5 e -5
- Hover: keyframe di fill color da colore base a colore hover e scala a 109
- Clic (circa 24:28): keyframe di scala ridotta sul pulsante e sul cursore, più cambio colore con un colore intermedio, poi easy ease
- Disegnare un rettangolo arrotondato con lo Round Rectangle Tool, riempirlo con il colore indicato e rinominarlo selection, posizionandolo sotto l'artista

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `bottone` (group, dentro `frame`)
- `pulsante` (shape, dentro `bottone`)
- `anello` (shape, dentro `pulsante`)
- `etichetta` (text, dentro `pulsante`)
- `cursore` (svg, dentro `frame`)
- `freccia` (path, dentro `cursore`)

## 7. Principio di animazione
Il cursore o il pulsante scende a scala 80-96% per 2-3 frame e risale (keyframe copiato), con easing; gli elementi collegati (cornice, tasto, selezione) rispondono nello stesso istante.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `cursore.translate`: t=`0` → [`320`, `420`]; t=`0.4` → [`0`, `0`] (`easingArrivo`); t=`1` → [`0`, `0`]
- `cursore.scale`: t=`0` → `1`; t=`0.62` → `1`; t=`0.72` → `scalaCursore` (`easingPressione`); t=`0.8` → `1` (`easingArrivo`); t=`1` → `1`
- `bottone.scale`: t=`0` → `1`; t=`0.3` → `1`; t=`0.42` → `scalaHover` (`easingPressione`); t=`0.62` → `scalaHover`; t=`0.72` → `scalaClick` (`easingPressione`); t=`0.8` → `scalaHover` (`easingArrivo`); t=`1` → `scalaHover`
- `pulsante.background`: t=`0` → `coloreBase`; t=`0.3` → `coloreBase`; t=`0.42` → `coloreHover` (`easingPressione`); t=`0.62` → `coloreHover`; t=`0.72` → `colorePressione` (`easingPressione`); t=`0.8` → `coloreHover` (`easingArrivo`); t=`1` → `coloreHover`
- `anello.opacity`: t=`0` → `0`; t=`0.62` → `0`; t=`0.72` → `1` (`easingPressione`); t=`0.95` → `0` (`power3.in`); t=`1` → `0`

## 10. Curve di easing
- `easingArrivo`: expo.out (alternative: power4.out, power3.out)
- `easingPressione`: power2.out (alternative: power3.out, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "CLICK" | Testo del pulsante |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `scalaHover` | number | 1.09 | Scala del pulsante in hover |
| `scalaClick` | number | 0.95 | Scala del pulsante durante il click |
| `scalaCursore` | number | 0.8 | Scala del cursore durante il click |
| `easingArrivo` | easing | "expo.out" | Easing dell'arrivo del cursore e del rilascio |
| `easingPressione` | easing | "power2.out" | Easing della discesa del click e dell'hover |
| `raggio` | number | 100 | Raggio degli angoli del pulsante (px) |
| `width` | number | 640 | Larghezza del pulsante (px) |
| `height` | number | 200 | Altezza del pulsante (px) |
| `coloreBase` | color | "#3b6cff" | Colore del pulsante |
| `coloreHover` | color | "#5a86ff" | Colore in hover |
| `colorePressione` | color | "#2a52d1" | Colore intermedio durante il click |
| `coloreAnello` | color | "#9db8ff" | Colore dell'anello di selezione |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 90 | Dimensione del testo (px) |
| `color` | color | "#ffffff" | Colore del testo |
| `background` | color | "#0f1220" | Sfondo |

## 13. Limitazioni tecniche
- Sequenza: arrivo del cursore (t 0-0,4), hover (0,3-0,42), pressione (0,62-0,7, circa 3 fotogrammi a 36), rilascio (0,72-0,8). Con durationInFrames diverso da 36 i tempi si scalano insieme.
- Valori del tutorial: scala di pressione 95 (80 per il cursore), scala di hover 109, cambio di colore intermedio durante il click, easy ease. Colori, tempi e posizione di partenza del cursore sono stimati.
- Il cursore è fisso a 650,1000 px (sopra il pulsante di default 640x200 al centro): se si cambiano larghezza e altezza del pulsante va riposizionato.
- L'anello di selezione sta dentro il pulsante e ne segue la scala: è l'elemento 'collegato' che risponde nello stesso istante.
- Time Reverse Keyframes non serve: il rilascio ha i propri keyframe di ritorno.
- Non modellate: la costruzione della freccia o dell'icona del microfono e della cartella dai singoli tutorial, il bordo del puntatore animato.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `click-press-scale`, `click-press-scale--pressione-netta`, `click-press-scale--verde`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/click-press-scale/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/click-press-scale/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/click-press-scale/previews/default/confronto.json)
- [confronto pressione-netta](../library/techniques/click-press-scale/previews/pressione-netta/confronto.json)
- [confronto verde](../library/techniques/click-press-scale/previews/verde/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/click-press-scale/previews/default/foglio.jpg) · [pressione-netta](../library/techniques/click-press-scale/previews/pressione-netta/foglio.jpg) · [verde](../library/techniques/click-press-scale/previews/verde/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
