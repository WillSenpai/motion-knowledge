---
id: motion-061
slug: feathered-mask-vignette
name: Maschera sfumata
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 6 video (voce di catalogo «feathered-mask-vignette»)"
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
keywords: ["maschera","sfumata","feathered","mask","vignette"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Maschera sfumata

## Ricerca · maschera sfumata feathered mask vignette

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-061`, categoria effetto. Una maschera ellittica con feather alto sfuma il bordo di un soggetto, logo o immagine: il contorno si dissolve nello sfondo e resta visibile la parte centrale. L'ellisse si restringe fino al raggio finale con il bordo morbido.

## 2. Obiettivo visivo
Una maschera (ellisse o rettangolo) con feather alto sfuma il bordo di soggetto, logo o immagine; invertita su Radial Blur lascia il centro nitido e sfuma i bordi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Soggetto intero e nitido (maschera fuori dal riquadro).
- Fine: Solo il centro è pieno: i bordi sfumano nello sfondo.

## 5. Riferimenti e provenienza
- How to Actually Stylize Your Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=8w9MPl3e9lE&t=793s (13:13–13:56)
- Learn Movement and Transitions for 3D Scenes (bart-vfx) — https://www.youtube.com/watch?v=DzSmyKPqCa0&t=47s (0:47–1:54)
- That UI Animation came out so SMOOTH (bart-vfx) — https://www.youtube.com/watch?v=F9NYRzG1pRs&t=120s (2:00–2:23)
- Minimalistic Animation: Less, but Better (bart-vfx) — https://www.youtube.com/watch?v=ebimcRpbSQg&t=113s (1:53–1:53)
- How to edit a Banger Hook for Instagram (bart-vfx) — https://www.youtube.com/watch?v=levu6s1YWS4&t=378s (6:18–6:59)
- Master 3D Editing Under 20 Minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=sebd9Y_g3g4&t=940s (15:40–16:25)

In After Effects (dalla fonte):
- Creare un cerchio con Ellipse Tool tenendo premuto Shift
- Aprire la maschera e premere F per la sfumatura, impostando Feather a 150
- Invertire la maschera
- Strumento ellisse per selezionare il soggetto senza la parte bassa
- Tasto F per mask feather, aumentando il valore
- Stesso ritaglio sul secondo soggetto, con la parte bassa lasciata fuori
- Rectangle o rounded rectangle sul livello, ritaglio della parte esterna
- Feather della maschera per sfumare il bordo
- Lato scelto in modo che la parte più visibile sia al centro
- Rectangle tool sul livello immagine, ritaglio della parte finale

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `soggetto` (image, dentro `frame`)

## 7. Principio di animazione
Una maschera (ellisse o rettangolo) con feather alto sfuma il bordo di soggetto, logo o immagine; invertita su Radial Blur lascia il centro nitido e sfuma i bordi.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `soggetto.mask`: t=`0` → [`50`, `50`, `200`, `200`, `sfumatura`]; t=`1` → [`50`, `50`, `raggioFinale`, `raggioFinale`, `sfumatura`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `immagine` | string | "" | Immagine (vuoto = gradiente) |
| `raggioFinale` | number | 42 | Raggio finale dell'ellisse (% del riquadro) |
| `sfumatura` | number | 60 | Feather della maschera (% del raggio) |
| `larghezza` | number | 900 | Larghezza (px) |
| `altezza` | number | 1200 | Altezza (px) |
| `easing` | easing | "power2.inOut" | Easing |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Feather di Bart: 150 per la maschera radiale (cerchio con Shift), 20 per punta e asta (rettangolo). Qui la sfumatura è in % del raggio (60 di default, stimato): il feather di After Effects è in pixel e non ha una scala diretta.
- La maschera è ellittica sfumata, come in tutta la libreria: una maschera rettangolare o a rounded rectangle con feather non è disponibile (clip è a bordo netto). La maschera invertita su Radial Blur è coperta da edge-blur-mask.
- Il soggetto è un'immagine con gradiente di ripiego (dimostrativo): i bordi del gradiente, colorati, mostrano bene la sfumatura sul fondo scuro.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `feathered-mask-vignette`, `feathered-mask-vignette--feather-largo`, `feathered-mask-vignette--feather-stretto`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/feathered-mask-vignette/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/feathered-mask-vignette/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/feathered-mask-vignette/previews/default/confronto.json)
- [confronto feather-largo](../library/techniques/feathered-mask-vignette/previews/feather-largo/confronto.json)
- [confronto feather-stretto](../library/techniques/feathered-mask-vignette/previews/feather-stretto/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9974 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/feathered-mask-vignette/previews/default/foglio.jpg) · [feather-largo](../library/techniques/feathered-mask-vignette/previews/feather-largo/foglio.jpg) · [feather-stretto](../library/techniques/feathered-mask-vignette/previews/feather-stretto/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
