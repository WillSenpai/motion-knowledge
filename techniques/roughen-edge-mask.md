---
id: motion-121
slug: roughen-edge-mask
name: Bordo strappato con Roughen Edges
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «roughen-edge-mask»)"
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
keywords: ["bordo","strappato","con","roughen","edges","edge","mask"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Bordo strappato con Roughen Edges

## Ricerca · bordo strappato con roughen edges edge mask

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-121`, categoria effetto. Due fogli di carta con bordo a punte, sfilacciato da un filtro di displacement (Roughen Edges: Border e Complexity), come carta strappata. Il secondo foglio è ruotato di 180° e ha un profilo diverso; i due fogli, inizialmente sovrapposti sul titolo, si allontanano con curva a picco e lo rivelano.

## 2. Obiettivo visivo
Una maschera a punte disegnata con la penna riceve Roughen Edges (Border 45-70, Complexity 10) per bordi sfilacciati, come carta strappata; il path può animarsi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: I due fogli coprono il quadro e nascondono il titolo.
- Fine: I fogli sono usciti sopra e sotto; il titolo è visibile.

## 5. Riferimenti e provenienza
- Steal that Viral 3D Editing Technique (bart-vfx) — https://www.youtube.com/watch?v=490urb9DaxU&t=41s (0:41–1:24)
- Documentary Editing + 3D is Insane! | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=ACz18GHdbjI&t=490s (8:10–9:13)
- Use these Effects to create Banger Animations (bart-vfx) — https://www.youtube.com/watch?v=BcqgBZDSzKQ&t=127s (2:07–2:49)

In After Effects (dalla fonte):
- Solid bianco rinominato paper 1, maschera disegnata con pen tool con punte casuali
- Rough Edges: border 60, poi scala aumentata per correggere gli errori e complexity 10
- Duplicare in paper 2 con rotazione 180 gradi; modificare la maschera per renderlo diverso dall'altro lato
- Collegare la posizione dei due fogli con pick whip
- Precomporre il livello editor e creare con la penna una maschera non circolare
- Applicare Roughen Edges, impostare Border a 70 e aumentare Complexity
- Creare un keyframe del mask path con M e spostarlo nel punto del reveal
- Allargare la maschera con Ctrl+Shift per il reveal e applicare F9 con curva a picco a sinistra nel Graph Editor
- Scalare il livello di sfondo alle dimensioni della composizione e disegnare con la penna una maschera a punte, aggiungendo punti invece di estenderli
- Applicare Roughened Edges con Border a 45 e Complexity a 10

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `titolo` (text, dentro `frame`)
- `carta1` (svg, dentro `frame`)
- `sagoma1` (path, dentro `carta1`)
- `carta2` (svg, dentro `frame`)
- `sagoma2` (path, dentro `carta2`)

## 7. Principio di animazione
Una maschera a punte disegnata con la penna riceve Roughen Edges (Border 45-70, Complexity 10) per bordi sfilacciati, come carta strappata; il path può animarsi.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `fx.displaceScale`: t=`0` → `intensita`; t=`1` → `intensita`
- `fx.baseFrequency`: t=`0` → `complessita`; t=`1` → `complessita`
- `carta2.rotate`: t=`0` → `180`; t=`1` → `180`
- `carta1.translate`: t=`0` → [`0`, `0`]; t=`attesa` → [`0`, `0`]; t=`1` → [`0`, `distanza`] (`easing`)
- `carta2.translate`: t=`0` → [`0`, `0`]; t=`attesa` → [`0`, `0`]; t=`1` → [`0`, `distanza`] (`easing`)

## 10. Curve di easing
- `easing`: power3.inOut (alternative: power4.out, expo.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "STRAPPO" | Testo rivelato |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `distanza` | number | 1100 | Spostamento dei fogli (px) |
| `attesa` | number | 0.15 | Attesa prima dell'apertura (frazione) |
| `intensita` | number | 24 | Border: ampiezza dello sfilacciamento (px; Bart 45-70 in After Effects) |
| `complessita` | number | 10 | Complexity (Bart: 10) |
| `easing` | easing | "power3.inOut" | Easing (picco al centro) |
| `coloreCarta` | color | "#b9ae96" | Colore della carta (già scurita: Exposure -4,5) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `background` | color | "#101014" | Sfondo |

## 13. Limitazioni tecniche
- La maschera a punte disegnata con la penna non è una vera maschera: è un tracciato SVG poligonale (punte fisse nei dati) riempito di colore. Il Mask Path animato non è modellato: il reveal sposta i fogli interi.
- Roughen Edges (Border 45-70, Complexity 10) è reso con il filtro di displacement di rough-edges-mano: Border → ampiezza in px (stima 24), Complexity → frequenza del rumore (complessità × 0,004). Non è l'algoritmo esatto di After Effects.
- Exposure -4,5 non è modellato come effetto: la carta è già scurita nel colore di default.
- Il collegamento della posizione dei due fogli con pick whip è reso con due spostamenti speculari. Colori, profili e testo sono stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `roughen-edge-mask`, `roughen-edge-mask--bordo-forte`, `roughen-edge-mask--carta-chiara`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/roughen-edge-mask/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/roughen-edge-mask/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto bordo-forte](../library/techniques/roughen-edge-mask/previews/bordo-forte/confronto.json)
- [confronto carta-chiara](../library/techniques/roughen-edge-mask/previews/carta-chiara/confronto.json)
- [confronto default](../library/techniques/roughen-edge-mask/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9969 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [bordo-forte](../library/techniques/roughen-edge-mask/previews/bordo-forte/foglio.jpg) · [carta-chiara](../library/techniques/roughen-edge-mask/previews/carta-chiara/foglio.jpg) · [default](../library/techniques/roughen-edge-mask/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
