---
id: motion-085
slug: flash-esposizione-keyframe
name: Flash di esposizione con keyframe
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «flash-esposizione-keyframe»)"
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
keywords: ["flash","esposizione","con","keyframe"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Flash di esposizione con keyframe

## Ricerca · flash esposizione con keyframe

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-085`, categoria effetto. Un colpo di luce (o di buio) di pochi fotogrammi sul contenuto, come un keyframe di Exposure con Toggle Hold o un adjustment layer Curves in modalità Add: salita quasi istantanea, breve tenuta sul picco, ritorno morbido. Con un colore chiaro schiarisce, con un colore scuro scurisce (Exposure -2). Resa con un livello di colore sopra il contenuto e una traccia di opacità.

## 2. Obiettivo visivo
Un keyframe di Exposure (Toggle Hold per saltare senza interpolare, -2 sullo sfondo) o Curves in modalità Add accende o scurisce un elemento per un istante, come un click o un colpo luminoso.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Contenuto normale, livello del flash trasparente.
- Fine: Contenuto normale: il flash è già rientrato.

## 5. Riferimenti e provenienza
- Make Animated PC Menu (bart-vfx) — https://www.youtube.com/watch?v=BDXRuLqf1dk&t=341s (5:41–7:11)
- Top 1% of Video Editors Use This Method | After Effects (bart-vfx) — https://www.youtube.com/watch?v=DWvQGvRl1lI&t=358s (5:58–6:20)
- How to actually edit Viral 3D Reels (bart-vfx) — https://www.youtube.com/watch?v=aBG8Or7xBng&t=429s (7:09–7:49)
- How to Create Expensive Looking Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=hHrHLDZt5aE&t=549s (9:09–9:52)

In After Effects (dalla fonte):
- Applicare l'effetto Exposure a ogni barra
- Premere U per mostrare i keyframe, poi impostare Exposure a -2 quando il puntatore è sulla barra
- Copiare e incollare i keyframe dell'opacità del puntatore per allineare i tempi
- Estendere o accorciare i keyframe in base alla velocità del puntatore
- Keyframe di Exposure sulla miniatura, poi la schiarisce appena dopo qualche frame
- Creare un keyframe di Exposure sullo sfondo e portarlo a -2
- Nel Graph Editor allineare il keyframe al picco del movimento
- Selezionare i keyframe e attivare Toggle Hold Keyframe, cosi' il valore non diminuisce gradualmente
- Copiare l'esposizione sul personaggio e allinearla con il picco e con lo shake
- Adjustment layer 'curves' di due frame, sopra il cambio

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)
- `flash` (shape, dentro `frame`)

## 7. Principio di animazione
Un keyframe di Exposure (Toggle Hold per saltare senza interpolare, -2 sullo sfondo) o Curves in modalità Add accende o scurisce un elemento per un istante, come un click o un colpo luminoso.

## 8. Scomposizione temporale
Default: 12 fotogrammi a 30 fps (0-11).

## 9. Keyframe e trasformazioni
- `flash.opacity`: t=`0` → `0`; t=`salita` → `picco`; t=`fineTenuta` → `picco`; t=`1` → `0` (`easing`)

## 10. Curve di easing
- `easing`: power3.out (alternative: expo.out, power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "CLICK" | Testo |
| `durationInFrames` | integer | 12 | Durata del flash (fotogrammi) |
| `coloreFlash` | color | "#ffffff" | Colore del flash (chiaro = schiarisce, scuro = scurisce) |
| `picco` | number | 0.85 | Intensità al picco (0-1) |
| `salita` | number | 0.1 | Quando il flash raggiunge il picco (0-1 della durata: 0,1 su 12 fotogrammi = 1 fotogramma, quasi uno scatto) |
| `fineTenuta` | number | 0.25 | Fino a quando resta al picco (0-1; deve essere maggiore di «salita») |
| `easing` | easing | "power3.out" | Easing del ritorno |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `background` | color | "#2a3a5a" | Sfondo |

## 13. Limitazioni tecniche
- Toggle Hold (il valore non diminuisce gradualmente) è reso con una salita di un solo fotogramma e una tenuta al picco; il ritorno usa l'easing scelto.
- Non c'è un vero Exposure o Curves: il flash è un livello di colore sopra il contenuto (equivalente a Add con bianco, o a un Exposure -2 con il nero). L'aspetto è un'approssimazione.
- Il flash copre tutto il quadro; per colpire un solo elemento (una barra, il personaggio) duplicare il livello «flash» con le dimensioni dell'elemento.
- Valori stimati: picco 0,85, salita di un fotogramma, tenuta fino al 25% della durata. Exposure -2 del tutorial corrisponde a un colore scuro con picco alto.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `flash-esposizione-keyframe`, `flash-esposizione-keyframe--colpo-lungo`, `flash-esposizione-keyframe--scurisce`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/flash-esposizione-keyframe/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/flash-esposizione-keyframe/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto colpo-lungo](../library/techniques/flash-esposizione-keyframe/previews/colpo-lungo/confronto.json)
- [confronto default](../library/techniques/flash-esposizione-keyframe/previews/default/confronto.json)
- [confronto scurisce](../library/techniques/flash-esposizione-keyframe/previews/scurisce/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9980 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [colpo-lungo](../library/techniques/flash-esposizione-keyframe/previews/colpo-lungo/foglio.jpg) · [default](../library/techniques/flash-esposizione-keyframe/previews/default/foglio.jpg) · [scurisce](../library/techniques/flash-esposizione-keyframe/previews/scurisce/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
