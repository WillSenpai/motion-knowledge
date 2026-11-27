---
id: motion-172
slug: forme-contorno-tre-tonalita
name: Forme a contorno in tre tonalità
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «forme-contorno-tre-tonalita»)"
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
keywords: ["forme","contorno","tre","tonalità","tonalita"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Forme a contorno in tre tonalità

## Ricerca · forme contorno tre tonalità tonalita

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-172`, categoria effetto. Due forme con solo contorno (Stroke, Fill spento) a profondità diverse prendono tre tonalità dello stesso blu: la più scura sul fondo, la media nel mezzo, la più chiara sul testo. Il colore comunica la profondità. Le forme entrano avvicinandosi (scala che scende a 1) e il testo si accende per ultimo.

## 2. Obiettivo visivo
Due forme solo Stroke a profondità diverse prendono tre tonalità dello stesso blu (scura sul fondo, media nel mezzo, chiara sul testo): il colore comunica la profondità.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Nulla di visibile: forme e testo a opacità 0.
- Fine: Due contorni blu (scuro dietro, medio davanti) e testo blu chiaro al centro: tre tonalità, tre profondità.

## 5. Riferimenti e provenienza
- Steal This 3D Technique to SKYROCKET Engagement on Instagram (bart-vfx) — https://www.youtube.com/watch?v=LFlr05B9crM&t=67s (1:07–3:34)

In After Effects (dalla fonte):
- Strumento rettangolo: forma con solo Stroke (Fill spento), ricentrare, layer 3D, sotto il testo 'Shift'
- Custom View 2 per la distanza; scala della forma aumentata e spostata
- Stroke colore blu: copiare il codice hex e incollarlo sulla seconda forma
- Testo: Fill di una tonalita piu chiara del blu
- Custom View 1 per verificare la disposizione

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `formaFondo` (shape, dentro `frame`)
- `formaMezzo` (shape, dentro `frame`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Due forme solo Stroke a profondità diverse prendono tre tonalità dello stesso blu (scura sul fondo, media nel mezzo, chiara sul testo): il colore comunica la profondità.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `formaFondo.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `formaFondo.opacity`: t=`0` → `0`; t=`0.3` → `1` (`power2.out`)
- `formaMezzo.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `formaMezzo.opacity`: t=`0` → `0`; t=`0.3` → `1` (`power2.out`)
- `testo.scale`: t=`0` → `0.85`; t=`1` → `1` (`easing`)
- `testo.opacity`: t=`0` → `0`; t=`0.4` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SHIFT" | Testo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing dell'arrivo |
| `coloreFondo` | color | "#1e3f91" | Tonalità scura (forma sul fondo) |
| `coloreMezzo` | color | "#3b7cf0" | Tonalità media (forma nel mezzo) |
| `coloreTesto` | color | "#bcd6ff" | Tonalità chiara (testo) |
| `spessore` | number | 8 | Spessore del contorno (px) |
| `raggio` | number | 56 | Raggio degli angoli (px) |
| `scalaIniziale` | number | 1.25 | Scala di partenza delle forme (le più lontane partono più grandi) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `background` | color | "#070a14" | Sfondo |

## 13. Limitazioni tecniche
- Nel video le forme stanno a profondità Z diverse in una scena 3D con Custom View; qui la profondità è resa con scala (la più lontana è più grande) e con la tonalità, che è l'idea della voce.
- Le tre tonalità e le dimensioni delle forme sono stimate: Bart copia un solo codice hex e lo applica alla seconda forma, poi schiarisce il testo.
- Il fill è spento: sono solo contorni (border), l'interno mostra lo sfondo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `forme-contorno-tre-tonalita`, `forme-contorno-tre-tonalita--sottile`, `forme-contorno-tre-tonalita--verde`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/forme-contorno-tre-tonalita/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/forme-contorno-tre-tonalita/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/forme-contorno-tre-tonalita/previews/default/confronto.json)
- [confronto sottile](../library/techniques/forme-contorno-tre-tonalita/previews/sottile/confronto.json)
- [confronto verde](../library/techniques/forme-contorno-tre-tonalita/previews/verde/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9964 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/forme-contorno-tre-tonalita/previews/default/foglio.jpg) · [sottile](../library/techniques/forme-contorno-tre-tonalita/previews/sottile/foglio.jpg) · [verde](../library/techniques/forme-contorno-tre-tonalita/previews/verde/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
