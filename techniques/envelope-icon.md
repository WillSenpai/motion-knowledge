---
id: motion-163
slug: envelope-icon
name: Busta con alette
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «envelope-icon»)"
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
keywords: ["busta","con","alette","envelope","icon"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Busta con alette

## Ricerca · busta con alette envelope icon

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-163`, categoria ui. Icona di busta da lettere: retro arrotondato, alette laterali e inferiore ottenute da rettangoli convertiti in Bezier con un punto trascinato verso l'alto, aletta superiore che si apre e biglietto con gradiente lineare a due colori che esce dalla busta. Linee sottili di 2 px semitrasparenti (opacità 20%) suggeriscono le pieghe.

## 2. Obiettivo visivo
Rettangoli convertiti in Bezier con un punto trascinato in alto fanno le alette; un biglietto con gradiente lineare a due colori esce dalla busta e linee sottili di 2 px semitrasparenti suggeriscono le pieghe.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Busta chiusa e leggermente ridotta, biglietto nascosto dietro le alette.
- Fine: Busta a scala piena, aletta superiore aperta, biglietto salito di «salita» px.

## 5. Riferimenti e provenienza
- How to Smoothly Slide Out Assets (bart-vfx) — https://www.youtube.com/watch?v=N1Eu8GK40R8&t=53s (0:53–1:46)

In After Effects (dalla fonte):
- Strumento rettangolo, convert to Bezier path
- G per aggiungere un punto e trascinarlo verso l'alto
- Ctrl+R per mostrare e allineare le guide
- Retro duplicato e rinominato back con colore diverso
- Strumento rounded rectangle, roundness regolata e ricentro
- Riempimento Linear Gradient con i punti trascinati
- Colori campionati dal picker
- Shape con fill none e stroke attivato
- Stroke width a 2 px
- Opacità tra 20% e 50%, poi più bassa (20%)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `busta` (shape, dentro `frame`)
- `retro` (shape, dentro `busta`)
- `lidSvg` (svg, dentro `busta`)
- `lid` (path, dentro `lidSvg`)
- `biglietto` (shape, dentro `busta`)
- `rigaA` (shape, dentro `biglietto`)
- `rigaB` (shape, dentro `biglietto`)
- `rigaC` (shape, dentro `biglietto`)
- `fronte` (svg, dentro `busta`)
- `alettaSx` (path, dentro `fronte`)
- `alettaDx` (path, dentro `fronte`)
- `alettaBasso` (path, dentro `fronte`)
- `pieghe` (svg, dentro `busta`)
- `piegaSx` (path, dentro `pieghe`)
- `piegaDx` (path, dentro `pieghe`)
- `piegaLidSx` (path, dentro `pieghe`)
- `piegaLidDx` (path, dentro `pieghe`)

## 7. Principio di animazione
Rettangoli convertiti in Bezier con un punto trascinato in alto fanno le alette; un biglietto con gradiente lineare a due colori esce dalla busta e linee sottili di 2 px semitrasparenti suggeriscono le pieghe.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `busta.scale`: t=`0` → `0.85`; t=`0.35` → `1` (`easingApertura`)
- `lidSvg.rotateX`: t=`0` → `0`; t=`0.4` → `180` (`easingApertura`)
- `biglietto.translate`: t=`0` → [`0`, `0`]; t=`0.4` → [`0`, `0`]; t=`1` → [`0`, `salita`] (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out)
- `easingApertura`: power2.inOut (alternative: power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing dell'uscita del biglietto |
| `easingApertura` | easing | "power2.inOut" | Easing dell'apertura dell'aletta |
| `coloreRetro` | color | "#c98a3c" | Retro della busta |
| `coloreAletteA` | color | "#f2b45a" | Aletta inferiore |
| `coloreAletteB` | color | "#e29a3a" | Alette laterali e superiore |
| `coloreBigliettoA` | color | "#ffffff" | Biglietto: primo colore del gradiente |
| `coloreBigliettoB` | color | "#cfe3ff" | Biglietto: secondo colore del gradiente |
| `colorePieghe` | color | "#5a3410" | Linee delle pieghe |
| `spessorePieghe` | number | 2 | Spessore delle linee (px) |
| `opacitaPieghe` | number | 0.2 | Opacità delle linee (0-1) |
| `salita` | number | 420 | Quanto sale il biglietto (px) |
| `background` | color | "#e8ecf2" | Sfondo |

## 13. Limitazioni tecniche
- Le alette sono path SVG riempiti, non shape layer Bezier: stessa geometria (rettangolo con il punto centrale trascinato verso l'alto), fill a tinta unita. L'aletta superiore si apre con rotateX da 0 a 180° attorno al bordo alto; il cambio di colore interno non è modellato.
- Valori del tutorial: stroke 2 px, opacità 20% (in un passaggio 20-50%). Stimati: tutti i colori, il gradiente del biglietto, la dimensione della busta (640x440), la salita del biglietto, i tempi di apertura e uscita.
- Il biglietto sta dietro le alette (zIndex) finché non esce dal V superiore; la sua posizione di partenza è sotto il vertice del V, quindi risulta coperto.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `envelope-icon`, `envelope-icon--salita-alta`, `envelope-icon--veloce`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/envelope-icon/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/envelope-icon/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/envelope-icon/previews/default/confronto.json)
- [confronto salita-alta](../library/techniques/envelope-icon/previews/salita-alta/confronto.json)
- [confronto veloce](../library/techniques/envelope-icon/previews/veloce/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9992 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/envelope-icon/previews/default/foglio.jpg) · [salita-alta](../library/techniques/envelope-icon/previews/salita-alta/foglio.jpg) · [veloce](../library/techniques/envelope-icon/previews/veloce/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
