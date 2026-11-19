---
id: recipe-001
slug: titolo-maschera-stagger-uscita
name: Titolo con maschera, stagger e uscita
category: recipe
type: recipe
version: 1.0.0
status_remotion: validated
status_hyperframes: validated
techniques:
  - masked-text-reveal
  - character-stagger
keywords: [titolo, maschera, lettere, stagger, uscita, apertura, title, mask, letters, exit, opener]
updated: 2026-11-19
---
# Titolo con maschera, stagger e uscita

## Ricerca · titolo apertura maschera lettere stagger uscita ricetta · title opener mask letters exit recipe

Motion Recipe: combinazione documentata di tecniche già presenti. Non è una tecnica nuova.
Definizione eseguibile: [titolo-maschera-stagger-uscita.recipe.json](titolo-maschera-stagger-uscita.recipe.json).

## Tecniche coinvolte
### COMPOSED_OF
- [[masked-text-reveal]] (riga 1, «MOTION»)
- [[character-stagger]] (riga 2, «DESIGN»)

## Ordine, durata e sovrapposizioni
80 fotogrammi a 30 fps (2,67 s, fotogrammi 0-79), 1080×1920.
| Livello | Segmento | Fotogrammi | Parametri chiave |
|---|---|---|---|
| riga1 (y −110 px) | masked-text-reveal in | 0-23 | `expo.out` |
| riga2 (y +110 px) | character-stagger in | 10-31 | stagger 2 f, `power4.out` |
| — | tenuta | 32-61 | 1,0 s, entrambe le righe ferme |
| riga2 | character-stagger out | 62-75 | stagger 1 f, `power3.in`, verso l'alto |
| riga1 | masked-text-reveal out | 64-77 | `power3.in`, verso l'alto |

Ragioni:
- La riga 2 parte quando la riga 1 è al ~40% (sovrapposizione 30-50%, motion-doctrine).
- Le uscite sono il 42% più corte delle entrate.
- Entrambe le righe escono verso l'alto: una sola direzione nel taglio.
- L'uscita della riga 2 parte 2 fotogrammi prima, per una cascata inversa.

## Parametri condivisi
`canvas` (1080×1920, 30 fps), `background` della ricetta. I segmenti hanno `background: transparent`, e i due segmenti di uno stesso livello usano la stessa tecnica e lo stesso testo (lo controlla il validatore).

## Dipendenze
[[easing-curves]], [[masking]] (attraverso le tecniche).

## Limitazioni
- Tenuta di 1,0 s: sufficiente per due parole (0,5 s + 0,3 s a parola), ma non come riga finale di un film (≥ 2 s).
- Nessun audio: per un video va sincronizzata ai cue della voce (AGENTS.md).

## Implementazioni
- Remotion: `RecipeComposition` in [MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizione `recipe--titolo-maschera-stagger-uscita`.
- HyperFrames: `montaRicetta` in [gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs). Il progetto generato è in `build/hyperframes/recipe--titolo-maschera-stagger-uscita/`, con un clip per livello: spostare un clip nella timeline sposta i suoi segmenti.

## Test e validazione
| Controllo | Esito | Data |
|---|---|---|
| Validatore ricetta (fps, limiti, nessuna sovrapposizione sullo stesso livello) | superato | 2026-11-19 |
| 8 fotogrammi per motore (0, 8, 16, 23, 40, 66, 72, 79), SSIM ≥ 0,9968 | superato | 2026-11-19 |
| Render video (approvato da William, revisione v1) | Remotion: 80 fotogrammi, 30 fps, 2,667 s, conforme. HyperFrames: 80 fotogrammi, conforme al secondo render (il primo ne aveva 81 per un arrotondamento del generatore, corretto). SSIM tra i due MP4 ≥ 0,9928 | 2026-11-19 |

Video: `build/render/recipe-titolo-v1-remotion.mp4`, `build/render/recipe-titolo-v1-hyperframes.mp4`. Pacchetto di revisione: `../produzione/motion-knowledge-ricetta-revisione-v1/`.

Anteprima: [foglio.jpg](previews/titolo-maschera-stagger-uscita/foglio.jpg) (sopra Remotion, sotto HyperFrames).
