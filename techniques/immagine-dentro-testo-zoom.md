---
id: motion-233
slug: immagine-dentro-testo-zoom
name: Video dentro il testo e zoom attraverso la lettera
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 3 video (voce di catalogo «immagine-dentro-testo-zoom»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["video","dentro","testo","zoom","attraverso","lettera","immagine","video dentro il testo","immagine nel testo","track matte","zoom attraverso","entrare nella lettera","maschera testo","video in text","zoom through"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Video dentro il testo e zoom attraverso la lettera

## Ricerca · video dentro testo zoom attraverso lettera immagine video dentro il testo immagine nel testo track matte zoom attraverso entrare nella lettera maschera testo video in text zoom through

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-233`, categoria testo. Il video si vede solo dentro le lettere (track matte alpha); il testo cresce in 5 s attorno a un punto dentro una lettera, con partenza lenta e accelerazione, finché resta solo il video.

## 2. Obiettivo visivo
Il video usa il testo come track matte alpha e si vede solo dentro le lettere; con l'anchor spostato su una lettera, la scala del testo cresce in 5 s (partenza lenta, accelera) finché si entra nella lettera e resta solo il video.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Video visibile solo dentro il testo.
- Fine: Solo il video a pieno quadro.

## 5. Riferimenti e provenienza
- How to Add VIDEO INSIDE TEXT in After Effects | Video In Text (smertimba-testi) — https://www.youtube.com/watch?v=DOpIqhq2nHI&t=0s (0:00–0:30)
- How to Add VIDEO INSIDE TEXT in After Effects (smertimba-testi) — https://www.youtube.com/watch?v=WsAjgLyHYC0&t=0s (0:00–0:30)
- How to add VIDEO inside TEXT | After Effects Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=2u5R8yt53v4&t=0s (0:00–1:50)

In After Effects (dalla fonte):
- Video in timeline
- Testo centrato con Align
- Track matte del video = testo
- Type tool, testo centrato
- Toggle Switches/Modes: colonna Track Matte
- Track matte del video = livello di testo
- Track matte video = testo
- Pan Behind: anchor su una parte di lettera
- Scale 100% → enorme in 5 s
- F9, speed graph prima maniglia tutta a destra

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `video` (image, dentro `frame`)
- `matte` (group, dentro `frame`)
- `testo` (text, dentro `matte`)
- `pieno` (image, dentro `frame`)

## 7. Principio di animazione
Il video usa il testo come track matte alpha e si vede solo dentro le lettere; con l'anchor spostato su una lettera, la scala del testo cresce in 5 s (partenza lenta, accelera) finché si entra nella lettera e resta solo il video.

## 8. Scomposizione temporale
Default: 150 fotogrammi a 30 fps (0-149).

## 9. Keyframe e trasformazioni
- `testo.scale`: t=`0` → `1`; t=`1` → `scalaFinale` (`easing`)
- `pieno.opacity`: t=`0` → `0`; t=`inizioPieno` → `0`; t=`1` → `1` (`power2.inOut`)

## 10. Curve di easing
- `easing`: expo.in (alternative: power4.in, power3.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "VIDEO" | Testo |
| `durationInFrames` | integer | 150 | Durata (fotogrammi) |
| `immagine` | string | "" | Immagine o fotogramma del video (URL; vuoto = gradiente) |
| `scalaFinale` | number | 45 | Scala finale (1 = 100%) |
| `ancoraX` | number | 27 | Punto di zoom X (% del testo, dentro un'asta) |
| `ancoraY` | number | 50 | Punto di zoom Y (% del testo) |
| `inizioPieno` | number | 0.86 | Da quando il video copre tutto (frazione) |
| `easing` | easing | "expo.in" | Curva dello zoom (partenza lenta, accelera) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 240 | Dimensione (px) |
| `background` | color | "#000000" | Colore fuori dalle lettere (nero = matte esatta) |

## 13. Limitazioni tecniche
- La matte è un livello nero con testo bianco in mixBlendMode multiply sopra il video: il video resta fermo e scala solo la maschera. Con uno sfondo non nero il colore si moltiplica con il video fuori dalle lettere.
- Il video è un'immagine fissa (parametro immagine, gradiente di ripiego). Per un filmato sostituire i due elementi image nella produzione.
- Una dissolvenza finale sulla copia piena garantisce che resti solo il video anche se il tratto non copre tutto il quadro.
- Scala finale, ancora, inizioPieno, expo.in e dimensione sono stime; con testo o font diversi va rimesso ancoraX/ancoraY dentro un'asta spessa (default: la I di VIDEO in Arial Black). Durata 5 s dal tutorial.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `immagine-dentro-testo-zoom`, `immagine-dentro-testo-zoom--parola-breve`, `immagine-dentro-testo-zoom--zoom-morbido`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/immagine-dentro-testo-zoom/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/immagine-dentro-testo-zoom/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/immagine-dentro-testo-zoom/previews/default/confronto.json)
- [confronto parola-breve](../library/techniques/immagine-dentro-testo-zoom/previews/parola-breve/confronto.json)
- [confronto zoom-morbido](../library/techniques/immagine-dentro-testo-zoom/previews/zoom-morbido/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9866 · 2 fotogrammi diversi |
| Estetica | fogli guardati | sì (26/11: fogli default e parola-breve guardati; immagine visibile solo nelle lettere, poi zoom dentro la lettera fino a riempire lo schermo) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/immagine-dentro-testo-zoom/previews/default/foglio.jpg) · [parola-breve](../library/techniques/immagine-dentro-testo-zoom/previews/parola-breve/foglio.jpg) · [zoom-morbido](../library/techniques/immagine-dentro-testo-zoom/previews/zoom-morbido/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
