---
id: motion-035
slug: contenuto-track-matte-frame
name: Contenuto Track Matte Frame
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 8 video (voce di catalogo «contenuto-track-matte-frame»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["contenuto","mascherato","frame","track","matte"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Contenuto Track Matte Frame

## Ricerca · contenuto mascherato frame track matte

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-035`, categoria ui. Il frame funziona da track matte: logo, testo o barre restano visibili solo dentro la sagoma, mentre il frame entra in dissolvenza e il contenuto scorre da fuori. Come un layer con Track Matte (Alpha) sul frame, con il frame che sfuma in opacità.

## 2. Obiettivo visivo
Il frame o la forma funziona da track matte (anche invertito o luma): barre, logo, foglio sfocato o numero restano visibili solo dentro la sagoma, mentre il frame entra o sfuma in opacità. Permette effetti a due livelli come il logo che passa dentro e fuori da un contenitore.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Frame invisibile; il contenuto è fuori dalla sagoma.
- Fine: Frame pieno con il contenuto al centro, tagliato dai bordi della sagoma.

## 5. Riferimenti e provenienza
- Master Viral Apple Motion Graphics in 20 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=2qYGJ_xTGiQ&t=895s (14:55–15:17)
- Animation That Works for You Forever | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=5nX_ru8QBqA&t=171s (2:51–3:18)
- I created Apple Style Simple Animation (bart-vfx) — https://www.youtube.com/watch?v=8FdBtDnKlkg&t=142s (2:22–3:04)
- Create Once. Reuse Forever. Folder Template for AE Projects (bart-vfx) — https://www.youtube.com/watch?v=8n2GSK9ZZLk&t=194s (3:14–3:48)
- How to Animate IPhone Calendar (bart-vfx) — https://www.youtube.com/watch?v=BVfJAGPIvG0&t=532s (8:52–9:14)
- How to Smoothly Slide Out Assets (bart-vfx) — https://www.youtube.com/watch?v=N1Eu8GK40R8&t=194s (3:14–3:58)

In After Effects (dalla fonte):
- Keyframe di opacity sul frame a 0% insieme ai primi keyframe
- Easy ease sui keyframe di fade
- Track matte impostato sul frame per i layer del testo e della barra
- Frame riabilitato perché il track matte lo disattiva automaticamente
- Keyframe di Position del frame con movimento da sinistra
- Intro graph: picco a sinistra nel Graph Editor
- Modalità Track Matte: frame come matte per le due barre
- Visibilità riattivata sul frame perché il track matte la disattiva
- Duplicare la forma del cerchio, rinominarla 'shape cover' e ingrandirla leggermente
- Modes del livello logo: Track Matte impostato su 'shape cover'

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `sagoma` (shape, dentro `frame`)
- `fondo` (shape, dentro `sagoma`)
- `contenuto` (text, dentro `sagoma`)
- `bordo` (shape, dentro `sagoma`)

## 7. Principio di animazione
Il frame o la forma funziona da track matte (anche invertito o luma): barre, logo, foglio sfocato o numero restano visibili solo dentro la sagoma, mentre il frame entra o sfuma in opacità. Permette effetti a due livelli come il logo che passa dentro e fuori da un contenitore.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `sagoma.opacity`: t=`0` → `0`; t=`0.25` → `1` (`power2.out`)
- `contenuto.translate`: t=`0` → `distanza`; t=`0.1` → `distanza`; t=`1` → [`0`, `0`] (`easing`)
- `bordo.opacity`: t=`0` → `0`; t=`0.25` → `opacitaBordo` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LOGO" | Testo (il contenuto che scorre dentro il frame) |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `direzione` | enum | "right" | Direzione del movimento (right = entra da sinistra) |
| `distanza` | number | 900 | Distanza di partenza del contenuto (px) |
| `easing` | easing | "expo.out" | Easing di ingresso del contenuto |
| `larghezza` | number | 700 | Larghezza del frame (px) |
| `altezza` | number | 420 | Altezza del frame (px) |
| `raggio` | number | 48 | Raggio degli angoli (px) |
| `coloreFondo` | color | "#1d2a3d" | Colore di fondo del frame |
| `opacitaBordo` | number | 0 | Opacità finale del bordo del frame (0 = invisibile, resta solo la sagoma) |
| `coloreBordo` | color | "#d97757" | Colore del bordo |
| `spessoreBordo` | number | 8 | Spessore del bordo (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 260 | Dimensione del testo (px, oltre la larghezza per vedere il taglio) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il matte è la sagoma stessa (overflow hidden con angoli arrotondati): quello che esce dal rettangolo non si vede. È un matte alfa rettangolare o arrotondato; una sagoma libera non è disponibile (con raggio pari a metà lato diventa un cerchio).
- Il matte Luma (logo che passa dentro e fuori da un cerchio) e il matte invertito non sono modellati.
- Nei tutorial il frame viene disattivato dal track matte (opacità finale 0): qui il bordo parte invisibile e l'opacità finale è un parametro (default 0; restano la sagoma e il fondo).
- Valori stimati: dimensioni del frame, distanza, durata e colori. Gaussian Blur 5-10 sul foglio sfocato non è modellato.
- fondo ha zIndex -1 dentro la sagoma (isolation isolate): un elemento position:absolute coprirebbe il testo.
- Direzione: come nelle altre spec, right = il contenuto si muove verso destra (parte da sinistra).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `contenuto-track-matte-frame`, `contenuto-track-matte-frame--cerchio`, `contenuto-track-matte-frame--dal-basso-con-bordo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/contenuto-track-matte-frame/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/contenuto-track-matte-frame/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto cerchio](../library/techniques/contenuto-track-matte-frame/previews/cerchio/confronto.json)
- [confronto dal-basso-con-bordo](../library/techniques/contenuto-track-matte-frame/previews/dal-basso-con-bordo/confronto.json)
- [confronto default](../library/techniques/contenuto-track-matte-frame/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9969 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (lotto 4 (20/11/2026): fogli dei 6 default e dell'uscita guardati, identici nei due motori; l'uscita finisce vuota per costruzione) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [cerchio](../library/techniques/contenuto-track-matte-frame/previews/cerchio/foglio.jpg) · [dal-basso-con-bordo](../library/techniques/contenuto-track-matte-frame/previews/dal-basso-con-bordo/foglio.jpg) · [default](../library/techniques/contenuto-track-matte-frame/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
