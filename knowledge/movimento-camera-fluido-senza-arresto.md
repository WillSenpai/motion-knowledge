---
id: knowledge-movimento-camera-fluido-senza-arresto
slug: movimento-camera-fluido-senza-arresto
name: "Movimento di camera fluido, senza arresto netto"
category: knowledge
type: knowledge
keywords: [camera fluida, smooth camera, tre keyframe, three keyframe, rotazione, zero line, rimbalzo non voluto, parenting null, movimenti sovrapposti]
fonte: teoria-motion
updated: 2026-11-23
---
# Movimento di camera fluido, senza arresto netto

## Ricerca · camera morbida senza fermarsi di colpo, tecnica dei tre keyframe, rotazione che rimbalza, curva che attraversa lo zero, scambio tra due movimenti di camera, zoom lento e continuo

## Regola
Vane Motion ottiene movimenti di camera molto fluidi evitando che la camera si fermi del tutto sul keyframe finale: al posto dei due keyframe si usano tre punti, con il terzo poco distante, e le maniglie rialzate di poco, così la camera continua a muoversi molto lentamente anziché arrestarsi. La fonte avverte che con la rotazione bisogna fare più attenzione: se la maniglia supera troppo la linea dello zero, la curva si inverte e crea un rimbalzo. Se la tecnica sembra troppo complicata, bastano due keyframe.

## Valori pratici
- Tre keyframe: i punti si spostano di 10 frame in avanti e 10 indietro rispetto al punto principale; influenza 75% e 70% con maniglia leggermente verso l'alto (17:53–19:13).
- Rotazione: la fonte raccomanda di non superare i 180 gradi nella maniglia della curva di rotazione per evitare il rimbalzo; nel secondo movimento non si superano i 360 (19:41–23:15).
- Un movimento di camera complesso si divide in più null genitori in sequenza, ognuno con il proprio keyframe, così ogni parte ha la sua curva (video su reel, 9:28–18:28).
- Camera a un nodo da 35 mm o 50 mm negli esempi; una 20 mm per cambiare la prospettiva (8:19–9:01 del video sulla corona).

## Errori comuni
- Camera che frena a zero prima del taglio successivo: la scena sembra morta.
- Rotazione con la curva sopra o sotto lo zero: rimbalzo non voluto.
- Stesso tipo di curva per ogni movimento: usare più colori per i keyframe aiuta a distinguere i movimenti.

## Fonti
- [How to become a Motion Graphics Designer (Vane Motion)](https://www.youtube.com/watch?v=U2O0imATh5c&t=1073s) (17:53–23:15)
- [Motion Graphics for Viral Reels (Vane Motion)](https://www.youtube.com/watch?v=eWHMsblDuhg&t=533s) (8:53–10:38 e 14:56–18:28)
- [How to learn Motion Graphics in After Effects (Vane Motion)](https://www.youtube.com/watch?v=mslz-rSdH9Q&t=499s) (8:19–9:01)

## Collegamenti
- [[camera-loop-ripartenza]]
- [[null-camera-rig]]
- [[camera-segue-elemento]]
- [[influenza-easing-valori-di-riferimento]]
- [[loop-continuo-stato-finale-uguale-iniziale]]
