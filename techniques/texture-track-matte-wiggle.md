---
id: motion-111
slug: texture-track-matte-wiggle
name: Texture come matte con wiggle a scatti
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «texture-track-matte-wiggle»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - posterize-time-scatti
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["texture","come","matte","con","wiggle","scatti","track"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Texture come matte con wiggle a scatti

## Ricerca · texture come matte con wiggle scatti track

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-111`, categoria effetto. Una texture grunge in Overlay è ritagliata dalla forma del testo (track matte) e salta a scatti dentro le lettere, come posterizeTime(5) + wiggle(3,150) sulla posizione della texture in After Effects: il testo resta fermo, la grana si muove e lo fa sembrare sporco e vivo. Senza immagine usa una texture grunge procedurale in CSS.

## 2. Obiettivo visivo
Una texture grunge in Overlay usa il testo o il soggetto come track matte e salta a scatti con wiggle e posterizeTime, dando un effetto sporco e vivo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Texture ferma in posizione centrale dentro le lettere.
- Fine: Texture saltata a una posizione diversa: a ogni passo (30/posterizeFps fotogrammi) cambia posizione, le lettere restano ferme.

## 5. Riferimenti e provenienza
- Master That Editing Style in 10 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=aa2G0AK_NEI&t=205s (3:25–4:14)
- Stop Making Flat Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=nLrhFft-lS8&t=304s (5:04–5:45)
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=x25TWuXAn1E&t=714s (11:54–12:58)

In After Effects (dalla fonte):
- Pre-componi il testo
- Trascina la texture (Crunch 340) sopra il testo e impostala come track matte
- Imposta la modalità del layer texture su Overlay
- Espressione: posterizeTime(6) e wiggle(4,150)
- Posizionare la texture sopra i livelli e scalarla leggermente.
- Impostare Track Matte sul testo e ricollegarla al livello di testo (il matte disattiva il livello, va riattivato).
- Usare la modalità Overlay e 100% di opacità.
- Per una texture leggera (ad esempio Heartlight), abbassare l'opacità a circa 20%.
- Texture grunge da Texture Labs sopra il soggetto, modalità di fusione Overlay, con Track Matte
- Riattivare il layer dopo il track matte

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `testoBase` (text, dentro `scena`)
- `testoTexture` (text, dentro `scena`)

## 7. Principio di animazione
Una texture grunge in Overlay usa il testo o il soggetto come track matte e salta a scatti con wiggle e posterizeTime, dando un effetto sporco e vivo.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29); movimento a scatti con `posterizeFps`.

## 9. Keyframe e trasformazioni
- `testoTexture.bgPos`: t=`0` → [`escursione`, `escursione`]; t=`0.1667` → [`escursione`, `escursione`]; t=`0.3333` → [`escursione`, `escursione`]; t=`0.5` → [`escursione`, `escursione`]; t=`0.6667` → [`escursione`, `escursione`]; t=`0.8333` → [`escursione`, `escursione`]; t=`1` → [`escursione`, `escursione`]

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "GRUNGE" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `immagine` | string | "" | Texture: file o URL (vuoto = grunge procedurale) |
| `modalita` | enum | "overlay" | Modalità di fusione della texture |
| `opacita` | number | 1 | Opacità della texture (1 = 100%, 0,2 per una texture leggera) |
| `posterizeFps` | number | 5 | Posterize Time (fps del salto; 0 = continuo) |
| `escursione` | number | 50 | Escursione della texture dentro le lettere (% della corsa) |
| `dimensioneTexture` | number | 180 | Scala della texture (%; >100 lascia spazio al movimento) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `color` | color | "#9a9a9a" | Colore del testo (sotto la texture) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Track matte = background-clip: text: la texture è visibile solo dentro le lettere, come il livello texture con il testo come matte.
- Il wiggle(3,150) di After Effects è casuale: qui è una sequenza fissa di 7 posizioni (non casuale, deterministica) campionata da posterizeFps. Approssimazione dichiarata: stessa sensazione di salto, non gli stessi valori.
- Valori di Bart: posterizeTime 5 (4-6 nelle fonti), wiggle frequenza 3-4, ampiezza 150 px (qui espressa come escursione % della texture ingrandita), Overlay al 100%, texture leggera al 20%.
- Nessuna texture reale inclusa (Crunch 340, Heartlight vengono da siti esterni): senza immagine è un grunge procedurale. Il testo di base è grigio perché Overlay su un colore troppo chiaro o scuro non si vede.
- Il matte è la forma del testo: un soggetto di forma libera non è modellato.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `texture-track-matte-wiggle`, `texture-track-matte-wiggle--leggera`, `texture-track-matte-wiggle--scatti-veloci`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/texture-track-matte-wiggle/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/texture-track-matte-wiggle/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[posterize-time-scatti]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/texture-track-matte-wiggle/previews/default/confronto.json)
- [confronto leggera](../library/techniques/texture-track-matte-wiggle/previews/leggera/confronto.json)
- [confronto scatti-veloci](../library/techniques/texture-track-matte-wiggle/previews/scatti-veloci/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9984 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/texture-track-matte-wiggle/previews/default/foglio.jpg) · [leggera](../library/techniques/texture-track-matte-wiggle/previews/leggera/foglio.jpg) · [scatti-veloci](../library/techniques/texture-track-matte-wiggle/previews/scatti-veloci/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
