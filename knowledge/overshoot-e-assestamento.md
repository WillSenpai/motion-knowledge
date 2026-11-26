---
id: knowledge-overshoot-e-assestamento
slug: overshoot-e-assestamento
name: "Overshoot, rimbalzo e assestamento"
category: knowledge
type: knowledge
keywords: [overshoot, settle, assestamento, rimbalzo, bounce, spring, molla, elastico, smorzamento, damping, superare la posizione finale]
fonte: teoria-motion
updated: 2026-11-26
---
# Overshoot, rimbalzo e assestamento

## Ricerca · overshoot superare la posizione finale e tornare, assestamento settle, rimbalzo che si smorza, molla damping, rimbalzi sempre più bassi, elastico, pop di scala a 110%, stesso timing con carattere diverso, altoparlante che pompa, oggetto che si aggancia in posizione, elastico con keyframe a 6 fotogrammi

## Regola
L'overshoot fa superare di poco la posizione finale prima di tornare; il settle è il piccolo movimento con cui l'oggetto si ferma (Figma). Dà vita e peso a un arrivo, ma è un effetto di accento: una sola oscillazione morbida basta nella maggior parte dei lavori (Morningstar chiede easing morbido, mai esagerato). In natura i rimbalzi si smorzano, ogni rimbalzo è più basso del precedente (Figma). Jake Bartlett tratta overshoot e rimbalzi a parte rispetto all'easing normale: li imposta di solito col value graph, non con le curve di velocità.

## Valori pratici
- Jake Bartlett (Framer): una molla («spring») con smorzamento basso rende il toggle troppo elastico; alzare il damping fino a un'oscillazione appena percettibile. Nessun valore numerico dato.
- Jake Bartlett (estensione Curves): per un overshoot generato, durata, decadimento e ampiezza sono controlli separati; per attenuarlo si scalano i keyframe verso il valore finale mantenendo il timing (16:56–17:19 del video).
- Escape Studios: nella demo l'urto contro un muro immaginario dura circa 3 frame di schiacciamento prima del rimbalzo.
- Nella libreria: `back.out(1.4-1.7)` ammesso, `bounce.out` sconsigliato (vedi [[easing-curves]]).
- MotionXP (6:01-6:17, fotogrammi a 6:04 e 6:10): scala 0 → 110 → 100 con keyframe a 10 e poi 4 fotogrammi (24 fps). Tre caratteri con lo stesso timing: ease forte sul primo e sull'ultimo keyframe = colpo secco «da altoparlante»; ease forte attorno al picco = morbido; nessun ease in partenza e picco più tardi = «si aggancia». Tecnica: [[pop-overshoot-carattere]].
- MotionXP (7:22-8:16): elastico con primo picco a 120 e keyframe ogni 6 fotogrammi, ampiezza decrescente, poi Easy Ease su tutti. Più adatto alla rotazione che alla scala. In libreria: `spring(z)` ([[shape-pop]] variante `elastico`).
- MotionXP (2:26-2:47): all'impatto di una caduta l'overshoot dura 3 fotogrammi a 24 fps ([[caduta-gravita-impatto]]).

## Errori comuni
- Troppa elasticità su elementi seri o su testo lungo (Morningstar: movimento sobrio).
- Overshoot su opacità o colore: nessun senso fisico (la regola della libreria lo vieta, vedi [[easing-curves]]).
- Rimbalzi di ampiezza uguale: sembrano un loop, non un oggetto che perde energia.
- Curva di rotazione che attraversa la linea dello zero: crea un rimbalzo non voluto (Vane Motion, camera, vedi [[movimento-camera-fluido-senza-arresto]]).
- Elastico su ogni oggetto della scena: la fonte (8:04-8:16) lo indica come l'errore tipico dopo aver imparato la tecnica.

## Fonti
- [Animation Principles Work Everywhere (Even Your Website) (Jake Bartlett)](https://www.youtube.com/watch?v=0Br9_fKoK1s&t=518s) (8:38–9:21)
- [Top Easing Tools for After Effects in 2023 (Jake Bartlett)](https://www.youtube.com/watch?v=IIBqi3K32c4&t=810s) (13:30–17:19)
- [The LAST graph editor tutorial you'll ever need (Jake Bartlett)](https://www.youtube.com/watch?v=7pOCtlrrE3Y&t=1184s) (19:44–20:00 e 21:44–23:12) overshoot trattati a parte
- Figma Blog, «Principles in motion»: https://www.figma.com/blog/principles-in-motion/
- Morningstar Design, «Motion»: https://design.morningstar.com/foundations/motion
- [After Effects Easing...like a pro (MotionXP)](https://www.youtube.com/watch?v=HpVtzOtaHlg&t=357s) (5:57-8:16)

## Collegamenti
- [[bounce-posizione]]
- [[bounce-expression-position-rotation]]
- [[easing-curves]]
- [[anticipazione-prima-del-movimento]]
- [[squash-and-stretch-principio]]

