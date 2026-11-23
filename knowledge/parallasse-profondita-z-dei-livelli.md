---
id: knowledge-parallasse-profondita-z-dei-livelli
slug: parallasse-profondita-z-dei-livelli
name: "Parallasse: livelli a profondità diverse"
category: knowledge
type: knowledge
keywords: [parallasse, parallax, profondità, asse Z, distanza dalla camera, livelli 3D, primo piano, sfondo]
fonte: teoria-motion
updated: 2026-11-23
---
# Parallasse: livelli a profondità diverse

## Ricerca · effetto parallasse con livelli 3D, mettere i livelli a distanze diverse sull'asse Z, rendere più evidente la profondità, elementi più vicini alla camera

## Regola
La parallasse nasce quando una camera si muove e i livelli stanno a profondità diverse sull'asse Z: quelli più vicini scorrono più in fretta di quelli lontani. Vane Motion posiziona sfondo, cielo, terreno e personaggio a Z diverse e duplica un elemento più vicino alla camera quando vuole rendere l'effetto più evidente. L'ordine dei livelli sull'asse Z, non solo la loro scala, costruisce la profondità.

## Valori pratici
- Vane Motion: sfondo spinto indietro di 2000 px; elementi intermedi a 800 px indietro; copia più vicina alla camera per accentuare (U2O0imATh5c, 2:31–6:49).
- Stesso valore Z per livelli che devono apparire sullo stesso piano (cielo e sfondo), con la scala adattata alla distanza.
- Camera da 50 mm a un nodo in quell'esempio.

## Errori comuni
- Tutti i livelli alla stessa Z: la camera fa solo uno zoom piatto.
- Elementi di piani diversi senza ritocco di colore: si vedono i bordi (nell'esempio sistemati con il gradiente dello sfondo, 16:43–17:25).
- Per la verifica della profondità vedi [[verifica-profondita-vista-custom]].

## Fonti
- [How to become a Motion Graphics Designer (Vane Motion)](https://www.youtube.com/watch?v=U2O0imATh5c&t=151s) (2:31–6:49 e 16:43–17:25)

## Collegamenti
- [[separazione-z-con-scala]]
- [[null-camera-rig]]
- [[focale-e-prospettiva]]
- [[scorrimento-livelli-3d]]
- [[verifica-profondita-vista-custom]]
