---
id: motion-016
slug: light-sweep-bordo
name: Light Sweep Bordo
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 15 video (voce di catalogo «light-sweep-bordo»)"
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
keywords: ["riflesso","luce","sul","bordo","contorno","light","sweep"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Light Sweep Bordo

## Ricerca · riflesso luce sul bordo contorno light sweep

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-016`, categoria effetto. Riflesso di luce solo sul contorno: una banda di luce attraversa il bordo di una barra o cornice, mentre l'interno resta spento (CC Light Sweep con Sweep Intensity 0 ed Edge Thickness alto). Il bordo ha un gradiente più largo del box e se ne sposta la posizione.

## 2. Obiettivo visivo
Con Sweep Intensity a 0 e Edge Thickness alto (circa 2) la luce illumina solo il contorno di barre, cornici, cerchi o bolle, come un riflesso rim. La direzione ruota nel tempo (espressione time*60 o time*100) o si duplica con +180 gradi per avere il riflesso anche sul lato opposto.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Bordo a riposo, banda di luce fuori dal box, interno spento.
- Fine: Banda di luce uscita dal lato opposto: bordo a riposo.

## 5. Riferimenti e provenienza
- Steal that one Animation and Save Hours of Editing | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=-YOQbrIcdKU&t=519s (8:39–9:42)
- Animation That Works for You Forever | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=5nX_ru8QBqA&t=382s (6:22–8:48)
- Your Edits Look Cheap? Let's fix it (bart-vfx) — https://www.youtube.com/watch?v=DTKFn7jA6_4&t=128s (2:08–2:51)
- Banger Animation Step by Step | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=EGbdyIUKCgk&t=946s (15:46–16:35)
- This animation opens Iman Gadzhi�s most popular video (bart-vfx) — https://www.youtube.com/watch?v=ERzbAhSttC4&t=171s (2:51–3:13)
- That UI Animation came out so SMOOTH (bart-vfx) — https://www.youtube.com/watch?v=F9NYRzG1pRs&t=27s (0:27–1:10)

In After Effects (dalla fonte):
- Fill della barra da solid a linear gradient, con tonalità rossastre sui due stop
- Light Sweep: da sharp a smooth, width aumentata, edge thickness 3, sweep intensity 0
- Keyframe di edge thickness a 0 e sul bounce, con il valore iniziale impostato sul frame del rimbalzo
- Motion blur attivo durante la verifica
- Frame: CC Light Sweep, Edge Thickness 2, Shape smooth, larghezza aumentata, colore preso dalla barra
- Barra: Light Reception su Cutout, width aumentato, centro sulla barra
- Bar loading: Edge Thickness 0, Sweep Intensity aumentata, intensità più forte alla fine
- Testo: Edge Thickness 1, Light Reception Cutout, centro nel mezzo del testo, sweep intensity e width aumentati
- Spunta: Track Matte su frame; colore bianco
- Copia del CC Light Sweep incollata sul livello della forma

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `cornice` (shape, dentro `frame`)

## 7. Principio di animazione
Con Sweep Intensity a 0 e Edge Thickness alto (circa 2) la luce illumina solo il contorno di barre, cornici, cerchi o bolle, come un riflesso rim. La direzione ruota nel tempo (espressione time*60 o time*100) o si duplica con +180 gradi per avere il riflesso anche sul lato opposto.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `cornice.bgPos`: t=`0` → `verso` (per opzione); t=`1` → `verso` (per opzione) (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power3.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing del passaggio |
| `verso` | enum | "sinistra-destra" | Verso del passaggio |
| `angolo` | number | 90 | Inclinazione della banda (°; 90 = verticale) |
| `spessore` | number | 5 | Spessore del bordo (px, Edge Thickness / stroke) |
| `bandaInizio` | number | 36 | Inizio della banda (% del gradiente, largo il triplo del box) |
| `bandaFine` | number | 64 | Fine della banda (%) |
| `larghezza` | number | 800 | Larghezza del box (px) |
| `altezza` | number | 260 | Altezza del box (px) |
| `raggio` | number | 48 | Raggio degli angoli (px) |
| `coloreBordo` | color | "#8a4a1c" | Colore del bordo a riposo |
| `luce` | color | "#ffd9b0" | Colore della luce |
| `riempimento` | color | "#1c1511" | Colore dell'interno (resta spento) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il gradiente è largo il 300% del box e sta solo sul bordo (background-clip border-box sotto un riempimento in padding-box): con background-position da 100% a 0% la banda lo attraversa; l'interno non si illumina (Sweep Intensity 0).
- Non espresso: la direzione che ruota nel tempo (espressione time*60 o time*100) e la copia a +180° per il riflesso sul lato opposto; qui l'inclinazione della banda è fissa.
- Non espresso: Edge Thickness animato a 0 sul rimbalzo e Light Reception sul testo (per il testo c'è light-sweep-text).
- Valori di Bart: spessore del bordo 5 (stroke_width), Shape smooth con larghezza aumentata, colore arancione. Banda 36-64%, box 800x260, raggio 48, interno e luce sono valori stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `light-sweep-bordo`, `light-sweep-bordo--destra-sinistra`, `light-sweep-bordo--pillola`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/light-sweep-bordo/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/light-sweep-bordo/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/light-sweep-bordo/previews/default/confronto.json)
- [confronto destra-sinistra](../library/techniques/light-sweep-bordo/previews/destra-sinistra/confronto.json)
- [confronto pillola](../library/techniques/light-sweep-bordo/previews/pillola/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (lotto 1 (20/11/2026): fogli guardati dopo la correzione dell'ordine dei livelli; light-sweep-bordo ha un bordo luminoso poco contrastato) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/light-sweep-bordo/previews/default/foglio.jpg) · [destra-sinistra](../library/techniques/light-sweep-bordo/previews/destra-sinistra/foglio.jpg) · [pillola](../library/techniques/light-sweep-bordo/previews/pillola/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
