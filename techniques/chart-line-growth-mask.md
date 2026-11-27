---
id: motion-216
slug: chart-line-growth-mask
name: Grafico a linea che cresce
category: grafico
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «chart-line-growth-mask»)"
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
keywords: ["grafico","linea","che","cresce","chart","line","growth","mask"]
tags: [motion-design, after-effects-inspired, grafico]
generated_by: genera-note
updated: 2026-11-27
---
# Grafico a linea che cresce

## Ricerca · grafico linea che cresce chart line growth mask

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-216`, categoria grafico. La linea di un grafico disegnata a penna si rivela da sinistra a destra mentre i suoi punti salgono dalla linea di base alle altezze finali (mask path con punti aggiunti a mano, scalato in un secondo keyframe). Easing morbido e, come ultimo movimento, il grafico si sposta verso l'alto.

## 2. Obiettivo visivo
La linea del grafico disegnata con la penna si rivela animando in una sola direzione il mask path (con punti aggiunti a mano) con easing morbido.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo l'asse: la linea è tutta piatta sulla linea di base e ancora non disegnata.
- Fine: Linea completa con punti a altezze diverse, spostata di 140 px verso l'alto.

## 5. Riferimenti e provenienza
- How to make Viral SAAS Editing Style (bart-vfx) — https://www.youtube.com/watch?v=-vOouetMTno&t=539s (8:59–9:48)
- Edit Like Iman Gadzhi in 2025 (bart-vfx) — https://www.youtube.com/watch?v=oEPz3vCSvGo&t=0s (0:00–0:21)

In After Effects (dalla fonte):
- Pen tool in modalità crea maschera, con shift per linee dritte; i punti hanno altezze casuali
- Premere M per mostrare il mask path e creare un keyframe a circa 1 secondo
- Secondo keyframe: selezionare i punti, Ctrl+T o doppio clic sulla maschera e scalare per far crescere il grafico
- Selezionare i keyframe, premere F9 per easy ease, poi applicare il preset Flow "mid graph" dal graph editor
- Il grafico si sposta verso l'alto come ultimo movimento
- Pen tool: traccia la linea del grafico, poi scendi e risali

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `grafico` (svg, dentro `frame`)
- `asse` (path, dentro `grafico`)
- `linea` (path, dentro `grafico`)

## 7. Principio di animazione
La linea del grafico disegnata con la penna si rivela animando in una sola direzione il mask path (con punti aggiunti a mano) con easing morbido.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `linea.trim`: t=`0` → [`0`, `0`]; t=`tFineCrescita` → [`0`, `1`] (`easing`); t=`1` → [`0`, `1`]
- `linea.d`: t=`0` → `M0 500 L90 500 L180 500 L270 500 L360 500 L450 500 L540 500 L630 500 L720 500 L810 500 L900 500`; t=`tFineCrescita` → `M0 420 L90 330 L180 380 L270 250 L360 300 L450 170 L540 230 L630 120 L720 180 L810 70 L900 40` (`easing`); t=`1` → `M0 420 L90 330 L180 380 L270 250 L360 300 L450 170 L540 230 L630 120 L720 180 L810 70 L900 40`
- `grafico.translate`: t=`0` → [`0`, `0`]; t=`tInizioSalita` → [`0`, `0`]; t=`1` → [`0`, `spostamento`] (`easingSalita`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, sine.inOut)
- `easingSalita`: power2.inOut (alternative: power3.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `tFineCrescita` | number | 0.5 | Fine della crescita (0-1; 0,5 su 60 fotogrammi = 1 s, come il primo keyframe del tutorial) |
| `tInizioSalita` | number | 0.7 | Inizio dello spostamento verso l'alto (0-1) |
| `spostamento` | number | 140 | Spostamento finale verso l'alto (px) |
| `easing` | easing | "power2.inOut" | Easing della crescita (easy ease + curva «mid graph») |
| `easingSalita` | easing | "power2.inOut" | Easing dello spostamento |
| `spessore` | number | 12 | Spessore della linea (px) |
| `coloreLinea` | color | "#3b82f6" | Colore della linea |
| `coloreAsse` | color | "#2a3350" | Colore dell'asse |
| `background` | color | "#0b0f1a" | Sfondo |

## 13. Limitazioni tecniche
- Il mask path del tutorial (rivelazione a senso unico + punti scalati) è reso con due tracce sulla stessa linea: trim [0, 0 → 1] per la rivelazione da sinistra e morph del tracciato `d` dalla linea piatta alle altezze finali, con lo stesso easing. Stessa struttura (11 punti) nei due tracciati.
- Le altezze dei punti sono casuali nel tutorial («altezze casuali»): qui fisse e dimostrative (stimate). Per altre altezze cambiare i tracciati nella spec.
- Il primo keyframe a circa 1 s è tFineCrescita × durata (0,5 su 60 fotogrammi). Easy ease (F9) + preset Flow «mid graph» ≈ power2.inOut (stimato).
- Lo spostamento verso l'alto è «l'ultimo movimento» (nessun valore nel tutorial): 140 px stimati.
- Assi, griglia, area sotto la linea e punti etichettati del grafico non sono modellati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `chart-line-growth-mask`, `chart-line-growth-mask--lento-alto`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/chart-line-growth-mask/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/chart-line-growth-mask/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/chart-line-growth-mask/previews/default/confronto.json)
- [confronto lento-alto](../library/techniques/chart-line-growth-mask/previews/lento-alto/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 1 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/chart-line-growth-mask/previews/default/foglio.jpg) · [lento-alto](../library/techniques/chart-line-growth-mask/previews/lento-alto/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
