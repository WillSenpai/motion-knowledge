---
id: knowledge-overshoot-e-assestamento
slug: overshoot-e-assestamento
name: "Overshoot, rimbalzo e assestamento"
category: knowledge
type: knowledge
keywords: [overshoot, settle, assestamento, rimbalzo, bounce, spring, molla, elastico, smorzamento, damping, superare la posizione finale]
fonte: teoria-motion
updated: 2026-11-23
---
# Overshoot, rimbalzo e assestamento

## Ricerca · overshoot superare la posizione finale e tornare, assestamento settle, rimbalzo che si smorza, molla damping, rimbalzi sempre più bassi, elastico

## Regola
L'overshoot fa superare di poco la posizione finale prima di tornare; il settle è il piccolo movimento con cui l'oggetto si ferma (Figma). Dà vita e peso a un arrivo, ma è un effetto di accento: una sola oscillazione morbida basta nella maggior parte dei lavori (Morningstar chiede easing morbido, mai esagerato). In natura i rimbalzi si smorzano, ogni rimbalzo è più basso del precedente (Figma). Jake Bartlett tratta overshoot e rimbalzi a parte rispetto all'easing normale: li imposta di solito col value graph, non con le curve di velocità.

## Valori pratici
- Jake Bartlett (Framer): una molla («spring») con smorzamento basso rende il toggle troppo elastico; alzare il damping fino a un'oscillazione appena percettibile. Nessun valore numerico dato.
- Jake Bartlett (estensione Curves): per un overshoot generato, durata, decadimento e ampiezza sono controlli separati; per attenuarlo si scalano i keyframe verso il valore finale mantenendo il timing (16:56–17:19 del video).
- Escape Studios: nella demo l'urto contro un muro immaginario dura circa 3 frame di schiacciamento prima del rimbalzo.
- Nella libreria: `back.out(1.4-1.7)` ammesso, `bounce.out` sconsigliato (vedi [[easing-curves]]).

## Errori comuni
- Troppa elasticità su elementi seri o su testo lungo (Morningstar: movimento sobrio).
- Overshoot su opacità o colore: nessun senso fisico (la regola della libreria lo vieta, vedi [[easing-curves]]).
- Rimbalzi di ampiezza uguale: sembrano un loop, non un oggetto che perde energia.
- Curva di rotazione che attraversa la linea dello zero: crea un rimbalzo non voluto (Vane Motion, camera, vedi [[movimento-camera-fluido-senza-arresto]]).

## Fonti
- [Animation Principles Work Everywhere (Even Your Website) (Jake Bartlett)](https://www.youtube.com/watch?v=0Br9_fKoK1s&t=518s) (8:38–9:21)
- [Top Easing Tools for After Effects in 2023 (Jake Bartlett)](https://www.youtube.com/watch?v=IIBqi3K32c4&t=810s) (13:30–17:19)
- [The LAST graph editor tutorial you'll ever need (Jake Bartlett)](https://www.youtube.com/watch?v=7pOCtlrrE3Y&t=1184s) (19:44–20:00 e 21:44–23:12) overshoot trattati a parte
- Figma Blog, «Principles in motion»: https://www.figma.com/blog/principles-in-motion/
- Morningstar Design, «Motion»: https://design.morningstar.com/foundations/motion

## Collegamenti
- [[bounce-posizione]]
- [[bounce-expression-position-rotation]]
- [[easing-curves]]
- [[anticipazione-prima-del-movimento]]
- [[squash-and-stretch-principio]]
