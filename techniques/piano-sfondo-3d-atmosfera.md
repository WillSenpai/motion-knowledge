---
id: motion-066
slug: piano-sfondo-3d-atmosfera
name: Piano di sfondo 3D sfocato o attenuato
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «piano-sfondo-3d-atmosfera»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - drop-shadow-morbida
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["piano","sfondo","sfocato","attenuato","atmosfera","3d"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Piano di sfondo 3D sfocato o attenuato

## Ricerca · piano sfondo sfocato attenuato atmosfera 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-066`, categoria 3d. Il piano di sfondo viene allontanato in Z e ingrandito per coprire il quadro, poi sfocato (Gaussian Blur) e reso semitrasparente (40%) con una piccola oscillazione lenta: diventa atmosfera e stacca la card in primo piano, che ha una drop shadow morbida. Con un'immagine reale al posto del gradiente fa da sfondo ambientale.

## 2. Obiettivo visivo
Il piano di sfondo è portato in 3D, allontanato e scalato; sfocato (Gaussian Blur), tinto o reso semitrasparente (20-40%) con drop shadow morbida diventa atmosfera e separa gli asset. Un motion tile copre i bordi scoperti dal movimento.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Sfondo vicino, nitido e opaco; card senza ombra.
- Fine: Sfondo lontano, ingrandito, sfocato e al 40%; card con ombra morbida (distanza 0).

## 5. Riferimenti e provenienza
- Use Opacity to Grab Attention (bart-vfx) — https://www.youtube.com/watch?v=L_YIgP-JrAE&t=155s (2:35–2:35)
- I Will Recreate the First Reel That Pops Up on my Instagram Feed (bart-vfx) — https://www.youtube.com/watch?v=PIVW7eS1kZ8&t=327s (5:27–6:09)
- I just spilled 3D Sauce (bart-vfx) — https://www.youtube.com/watch?v=dnNc-1Pn2xw&t=29s (0:29–1:41)
- BartVFX creates 3D Animation (bart-vfx) — https://www.youtube.com/watch?v=o99OBn458K0&t=345s (5:45–6:08)
- Full 3D Animation Tutorial (Watch me edit) (bart-vfx) — https://www.youtube.com/watch?v=qsFpXYhL15A&t=636s (10:36–11:49)

In After Effects (dalla fonte):
- applicare Tint
- scalare il layer e attivare 3D
- scalare ancora e allontanare con Z
- Attivare 3D, Re-center, spostare la posizione su Z per allontanare
- Scalare il background e riportarlo più vicino
- Aggiungere Motion Tile per coprire i bordi
- Testo 'Motion Boost' in 3D, font Montserrat SemiBold, maiuscole
- Sfondo BG3 dal pacco asset: 3D attivo, ruotato di 90 gradi (detto; il livello a cui si riferisce non è chiaro dal parlato)
- Sfondo portato lontano in Z e scalato per coprire il frame
- Gaussian Blur sullo sfondo, valore aumentato

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `sfondo` (image, dentro `frame`)
- `card` (shape, dentro `frame`)
- `testo` (text, dentro `card`)

## 7. Principio di animazione
Il piano di sfondo è portato in 3D, allontanato e scalato; sfocato (Gaussian Blur), tinto o reso semitrasparente (20-40%) con drop shadow morbida diventa atmosfera e separa gli asset. Un motion tile copre i bordi scoperti dal movimento.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `sfondo.translateZ`: t=`0` → `-1`; t=`1` → `profondita` (`easing`)
- `sfondo.scale`: t=`0` → `1`; t=`1` → `scalaSfondo` (`easing`)
- `sfondo.blur`: t=`0` → `0`; t=`1` → `sfocatura` (`easing`)
- `sfondo.opacity`: t=`0` → `1`; t=`1` → `opacitaSfondo` (`easing`)
- `sfondo.wiggle`: t=`0` → [`ampiezzaWiggle`, `ampiezzaWiggle`, `frequenzaWiggle`, `0`]; t=`1` → [`ampiezzaWiggle`, `ampiezzaWiggle`, `frequenzaWiggle`, `0`]
- `card.shadow`: t=`0` → [`0`, `0`, `0`, `0`]; t=`1` → [`0`, `0`, `ombra`, `opacitaOmbra`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "DEPTH" | Testo della card in primo piano |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `immagine` | string | "" | Immagine di sfondo: file o URL (vuoto = gradiente con forme) |
| `profondita` | number | 700 | Distanza dello sfondo in Z (px) |
| `scalaSfondo` | number | 1.6 | Scala dello sfondo (deve coprire i bordi scoperti) |
| `prospettiva` | number | 1400 | Prospettiva (px) |
| `sfocatura` | number | 14 | Sfocatura dello sfondo (px) |
| `opacitaSfondo` | number | 0.4 | Opacità dello sfondo (0-1; Bart 20-40%) |
| `ampiezzaWiggle` | number | 10 | Ampiezza dell'oscillazione (px; 0 = ferma) |
| `frequenzaWiggle` | number | 1 | Frequenza dell'oscillazione (Hz) |
| `ombra` | number | 60 | Sfocatura della drop shadow (px) |
| `opacitaOmbra` | number | 0.5 | Opacità della drop shadow (0-1) |
| `easing` | easing | "power2.inOut" | Easing |
| `coloreSfondo1` | color | "#d9486b" | Sfondo: colore A |
| `coloreSfondo2` | color | "#2b3a9e" | Sfondo: colore B |
| `coloreForme` | color | "#ffd166" | Sfondo: colore delle forme |
| `coloreCard` | color | "#f4efe6" | Colore della card |
| `coloreTestoCard` | color | "#14101f" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#0b0909" | Tinta del fondo (si vede attraverso lo sfondo semitrasparente) |

## 13. Limitazioni tecniche
- Lo sfondo è un piano oversize (1800 × 3000) spostato in Z con prospettiva CSS sul frame: lo spostamento in Z lo rimpicciolisce (con 700 px e prospettiva 1400 a circa 0,67), la scala lo riporta a coprire il quadro. Se cambi profondità o prospettiva ricontrolla che i bordi siano coperti (il Motion Tile del tutorial, che ripete l'immagine, non è modellato).
- Stimati: profondità 700, scala 1,6, sfocatura 14, ombra 60 px/50%. Valori di Bart: opacità 40% (20-40%), distanza della drop shadow 0, wiggle(1, 10) che qui è l'oscillazione lenta dello sfondo. Tint, Montserrat SemiBold e i piani laterali ruotati di 90° non sono modellati; la tinta è resa dal colore del fondo che traspare.
- Senza immagine lo sfondo è un gradiente con quattro cerchi gialli (servono a far vedere sfocatura e profondità). Per usare un'immagine reale passare il file in «immagine».
- La traslazione Z parte da -1 (non 0) per avere un valore interpolabile; sfondo e wiggle sono deterministici (seed 3), identici nei due motori. In HyperFrames usa il campionatore.
- La card sta sopra lo sfondo grazie all'ordine di elenco; lo sfondo ha comunque zIndex -2.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `piano-sfondo-3d-atmosfera`, `piano-sfondo-3d-atmosfera--atmosfera-forte`, `piano-sfondo-3d-atmosfera--ferma-nitida`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/piano-sfondo-3d-atmosfera/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/piano-sfondo-3d-atmosfera/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[drop-shadow-morbida]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto atmosfera-forte](../library/techniques/piano-sfondo-3d-atmosfera/previews/atmosfera-forte/confronto.json)
- [confronto default](../library/techniques/piano-sfondo-3d-atmosfera/previews/default/confronto.json)
- [confronto ferma-nitida](../library/techniques/piano-sfondo-3d-atmosfera/previews/ferma-nitida/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9958 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [atmosfera-forte](../library/techniques/piano-sfondo-3d-atmosfera/previews/atmosfera-forte/foglio.jpg) · [default](../library/techniques/piano-sfondo-3d-atmosfera/previews/default/foglio.jpg) · [ferma-nitida](../library/techniques/piano-sfondo-3d-atmosfera/previews/ferma-nitida/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
