---
id: knowledge-parallasse-profondita-z-dei-livelli
slug: parallasse-profondita-z-dei-livelli
name: "Parallasse: livelli a profondità diverse"
category: knowledge
type: knowledge
keywords: [parallasse, parallax, profondità, asse Z, distanza dalla camera, livelli 3D, primo piano, sfondo]
fonte: teoria-motion
updated: 2026-11-27
---
# Parallasse: livelli a profondità diverse

## Ricerca · effetto parallasse con livelli 3D, mettere i livelli a distanze diverse sull'asse Z, rendere più evidente la profondità, elementi più vicini alla camera

## Regola
La parallasse nasce quando una camera si muove e i livelli stanno a profondità diverse sull'asse Z: quelli più vicini scorrono più in fretta di quelli lontani. Vane Motion posiziona sfondo, cielo, terreno e personaggio a Z diverse e duplica un elemento più vicino alla camera quando vuole rendere l'effetto più evidente. L'ordine dei livelli sull'asse Z, non solo la loro scala, costruisce la profondità.

## Valori pratici
- Vane Motion: sfondo spinto indietro di 2000 px; elementi intermedi a 800 px indietro; copia più vicina alla camera per accentuare (U2O0imATh5c, 2:31–6:49).
- Stesso valore Z per livelli che devono apparire sullo stesso piano (cielo e sfondo), con la scala adattata alla distanza.
- Camera da 50 mm a un nodo in quell'esempio.

- Vijay Gupta, promo in tre scene: le scene stanno a Z 3000, 1500 e 0 (la seconda a metà della prima, l'ultima dove la camera si ferma), spostate di lato in X; dentro ogni scena i tre livelli (personaggi, testo, sfondo) sono a 250 px uno dall'altro (0, +250, +500), quindi ogni movimento della camera produce parallasse anche senza animare i livelli. Lo sfondo comune resta 2D e fermo (25:00–29:50). Ricostruzione: [[viaggio-camera-scene-impilate]].

- jayd3nfx, «livelli»: ciò che sta in cima alla timeline e vicino alla camera è primo piano, il resto sfondo; con la profondità di campo attiva e un f-stop basso i livelli lontani sfocano da soli. Le parole di una frase si mettono a profondità diverse e un po' ruotate, controllando in Custom View; un pavimento con texture (solido ruotato su X) dà subito la scena (0:30–4:00).
- jayd3nfx, «attributi»: decorazioni 3D a metà profondità, così passano da primo piano a sfondo durante il movimento: linee disegnate con la penna (stroke 3) ruotate su X, che si disegnano con Trim Paths e scorrono con dashes e offset animato; una stella che ruota su Z con curva lineare; cerchi che saltano, raggruppati sotto un null per duplicarli (4:30–8:30).

## Errori comuni
- Tutti i livelli alla stessa Z: la camera fa solo uno zoom piatto.
- Elementi di piani diversi senza ritocco di colore: si vedono i bordi (nell'esempio sistemati con il gradiente dello sfondo, 16:43–17:25).
- Per la verifica della profondità vedi [[verifica-profondita-vista-custom]].

## Fonti
- [How to become a Motion Graphics Designer (Vane Motion)](https://www.youtube.com/watch?v=U2O0imATh5c&t=151s) (2:31–6:49 e 16:43–17:25)
- [Understand 3D Camera in After Effects (Vijay Gupta)](https://www.youtube.com/watch?v=r8ogd5AvBko&t=1470s) (24:30–29:50)
- [Professional 3D CAMERA Movement, larping method (jayd3nfx)](https://www.youtube.com/watch?v=fdGzWXM_UPY&t=30s) (0:30–8:30)

## Collegamenti
- [[separazione-z-con-scala]]
- [[null-camera-rig]]
- [[focale-e-prospettiva]]
- [[scorrimento-livelli-3d]]
- [[verifica-profondita-vista-custom]]
