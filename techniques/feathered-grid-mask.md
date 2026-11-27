---
id: motion-125
slug: feathered-grid-mask
name: Feathered Grid Mask
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «feathered-grid-mask»)"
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
keywords: ["griglia","ritagliata","ellisse","sfumata","feathered","grid","mask"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Feathered Grid Mask

## Ricerca · griglia ritagliata ellisse sfumata feathered grid mask

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-125`, categoria effetto. Griglia di linee (effetto Grid: passo 110, bordo 2,5) mascherata da un'ellisse con feather alto: le linee restano visibili al centro e sfumano verso i bordi. La maschera cresce da piccola alla dimensione finale mentre l'opacità sale.

## 2. Obiettivo visivo
Una griglia precomposta è mascherata da un'ellisse con feather alto: le linee restano visibili al centro e sfumano verso i bordi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Griglia invisibile con maschera minuscola.
- Fine: Griglia visibile al centro, sfumata verso i bordi.

## 5. Riferimenti e provenienza
- How to Actually Stylize Your Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=8w9MPl3e9lE&t=250s (4:10–5:16)
- How to Actually Create Viral Instagram Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=blCH-34Y6yo&t=109s (1:49–2:51)
- How to actually make Viral UI Animations | After Effects (bart-vfx) — https://www.youtube.com/watch?v=ogPJfbh9W5c&t=1291s (21:31–21:51)

In After Effects (dalla fonte):
- Creare un solid Grid con effetto Grid, colore blu
- Impostare Size From su Width Slider, Width a 110 e Border a 2.5
- Posizionare la griglia sotto il Glow e precomporla
- Creare una maschera ellittica sulla precomp e sfumarla con F (Feather) a 180
- Creare un solido, duplicarlo con Ctrl+D e rinominarlo grid
- Applicare l'effetto Grid allo stesso modo, colore nero, Border = 2
- Pre-comporre il livello grid per poter usare la maschera
- Creare una maschera ellittica, poi Feather aumentato e Expansion leggera (tasto F e M per le proprietà)
- Duplicare il background, rinominarlo grid e precomporlo.
- Applicare l'effetto Grid con i valori impostati.

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `griglia` (group, dentro `frame`)
- `linee` (shape, dentro `griglia`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Una griglia precomposta è mascherata da un'ellisse con feather alto: le linee restano visibili al centro e sfumano verso i bordi.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `griglia.mask`: t=`0` → [`50`, `50`, `8`, `8`, `sfumatura`]; t=`1` → [`50`, `50`, `raggioFinale`, `raggioFinale`, `sfumatura`] (`easing`)
- `griglia.opacity`: t=`0` → `0`; t=`0.5` → `opacita` (`power2.out`); t=`1` → `opacita`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "GRID" | Testo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `passo` | number | 110 | Larghezza cella (px) |
| `bordo` | number | 2.5 | Spessore linee (px) |
| `coloreGriglia` | color | "#2b6bff" | Colore griglia |
| `opacita` | number | 1 | Opacità griglia (0-1) |
| `raggioFinale` | number | 55 | Raggio finale dell'ellisse (% del riquadro) |
| `sfumatura` | number | 70 | Feather della maschera (%) |
| `easing` | easing | "power2.inOut" | Easing |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore testo |
| `background` | color | "#080b14" | Sfondo |

## 13. Limitazioni tecniche
- Valori dichiarati: Width 110, Border 2,5 (blu) o 2 (nero), Feather 180 px. Il feather 180 px di After Effects è reso con una sfumatura in % del riquadro (70, stimata).
- Il raggio finale dell'ellisse (55%) è stimato.
- Esiste già griglia-sfondo (passo 16, con displace): questa tecnica ha il passo del tutorial e nessuna distorsione.
- La maschera è ellittica sfumata (nessuna Expansion separata).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `feathered-grid-mask`, `feathered-grid-mask--griglia-nera`, `feathered-grid-mask--maschera-stretta`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/feathered-grid-mask/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/feathered-grid-mask/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/feathered-grid-mask/previews/default/confronto.json)
- [confronto griglia-nera](../library/techniques/feathered-grid-mask/previews/griglia-nera/confronto.json)
- [confronto maschera-stretta](../library/techniques/feathered-grid-mask/previews/maschera-stretta/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9674 · 3 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/feathered-grid-mask/previews/default/foglio.jpg) · [griglia-nera](../library/techniques/feathered-grid-mask/previews/griglia-nera/foglio.jpg) · [maschera-stretta](../library/techniques/feathered-grid-mask/previews/maschera-stretta/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
