---
id: motion-099
slug: glow-da-duplicato-sfocato
name: Glow da duplicato sfocato
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «glow-da-duplicato-sfocato»)"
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
keywords: ["glow","duplicato","sfocato","da"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Glow da duplicato sfocato

## Ricerca · glow duplicato sfocato da

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-099`, categoria effetto. Un duplicato del soggetto, sfocato (Fast Box Blur 60 o Gaussian Blur 42 con Repeat Edge Pixels) e sovrapposto in fusione Add a bassa opacità (23%, 50% per un effetto più forte), somma un alone luminoso al soggetto nitido. L'opacità del duplicato cresce da 0.

## 2. Obiettivo visivo
Un duplicato del livello sfocato (Fast Box Blur, Gaussian 42 o CC Radial Fast Blur) in blend Add a bassa opacità somma un alone luminoso; con il radial blur la luce si spande dal centro in raggi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo il testo nitido, senza alone.
- Fine: Testo nitido con l'alone del duplicato sfocato sommato sopra.

## 5. Riferimenti e provenienza
- My Secret Editing Sauce | After Effects (bart-vfx) — https://www.youtube.com/watch?v=63GQXtRq3f4&t=42s (0:42–1:25)
- How to Actually Stylize Your Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=8w9MPl3e9lE&t=378s (6:18–7:07)
- Master That Editing Style in 10 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=aa2G0AK_NEI&t=460s (7:40–8:00)

In After Effects (dalla fonte):
- Selezionare il clip, Ctrl+D per duplicare, Fast Box Blur sul duplicato con blur radius circa 60
- Modalità del livello superiore: Add
- Opacità del livello superiore al 50% (tasto T)
- Duplicare il livello del soggetto con Ctrl+D e rinominarlo SGA Blur
- Applicare Gaussian Blur con Blurriness a 42
- Attivare Repeat Edge Pixels
- Impostare la modalita' di fusione su Add e l'opacita' a 23%
- Eventualmente aumentare l'opacita' a 50% per un effetto piu' forte
- Creare un cerchio con Ellipse Tool tenendo premuto Shift, con il colore blu della maglia
- Rinominare il livello Glow e applicare CC Radial Fast Blur

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `soggetto` (text, dentro `scena`)
- `duplicato` (text, dentro `scena`)

## 7. Principio di animazione
Un duplicato del livello sfocato (Fast Box Blur, Gaussian 42 o CC Radial Fast Blur) in blend Add a bassa opacità somma un alone luminoso; con il radial blur la luce si spande dal centro in raggi.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `duplicato.opacity`: t=`0` → `0`; t=`1` → `opacita` (`easing`)

## 10. Curve di easing
- `easing`: power2.out (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "GLOW" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power2.out" | Easing |
| `sfocatura` | number | 42 | Sfocatura del duplicato (px; Gaussian 42, Fast Box Blur 60) |
| `opacita` | number | 23 | Opacità del duplicato (%; 23 discreto, 50 forte) |
| `modalita` | enum | "add" | Fusione del duplicato |
| `color` | color | "#4f8dff" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 230 | Dimensione (px) |
| `background` | color | "#07090f" | Sfondo |

## 13. Limitazioni tecniche
- Il duplicato è un secondo elemento di testo con blur() statico e mix-blend-mode plus-lighter (Add) o screen; il gruppo ha isolation: isolate per fondere solo col soggetto e non con lo sfondo. Per un soggetto diverso dal testo duplicare gli stessi elementi nel gruppo.
- Valori dalla fonte: Gaussian 42 e opacità 23% (50% per più forza), Fast Box Blur 60 nel primo tutorial. Blur CSS in px e blurriness di After Effects non coincidono: 1:1 stimato.
- Non modellato: la variante con CC Radial Fast Blur (Amount 99, Zoom Brightest) che spande la luce a raggi dal centro di un cerchio; per i raggi usare radial-blur-animato. Repeat Edge Pixels non serve (nessun bordo di livello).
- Colori, testo e dimensioni sono dimostrativi (stimati): il blu richiama la maglia citata nella fonte.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `glow-da-duplicato-sfocato`, `glow-da-duplicato-sfocato--box-blur-screen`, `glow-da-duplicato-sfocato--forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/glow-da-duplicato-sfocato/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/glow-da-duplicato-sfocato/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto box-blur-screen](../library/techniques/glow-da-duplicato-sfocato/previews/box-blur-screen/confronto.json)
- [confronto default](../library/techniques/glow-da-duplicato-sfocato/previews/default/confronto.json)
- [confronto forte](../library/techniques/glow-da-duplicato-sfocato/previews/forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9986 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [box-blur-screen](../library/techniques/glow-da-duplicato-sfocato/previews/box-blur-screen/foglio.jpg) · [default](../library/techniques/glow-da-duplicato-sfocato/previews/default/foglio.jpg) · [forte](../library/techniques/glow-da-duplicato-sfocato/previews/forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
