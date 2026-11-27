---
id: motion-025
slug: rounded-rect-container
name: Contenitore in rettangolo arrotondato
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 12 video (voce di catalogo «rounded-rect-container»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["contenitori","rettangolo","arrotondato","rounded","rect","container"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Contenitore in rettangolo arrotondato

## Ricerca · contenitori rettangolo arrotondato rounded rect container

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-025`, categoria ui. Rettangolo arrotondato usato come cornice, pulsante, barra di ricerca, etichetta prezzo o pannello: riempimento pieno o ridotto (20%), stroke sottile, ombra morbida a bassa opacità e un secondo strato lucido interno per l'effetto vetro. Entra con una piccola scala e una dissolvenza.

## 2. Obiettivo visivo
Rettangoli arrotondati (Roundness 95-145) fanno da cornice, pulsante, barra di ricerca, etichetta prezzo o pannello, con fill pieno o ridotto al 10-20%, stroke sottile, drop shadow morbida a bassa opacità e strati duplicati per il vetro.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Contenitore invisibile e leggermente più piccolo.
- Fine: Contenitore a scala 1 con fill, stroke, ombra e strato lucido ai valori scelti.

## 5. Riferimenti e provenienza
- Master Viral Apple Motion Graphics in 20 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=2qYGJ_xTGiQ&t=68s (1:08–1:52)
- How to Animate IPhone Calendar (bart-vfx) — https://www.youtube.com/watch?v=BVfJAGPIvG0&t=217s (3:37–4:29)
- Your Edits Look Cheap? Let's fix it (bart-vfx) — https://www.youtube.com/watch?v=DTKFn7jA6_4&t=0s (0:00–0:00)
- Banger Animation Step by Step | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=EGbdyIUKCgk&t=43s (0:43–1:25)
- This animation opens Iman Gadzhi�s most popular video (bart-vfx) — https://www.youtube.com/watch?v=ERzbAhSttC4&t=87s (1:27–2:31)
- That Search Bar needs to be in your Project Panel | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=HDgtlmVBut0&t=25s (0:25–0:49)

In After Effects (dalla fonte):
- Round Rectangle tool, Shift, centrare il layer, rinominare 'frame'
- Size 520, Roundness 145, Stroke Width 5
- Stroke bianco pieno; fill con codice hex
- Cuore importato dal materiale, scala 55, S per la scala
- Rectangle tool, disattiva stroke e attiva fill
- Incolla il codice hex del colore della linea
- Opacità del riempimento 50%, poi 25% per il testo dell'attività
- Rounded Rectangle tool: forma creata e centrata
- Stroke impostato su none, Fill su solid
- Solido bianco come base, bloccato

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `pannello` (shape, dentro `frame`)
- `vetro` (shape, dentro `pannello`)
- `etichetta` (text, dentro `pannello`)

## 7. Principio di animazione
Rettangoli arrotondati (Roundness 95-145) fanno da cornice, pulsante, barra di ricerca, etichetta prezzo o pannello, con fill pieno o ridotto al 10-20%, stroke sottile, drop shadow morbida a bassa opacità e strati duplicati per il vetro.

## 8. Scomposizione temporale
Default: 24 fotogrammi a 30 fps (0-23).

## 9. Keyframe e trasformazioni
- `pannello.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `pannello.opacity`: t=`0` → `0`; t=`0.4` → `1` (`power2.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "€ 13" | Testo del contenitore |
| `durationInFrames` | integer | 24 | Durata (fotogrammi) |
| `width` | number | 900 | Larghezza (px) |
| `height` | number | 260 | Altezza (px) |
| `raggio` | number | 130 | Raggio degli angoli (px; metà dell'altezza = pillola) |
| `spessore` | number | 4 | Spessore dello stroke (px, 0 = nessuno) |
| `coloreStroke` | color | "#ffffff" | Colore dello stroke |
| `coloreFill` | color | "rgba(255,255,255,0.2)" | Riempimento (rgba per il fill ridotto al 20%, #hex per il pieno) |
| `vetro` | number | 0.25 | Intensità dello strato lucido interno (0 = nessuno) |
| `ombraY` | number | 20 | Distanza dell'ombra (px) |
| `ombraBlur` | number | 60 | Sfocatura dell'ombra (px) |
| `ombraOpacita` | number | 0.3 | Opacità dell'ombra (0-1) |
| `scalaIniziale` | number | 0.9 | Scala di partenza dell'entrata |
| `easing` | easing | "expo.out" | Easing dell'entrata |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione del testo (px) |
| `color` | color | "#ffffff" | Colore del testo |
| `sfondo1` | color | "#5b3df5" | Sfondo (alto) |
| `sfondo2` | color | "#1fb6ff" | Sfondo (basso) |

## 13. Limitazioni tecniche
- Contenitore = div con border-radius, border e box-shadow CSS; il vetro è un secondo strato (gradiente bianco che sfuma) dentro il contenitore, come il duplicato del livello in After Effects.
- Il box-shadow non si disegna sotto un riempimento trasparente: l'ombra resta fuori dal contorno (come un drop shadow su un livello a fill ridotto).
- Valori del tutorial: roundness 95-145 (Size 520), Stroke 4-5, fill al 20-50%, ombra con distanza 0, opacità 30%, softness 100 (unità di After Effects, non pixel), larghezza 1100 e altezza 260. Qui larghezza 900 (il quadro è largo 1080), sfocatura 60 px e distanza 20 px sono valori stimati.
- Non modellati: Inner Glow, ombra interna, sweep di luce, rotazione Y a ±10° dei due lati e le etichette prezzo di dimensioni diverse (si ottengono cambiando larghezza, altezza e testo).
- Il raggio è in px e non si adatta alle dimensioni: per una pillola va impostato a metà dell'altezza.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `rounded-rect-container`, `rounded-rect-container--etichetta-prezzo`, `rounded-rect-container--pulsante-pieno`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/rounded-rect-container/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/rounded-rect-container/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/rounded-rect-container/previews/default/confronto.json)
- [confronto etichetta-prezzo](../library/techniques/rounded-rect-container/previews/etichetta-prezzo/confronto.json)
- [confronto pulsante-pieno](../library/techniques/rounded-rect-container/previews/pulsante-pieno/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9945 · 14 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/rounded-rect-container/previews/default/foglio.jpg) · [etichetta-prezzo](../library/techniques/rounded-rect-container/previews/etichetta-prezzo/foglio.jpg) · [pulsante-pieno](../library/techniques/rounded-rect-container/previews/pulsante-pieno/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
