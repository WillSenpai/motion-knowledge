---
id: motion-144
slug: text-blink
name: Testo che lampeggia
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «text-blink»)"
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
keywords: ["testo","che","lampeggia","text","blink"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Testo che lampeggia

## Ricerca · testo che lampeggia text blink

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-144`, categoria testo. L'opacità del testo alterna visibile e nascosto a scatti (preset blink: nessun grigio intermedio) e si ferma acceso; in alternativa sale con una semplice dissolvenza. Facoltativa l'ombra proiettata a distanza ridotta che cambia direzione di continuo, come il wiggle sulla direzione dell'ombra in After Effects.

## 2. Obiettivo visivo
L'opacità del testo alterna visibile e nascosto (preset blink) oppure sale con una semplice dissolvenza; in una variante l'ombra ha colore e direzione che cambiano con wiggle.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo nascosto (opacità 0).
- Fine: Testo del tutto visibile; con l'ombra attiva, ombra a destra.

## 5. Riferimenti e provenienza
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=3dCImrHBHD0&t=361s (6:01–6:22)
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=579g9MPOkBs&t=1439s (23:59–25:25)

In After Effects (dalla fonte):
- Aggiungere un'animazione di testo con il preset MB Blink (Motion Boost)
- In alternativa: keyframe di opacità per una dissolvenza in entrata
- Preset testo ME20 'Bling' sul testo (opacità con keyframe in alternativa)
- Drop shadow: opacità 100%, distance 5.5
- Alt+clic sullo Shadow Color: espressione 100, 180
- Alt+clic sulla direzione: wiggle(10, 180)
- Fast Box Blur con blur radius 1

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
L'opacità del testo alterna visibile e nascosto (preset blink) oppure sale con una semplice dissolvenza; in una variante l'ombra ha colore e direzione che cambiano con wiggle.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `testo.opacity`: t=`0` → `modo` (per opzione); t=`0.057143` → `modo` (per opzione); t=`0.085714` → `modo` (per opzione); t=`0.142857` → `modo` (per opzione); t=`0.171429` → `modo` (per opzione); t=`0.228571` → `modo` (per opzione); t=`0.257143` → `modo` (per opzione); t=`0.314286` → `modo` (per opzione); t=`0.342857` → `modo` (per opzione); t=`0.4` → `modo` (per opzione); t=`0.428571` → `modo` (per opzione); t=`1` → `modo` (per opzione)
- `testo.shadow`: t=`0` → [`distanzaOmbra`, `distanzaOmbra`, `sfumaturaOmbra`, `1`]; t=`0.085714` → [`distanzaOmbra`, `distanzaOmbra`, `sfumaturaOmbra`, `1`]; t=`0.171429` → [`distanzaOmbra`, `distanzaOmbra`, `sfumaturaOmbra`, `1`]; t=`0.257143` → [`distanzaOmbra`, `distanzaOmbra`, `sfumaturaOmbra`, `1`]; t=`0.342857` → [`distanzaOmbra`, `distanzaOmbra`, `sfumaturaOmbra`, `1`]; t=`0.428571` → [`distanzaOmbra`, `distanzaOmbra`, `sfumaturaOmbra`, `1`]; t=`0.514286` → [`distanzaOmbra`, `distanzaOmbra`, `sfumaturaOmbra`, `1`]; t=`0.6` → [`distanzaOmbra`, `distanzaOmbra`, `sfumaturaOmbra`, `1`]; t=`0.685714` → [`distanzaOmbra`, `distanzaOmbra`, `sfumaturaOmbra`, `1`]; t=`0.771429` → [`distanzaOmbra`, `distanzaOmbra`, `sfumaturaOmbra`, `1`]; t=`0.857143` → [`distanzaOmbra`, `distanzaOmbra`, `sfumaturaOmbra`, `1`]; t=`0.942857` → [`distanzaOmbra`, `distanzaOmbra`, `sfumaturaOmbra`, `1`]; t=`1` → [`distanzaOmbra`, `0`, `sfumaturaOmbra`, `1`]

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "BLINK" | Testo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi: fissa, 5 mezzi cicli di 3 fotogrammi) |
| `modo` | enum | "blink" | Entrata |
| `ombra` | boolean | true | Ombra con direzione che cambia |
| `distanzaOmbra` | number | 5.5 | Distanza dell'ombra (px) |
| `sfumaturaOmbra` | number | 0 | Sfocatura dell'ombra (px) |
| `coloreOmbra` | color | "#e63946" | Colore dell'ombra |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Blink in HOLD: ogni cambio di stato dura un fotogramma, nessun grigio. Il ritmo (3 fotogrammi acceso e 3 spento, 5 mezzi cicli prima di restare acceso) è stimato: il preset MB Blink non è documentato nel tutorial.
- La dissolvenza (alternativa) sale linearmente in 15 fotogrammi, la stessa finestra del blink. Il tutorial dice solo «una semplice dissolvenza» con keyframe di opacità.
- Valori dal tutorial: Drop Shadow opacità 100%, distance 5,5; direzione con wiggle(10, 180). Qui la direzione passa per dodici angoli pseudocasuali (uno ogni 3 fotogrammi, cioè 10 al secondo) interpolati linearmente tra una chiave e l'altra: non è il vero wiggle di AE.
- Il colore dell'ombra con espressione «100, 180» (wiggle) non è modellato: il colore è un parametro fisso. Fast Box Blur con raggio 1 non modellato (si usa la sfocatura dell'ombra, 0 di default).
- La traccia di opacità usa una mappa sul parametro «modo»: stessi keyframe, valori diversi.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `text-blink`, `text-blink--dissolvenza`, `text-blink--ombra-ampia`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/text-blink/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/text-blink/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/text-blink/previews/default/confronto.json)
- [confronto dissolvenza](../library/techniques/text-blink/previews/dissolvenza/confronto.json)
- [confronto ombra-ampia](../library/techniques/text-blink/previews/ombra-ampia/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9979 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/text-blink/previews/default/foglio.jpg) · [dissolvenza](../library/techniques/text-blink/previews/dissolvenza/foglio.jpg) · [ombra-ampia](../library/techniques/text-blink/previews/ombra-ampia/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
