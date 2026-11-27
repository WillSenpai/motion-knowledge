---
id: motion-168
slug: pen-arrow-shape
name: Freccia a penna con taper
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «pen-arrow-shape»)"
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
keywords: ["freccia","penna","con","taper","pen","arrow","shape"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Freccia a penna con taper

## Ricerca · freccia penna con taper pen arrow shape

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-168`, categoria forma. Freccia ad arco disegnata come tracciato aperto con Pen tool: line cap e join rotondi per la punta e Taper al 100% che assottiglia il tratto verso l'inizio, come disegnata a mano. Il disegno avviene a scatti sequenziali con Trim Paths.

## 2. Obiettivo visivo
Tracciato aperto con Pen tool, line cap e join rotondi per la punta; il Taper al 100% assottiglia il tratto verso l'inizio come disegnato a mano.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Nessun tratto visibile.
- Fine: Freccia completa: coda sottile che si ingrossa verso la punta, estremità rotonde.

## 5. Riferimenti e provenienza
- How to edit a Banger Hook for Instagram (bart-vfx) — https://www.youtube.com/watch?v=levu6s1YWS4&t=147s (2:27–3:09)

In After Effects (dalla fonte):
- Pen tool: punti sulla linea, Alt per spostare i punti di controllo
- Line Cap e Line Join impostati su Round
- Accorciamento della freccia dopo il disegno
- Contents > Shape 1 > Stroke 1 > Taper al 100 percento

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `svg` (svg, dentro `frame`)
- `tratto1` (path, dentro `svg`)
- `tratto2` (path, dentro `svg`)
- `tratto3` (path, dentro `svg`)
- `tratto4` (path, dentro `svg`)
- `punta` (path, dentro `svg`)

## 7. Principio di animazione
Tracciato aperto con Pen tool, line cap e join rotondi per la punta; il Taper al 100% assottiglia il tratto verso l'inizio come disegnato a mano.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `tratto1.trim`: t=`0` → [`0`, `0`]; t=`0.16` → [`0`, `1`] (`easing`); t=`1` → [`0`, `1`]
- `tratto2.trim`: t=`0` → [`0`, `0`]; t=`0.16` → [`0`, `0`]; t=`0.32` → [`0`, `1`] (`easing`); t=`1` → [`0`, `1`]
- `tratto3.trim`: t=`0` → [`0`, `0`]; t=`0.32` → [`0`, `0`]; t=`0.48` → [`0`, `1`] (`easing`); t=`1` → [`0`, `1`]
- `tratto4.trim`: t=`0` → [`0`, `0`]; t=`0.48` → [`0`, `0`]; t=`0.64` → [`0`, `1`] (`easing`); t=`1` → [`0`, `1`]
- `punta.trim`: t=`0` → [`0`, `0`]; t=`0.64` → [`0`, `0`]; t=`0.8` → [`0`, `1`] (`easing`); t=`1` → [`0`, `1`]

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing |
| `background` | color | "#0b0909" | Sfondo |
| `spessore` | number | 36 | Spessore massimo del tratto (px) |
| `colore` | color | "#ffb27a" | Colore della freccia |
| `dimensione` | number | 760 | Dimensione (px) |

## 13. Limitazioni tecniche
- Il Taper non esiste nel motore: è approssimato dividendo la curva in 4 tratti con spessori 25%, 50%, 75%, 100% dello spessore massimo; con i cap rotondi il raccordo è morbido ma a gradini (non è un vero taper continuo). Il taper è sempre al 100% (dato dal digest).
- La curva (quadratica) e la lunghezza della punta (130 px su 600) sono stimate; l'accorciamento dopo il disegno non è modellato.
- Il disegno animato (Trim Paths) è aggiunto per mostrare la forma: nel tutorial la freccia è statica.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `pen-arrow-shape`, `pen-arrow-shape--sottile`, `pen-arrow-shape--veloce`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/pen-arrow-shape/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/pen-arrow-shape/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/pen-arrow-shape/previews/default/confronto.json)
- [confronto sottile](../library/techniques/pen-arrow-shape/previews/sottile/confronto.json)
- [confronto veloce](../library/techniques/pen-arrow-shape/previews/veloce/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/pen-arrow-shape/previews/default/foglio.jpg) · [sottile](../library/techniques/pen-arrow-shape/previews/sottile/foglio.jpg) · [veloce](../library/techniques/pen-arrow-shape/previews/veloce/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
