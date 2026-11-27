---
id: motion-256
slug: icona-svg-solida-3d
name: Icona SVG solida in 3D vero
category: 3d
difficulty: alta
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "Amin Ameri (spin delle lettere estruse), SonduckFilm (oggetti 3D); icone di theSVG (MIT); studio dall'esempio ufficiale HyperFrames «extruded-logo»"
source_license: tecnica ricostruita; icone theSVG con licenza MIT
status_remotion: not_implemented
status_hyperframes: validated
requires:
  - easing-curves
related:
  - forma-svg-estrusa-3d
  - testo-3d-volo-camera
  - card-flip-3d
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["icona 3d","svg 3d","oggetto 3d vero","logo 3d","estrusione","solido","theSVG","webgl","three.js","razzo","icona che gira","fluttua","oro","vetro","icona","svg","solida","3d"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Icona SVG solida in 3D vero

## Ricerca · icona 3d svg 3d oggetto 3d vero logo 3d estrusione solido theSVG webgl three.js razzo icona che gira fluttua oro vetro icona svg solida 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-256`, categoria 3d. Un'icona SVG (theSVG, MIT) diventa un oggetto 3D vero in WebGL: la sua silhouette, ricavata con svg-solido.mjs (rasterizzazione e ritracciamento, così tratti e maschere diventano pieni), è estrusa con smusso e materiale fisico (cromo, oro, plastica, vetro...) nello studio a softbox con controluce. Entra girando su Y con un'inclinazione su X e una scala con rimbalzo, si assesta di tre quarti mostrando il fianco, poi fluttua e oscilla piano sopra un'ombra di contatto che si stringe quando sale; la camera si avvicina lentamente.

## 2. Obiettivo visivo
Un'icona piatta diventa un oggetto quando ha uno spessore reale con smusso e la luce lo descrive; entra girando con coda lunga, si ferma di tre quarti per mostrare il fianco e continua a fluttuare.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Icona piccola (40%), girata di -250° su Y e inclinata di 35° su X.
- Fine: Icona a grandezza piena, di tre quarti, sollevata e in lenta oscillazione; camera ancora in avvicinamento.

## 5. Riferimenti e provenienza
- Smooth 3D Text Morph Animation in After Effects (Amin Ameri) — https://www.youtube.com/watch?v=SXInx1rlxJI&t=30s (0:30–3:30)
- Make Hyper Cinematic 3D Motion Graphics in After Effects (SonduckFilm) — https://www.youtube.com/watch?v=EEs0YY4wE6M&t=12s (0:12–1:46)

In After Effects (dalla fonte):
- Advanced 3D / Cinema 4D: forma estrusa con bevel, o oggetto importato (GLB)
- Anchor point al centro della profondità
- Rotazione Y con curva veloce-lenta e overshoot di scala
- Fluttuazione con wiggle lento; ombra a terra

## 6. Elementi grafici coinvolti
Scena Three.js ([scena.mjs](../library/techniques/icona-svg-solida-3d/scena.mjs)) costruita con il kit 3D: geometrie, materiali, luci e camera sono descritti nel modulo.

## 7. Principio di animazione
Un'icona piatta diventa un oggetto quando ha uno spessore reale con smusso e la luce lo descrive; entra girando con coda lunga, si ferma di tre quarti per mostrare il fianco e continua a fluttuare.

## 8. Scomposizione temporale
Default: 105 fotogrammi a 30 fps (0-104).

## 9. Keyframe e trasformazioni
Funzione del tempo `aggiorna(t)` nel modulo della scena (curve GSAP via `kit.fase`/`kit.chiavi`).

## 10. Curve di easing
- `easingArrivo`: expo.out (alternative: power4.out, back.out(1.4)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 105 | Durata (fotogrammi) |
| `svg` | string | "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1024 1024\"><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M 464.5 197 L 559.5 197 L 563 199.5 L 682 345.5 L 697 387.5 L 697 501.5 L 803 637.5 L 809 645.5 L 810 650.5 L 780.5 694 L 775.5 695 L 669.5 665 L 662.5 672 L 550.5 746 L 547.5 747 L 476.5 747 L 360.5 671 L 355.5 666 L 351.5 665 L 249.5 695 L 245.5 695 L 243 693.5 L 214 650.5 L 214 647.5 L 327 501.5 L 327 387.5 L 342 345.5 L 462.5 198 L 464.5 197 Z M 497 300 Q 456 307 431 329 Q 395 357 386 412 Q 384 440 390 461 Q 398 488 415 508 Q 443 543 498 552 Q 526 554 547 548 Q 574 540 594 523 Q 629 495 638 441 Q 640 412 634 392 Q 626 364 609 345 Q 589 321 559 308 L 528 300 L 497 300 Z M 326 603 L 324 604 L 320 609 L 322 611 L 327 609 L 326 603 Z M 699 603 L 697 605 L 698 610 L 701 611 L 704 610 L 701 605 L 699 603 Z \"/><path fill=\"#000\" fill-rule=\"evenodd\" d=\"M 464.5 753 Q 471.3 752.3 472 757.5 L 510.5 805 L 513.5 805 L 520 798.5 L 556.5 753 L 562.5 755 L 603 788.5 L 601 793.5 L 542.5 865 L 481.5 865 L 475 858.5 L 423 793.5 L 421 788.5 L 464.5 753 Z \"/></svg>" | SVG pieno (node motion-knowledge/scripts/svg-solido.mjs <icona>) |
| `materiale` | enum | "plastica" | Materiale |
| `color` | color | "#e8743b" | Colore della faccia |
| `coloreFianco` | color | "#b4501f" | Colore del fianco |
| `dimensione` | number | 620 | Dimensione (lato più lungo) |
| `spessore` | number | 110 | Spessore (estrusione) |
| `smusso` | number | 14 | Smusso |
| `giroY` | number | -250 | Rotazione Y di partenza (gradi) |
| `giroX` | number | 35 | Inclinazione X di partenza (gradi) |
| `restoY` | number | 24 | Angolo Y a riposo (mostra il fianco) |
| `oscillazione` | number | 12 | Oscillazione Y dopo l'arrivo (gradi) |
| `fluttuazione` | number | 28 | Fluttuazione verticale |
| `durataArrivo` | number | 1.6 | Durata del giro d'entrata (s) |
| `easingArrivo` | easing | "expo.out" | Curva del giro |
| `inquadratura` | number | 0.62 | Altezza occupata nel fotogramma (frazione) |
| `fov` | number | 26 | Campo visivo |
| `ambiente` | number | 1 | Intensità dell'ambiente riflesso |
| `bagliore` | number | 0 | Bagliore sui punti caldi |
| `coloreControluce` | color | "#fff4e6" | Controluce |
| `alone` | number | 0.09 | Alone di luce dietro (0 = sfondo pieno) |
| `background` | color | "#0c0d12" | Sfondo |

## 13. Limitazioni tecniche
- Richiede WebGL (anteprime con --browser-gpu).
- L'SVG deve essere pieno (fill): le icone di theSVG sono tratti e maschere, quindi passano da scripts/svg-solido.mjs. Loghi di marchi solo per identificazione (produzione/risorse/svg/thesvg/LEGGIMI.md).
- Un solo materiale per faccia e fianco (colori diversi); icone a più colori: kit.svg3d con coloriSvg su un SVG pieno a più colori.
- Studio e luci dalla ricetta dell'esempio ufficiale HyperFrames «extruded-logo»; spin con coda lunga da Amin Ameri; valori stimati.

## 14. Implementazione Remotion
Non prevista: le tecniche 3D WebGL esistono solo in HyperFrames (scelta di William, 27/11/2026).

## 15. Implementazione HyperFrames
[kit3d.mjs](../runtimes/hyperframes/three/kit3d.mjs) (Three.js r187, protocollo hf-seek), progetto in `library/techniques/icona-svg-solida-3d/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/icona-svg-solida-3d/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[forma-svg-estrusa-3d]]
- [[testo-3d-volo-camera]]
- [[card-flip-3d]]
### IMPLEMENTED_IN
- HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto cuore-vetro](../library/techniques/icona-svg-solida-3d/previews/cuore-vetro/confronto.json)
- [confronto default](../library/techniques/icona-svg-solida-3d/previews/default/confronto.json)
- [confronto stella-oro](../library/techniques/icona-svg-solida-3d/previews/stella-oro/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi disegnati due volte in ordine diverso (determinismo) | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (27/11: guardati razzo, cuore di vetro, stella d'oro: solidi estrusi con smusso, inquadratura entro il 72% della larghezza; due passate identiche) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [cuore-vetro](../library/techniques/icona-svg-solida-3d/previews/cuore-vetro/foglio.jpg) · [default](../library/techniques/icona-svg-solida-3d/previews/default/foglio.jpg) · [stella-oro](../library/techniques/icona-svg-solida-3d/previews/stella-oro/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |
