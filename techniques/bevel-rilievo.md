---
id: motion-104
slug: bevel-rilievo
name: Rilievo bevel, emboss e plastica
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «bevel-rilievo»)"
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
keywords: ["rilievo","bevel","emboss","plastica"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Rilievo bevel, emboss e plastica

## Ricerca · rilievo bevel emboss plastica

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-104`, categoria effetto. Bevel and Emboss (intensità circa 30%), Bevel Alpha o CC Plastic danno un rilievo realistico a cerchi e barre: luce sul bordo in alto a sinistra, ombra in basso a destra. In web si imita con due ombre interne, chiara e scura, su un livello sopra l'oggetto la cui opacità sale al valore di intensità.

## 2. Obiettivo visivo
Bevel and Emboss (intensità circa 30%), Bevel Alpha o CC Plastic danno un rilievo realistico a cerchi, barre e immagini; in web si imita con ombre interne chiare e scure.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cerchio e barra piatti.
- Fine: Cerchio e barra con il bordo in rilievo (luce in alto a sinistra, ombra in basso a destra).

## 5. Riferimenti e provenienza
- How to make Trending UI Animations in After Effects (bart-vfx) — https://www.youtube.com/watch?v=8xRhfmUNeRU&t=1161s (19:21–20:04)
- That Search Bar needs to be in your Project Panel | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=HDgtlmVBut0&t=73s (1:13–2:39)
- Minimalistic Animation: Less, but Better (bart-vfx) — https://www.youtube.com/watch?v=ebimcRpbSQg&t=135s (2:15–3:45)

In After Effects (dalla fonte):
- Applicare Deep Glow al rettangolo
- Impostare la modalita' track matte del livello e attivare la visibilita' per contenere il glow nel frame
- Applicare Bevel Alpha al navigatore e aumentare Edge Thickness
- Layer style Bevel and Emboss sul cerchio
- Ridurre l'intensità al 30%
- Copia dei layer style sulla barra e aumento della size
- CC Plastic applicato all'immagine
- Disattivato per confronto, poi riattivato

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `gruppo` (group, dentro `frame`)
- `cerchio` (shape, dentro `gruppo`)
- `rilievoCerchio` (shape, dentro `cerchio`)
- `barra` (shape, dentro `gruppo`)
- `rilievoBarra` (shape, dentro `barra`)
- `testo` (text, dentro `barra`)

## 7. Principio di animazione
Bevel and Emboss (intensità circa 30%), Bevel Alpha o CC Plastic danno un rilievo realistico a cerchi, barre e immagini; in web si imita con ombre interne chiare e scure.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `rilievoCerchio.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)
- `rilievoBarra.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)

## 10. Curve di easing
- `easing`: power2.out (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | " " | Testo sulla barra (spazio = nessuno) |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power2.out" | Easing |
| `intensita` | number | 30 | Intensità del rilievo (%) |
| `spessore` | number | 16 | Spessore del bordo in rilievo (px) |
| `sfocatura` | number | 14 | Morbidezza (px) |
| `coloreLuce` | color | "#ffffff" | Colore della luce |
| `coloreScuro` | color | "#000000" | Colore dell'ombra |
| `coloreBase` | color | "#3d6fd1" | Colore degli oggetti |
| `diametro` | number | 420 | Diametro del cerchio (px) |
| `larghezzaBarra` | number | 780 | Larghezza della barra (px) |
| `altezzaBarra` | number | 150 | Altezza della barra (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 90 | Dimensione (px) |
| `background` | color | "#1a2236" | Sfondo |

## 13. Limitazioni tecniche
- Bevel and Emboss = due box-shadow inset (luce e ombra) su un livello trasparente con gli stessi angoli, opacità animata fino all'intensità (30% dalla fonte). Niente illuminazione reale: la direzione della luce è fissa, in alto a sinistra.
- Non modellati: CC Plastic su un'immagine, Bevel Alpha con Edge Thickness e Deep Glow con track matte (le altre voci dei passi). Spessore 16 px, morbidezza 14 px, dimensioni e colori sono stimati; la fonte cita solo l'intensità 30%.
- Il rilievo ha zIndex 1 sopra la forma di base (la sua ombra inset sta nel riquadro dell'oggetto); il testo opzionale della barra ha zIndex 2.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `bevel-rilievo`, `bevel-rilievo--con-testo`, `bevel-rilievo--forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/bevel-rilievo/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/bevel-rilievo/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto con-testo](../library/techniques/bevel-rilievo/previews/con-testo/confronto.json)
- [confronto default](../library/techniques/bevel-rilievo/previews/default/confronto.json)
- [confronto forte](../library/techniques/bevel-rilievo/previews/forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9998 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [con-testo](../library/techniques/bevel-rilievo/previews/con-testo/foglio.jpg) · [default](../library/techniques/bevel-rilievo/previews/default/foglio.jpg) · [forte](../library/techniques/bevel-rilievo/previews/forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
