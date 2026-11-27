---
id: motion-169
slug: pen-tip-draws-frame
name: Penna che disegna una cornice
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «pen-tip-draws-frame»)"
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
keywords: ["penna","che","disegna","una","cornice","pen","tip","draws","frame"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Penna che disegna una cornice

## Ricerca · penna che disegna una cornice pen tip draws frame

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-169`, categoria forma. Una penna, guidata da un null con posizione e rotazione, attraversa lo schermo mentre il rettangolo si allarga in X e in Y sotto la sua punta: il bordo sinistro resta fermo e la punta segue l'angolo in basso a destra. Mid-graph: arrivo con coda lunga e uscita veloce.

## 2. Obiettivo visivo
Una penna guidata da un null (posizione e rotazione) attraversa lo schermo mentre il rettangolo si allarga in X, con mid-graph.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cornice di dimensione 0 (invisibile), penna ferma sul lato sinistro.
- Fine: Cornice completa; la penna è uscita a destra ed è invisibile.

## 5. Riferimenti e provenienza
- Creating UI Animation that feels 3D (bart-vfx) — https://www.youtube.com/watch?v=jczP2euorYc&t=137s (2:17–4:03)

In After Effects (dalla fonte):
- Rectangle tool per il rettangolo, stroke attivato, colore più scuro, rinominato 'frame'
- Layer della penna parentato a un null (pen controller tool), anchor point sulla punta della penna
- Keyframe di position e rotation sul null, con Alt+Shift+P e tasto Y per il riferimento
- Rotazione spostata verso l'angolo in basso a sinistra; F9 e mid-graph
- Keyframe della rotazione anticipati per un movimento più naturale
- Keyframe di size sul frame con Constraint Proportions disattivato
- Keyframe di position del frame allineati a quelli della penna
- Size X ridotto, Y a 0 quando il layer è sopra la penna
- Mid-graph sui keyframe e spostamento di un frame

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `cornice` (shape, dentro `frame`)
- `penna` (svg, dentro `frame`)
- `corpo` (path, dentro `penna`)
- `punta` (path, dentro `penna`)

## 7. Principio di animazione
Una penna guidata da un null (posizione e rotazione) attraversa lo schermo mentre il rettangolo si allarga in X, con mid-graph.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `cornice.opacity`: t=`0` → `0`; t=`0.08` → `0`; t=`0.1` → `1` (`power2.out`); t=`1` → `1`
- `cornice.width`: t=`0` → `0`; t=`0.08` → `0`; t=`0.72` → `larghezza` (`easing`); t=`1` → `larghezza`
- `cornice.height`: t=`0` → `0`; t=`0.08` → `0`; t=`0.72` → `altezza` (`easing`); t=`1` → `altezza`
- `cornice.translate`: t=`0` → [`larghezza`, `0`]; t=`0.08` → [`larghezza`, `0`]; t=`0.72` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]
- `penna.translate`: t=`0` → [`larghezza`, `0`]; t=`0.08` → [`larghezza`, `0`]; t=`0.72` → [`larghezza`, `altezza`] (`easing`); t=`1` → [`uscitaPenna`, `altezza`] (`power3.in`)
- `penna.rotate`: t=`0` → `0`; t=`0.08` → `0`; t=`0.4` → `inclinazione` (`power2.out`); t=`0.72` → `0` (`power2.inOut`); t=`1` → `inclinazione` (`power3.in`)
- `penna.opacity`: t=`0` → `0`; t=`0.08` → `0`; t=`0.12` → `1` (`power2.out`); t=`0.9` → `1`; t=`1` → `0` (`power3.in`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing |
| `background` | color | "#0b0909" | Sfondo |
| `larghezza` | number | 760 | Larghezza della cornice (px) |
| `altezza` | number | 420 | Altezza della cornice (px) |
| `spessore` | number | 10 | Spessore del bordo (px) |
| `coloreCornice` | color | "#4ecdc4" | Colore della cornice |
| `colorePenna` | color | "#f4efe6" | Colore della penna |
| `inclinazione` | number | 14 | Oscillazione della penna (gradi) |
| `uscitaPenna` | number | 640 | Distanza di uscita della penna (px) |

## 13. Limitazioni tecniche
- Il null parent è sostituito dagli stessi keyframe sulla penna; il perno di rotazione è la punta (al centro dell'SVG della penna).
- Dato dal digest: Constrain Proportions disattivato (larghezza e altezza animate separatamente), altezza iniziale 0. Valori stimati: cornice 760x420, oscillazione 14°, tempi 8% / 72% della durata, uscita della penna di 640 px.
- Il bordo sinistro è tenuto fermo compensando la traslazione (la cornice cresce dal centro); il mid-graph è reso con la curva dell'easing.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `pen-tip-draws-frame`, `pen-tip-draws-frame--larga`, `pen-tip-draws-frame--lenta`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/pen-tip-draws-frame/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/pen-tip-draws-frame/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/pen-tip-draws-frame/previews/default/confronto.json)
- [confronto larga](../library/techniques/pen-tip-draws-frame/previews/larga/confronto.json)
- [confronto lenta](../library/techniques/pen-tip-draws-frame/previews/lenta/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9960 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/pen-tip-draws-frame/previews/default/foglio.jpg) · [larga](../library/techniques/pen-tip-draws-frame/previews/larga/foglio.jpg) · [lenta](../library/techniques/pen-tip-draws-frame/previews/lenta/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
