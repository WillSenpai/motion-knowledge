---
id: motion-214
slug: fill-color-change
name: Cambio colore del riempimento
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «fill-color-change»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["cambio","colore","del","riempimento","fill","color","change"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Cambio colore del riempimento

## Ricerca · cambio colore del riempimento fill color change

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-214`, categoria ui. Pulsante UI: nell'istante dell'azione un keyframe di Fill Color cambia la tinta del riempimento (nero → arancione) e il testo passa da «Start» a «Pause» con una dissolvenza incrociata. Variante pulsante di cambio-colore-fill-keyframe.

## 2. Obiettivo visivo
Un keyframe di Fill Color cambia tinta nell'istante dell'azione (nero-bianco, arancione), a volte con il testo che passa da Start a Pause.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Pulsante nero con il testo «Start».
- Fine: Pulsante arancione con il testo «Pause».

## 5. Riferimenti e provenienza
- How to actually make Trending UI Animations in After Effects! (bart-vfx) — https://www.youtube.com/watch?v=YXOSnWXWo_I&t=2092s (34:52–36:13)
- The actual breakdown of Apple UI Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=cXbcQuS2frM&t=362s (6:02–6:22)
- Learn Apple Style Motion Graphics in 20 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=cpQzSKuEAkM&t=746s (12:26–12:47)
- How to actually make Apple UI Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=e8PBPn6G73w&t=897s (14:57–16:18)

In After Effects (dalla fonte):
- Keyframe di fill color sul puntatore, poi cambiare al colore dello stroke (bianco)
- Strumento ellisse con Shift per il cerchio, riordinare il contenuto
- Stroke a circa 16 con colore hex
- Keyframe di opacita del cerchio a zero, poi spostarlo nel tempo fino al punto giusto
- Keyframe di Fill Color (Effect Controls) sul primo tempo
- Al secondo tempo applicare il codice esadecimale mostrato nel video
- Effetto Fill sul livello BG per cambiare colore con keyframe
- Tasto U sul cerchio
- Keyframe di Fill Color al primo tempo
- Al secondo keyframe applicare il colore esadecimale mostrato nel video

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `pulsante` (shape, dentro `frame`)
- `gruppoIniziale` (group, dentro `frame`)
- `testoIniziale` (text, dentro `gruppoIniziale`)
- `gruppoFinale` (group, dentro `frame`)
- `testoFinale` (text, dentro `gruppoFinale`)

## 7. Principio di animazione
Un keyframe di Fill Color cambia tinta nell'istante dell'azione (nero-bianco, arancione), a volte con il testo che passa da Start a Pause.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `pulsante.background`: t=`0` → `coloreIniziale`; t=`tInizio` → `coloreIniziale`; t=`tFine` → `coloreFinale` (`easing`); t=`1` → `coloreFinale`
- `gruppoIniziale.opacity`: t=`0` → `1`; t=`tInizio` → `1`; t=`tFine` → `0` (`power3.in`); t=`1` → `0`
- `gruppoFinale.opacity`: t=`0` → `0`; t=`tInizio` → `0`; t=`tFine` → `1` (`power3.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `testoIniziale` | string | "Start" | Testo prima dell'azione |
| `testoFinale` | string | "Pause" | Testo dopo l'azione |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `coloreIniziale` | color | "#111111" | Riempimento prima dell'azione |
| `coloreFinale` | color | "#ff8a3d" | Riempimento dopo l'azione (arancione del tutorial) |
| `tInizio` | number | 0.4 | Istante dell'azione (0-1 della durata) |
| `tFine` | number | 0.5 | Fine del cambio (0-1; vicino a tInizio = cambio netto) |
| `easing` | easing | "power2.inOut" | Easing del cambio |
| `larghezza` | number | 560 | Larghezza del pulsante (px) |
| `altezza` | number | 170 | Altezza del pulsante (px) |
| `raggio` | number | 85 | Raggio degli angoli (px) |
| `color` | color | "#ffffff" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 72 | Dimensione (px) |
| `background` | color | "#efece6" | Sfondo |

## 13. Limitazioni tecniche
- Colori hex mostrati nel video non leggibili dalla trascrizione: nero → arancione sono stimati (il tutorial parla di «arancione o marrone» e di nero → bianco per il puntatore). Il cambio vale per il riempimento; lo stroke e il cerchio con opacità del tutorial non sono modellati.
- Il tempo dell'azione (0,4-0,5) è stimato. L'interpolazione del colore è lineare in RGB, come in GSAP; con tFine = tInizio il cambio è netto.
- Lo scambio Start → Pause è una dissolvenza incrociata di due testi (nel tutorial il livello è diviso con Ctrl+Shift+D e il testo cambiato); nessuna traslazione.
- Variante di cambio-colore-fill-keyframe (stessa tecnica del Fill Color, qui su un pulsante con testo che cambia).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `fill-color-change`, `fill-color-change--verde-stop`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/fill-color-change/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/fill-color-change/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/fill-color-change/previews/default/confronto.json)
- [confronto verde-stop](../library/techniques/fill-color-change/previews/verde-stop/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 1 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/fill-color-change/previews/default/foglio.jpg) · [verde-stop](../library/techniques/fill-color-change/previews/verde-stop/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
