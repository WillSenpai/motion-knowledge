---
id: knowledge-loop-continuo-stato-finale-uguale-iniziale
slug: loop-continuo-stato-finale-uguale-iniziale
name: "Loop continuo: stato finale uguale all'iniziale"
category: knowledge
type: knowledge
keywords: [loop, loop perfetto, ripartenza, stato finale, stato iniziale, copiare il primo keyframe, camera in loop, ciclo]
fonte: teoria-motion
updated: 2026-11-23
---
# Loop continuo: stato finale uguale all'iniziale

## Ricerca · come far girare un'animazione in loop senza salto, ultimo frame uguale al primo, camera che torna dove è partita, elementi che non si vedono al riavvio

## Regola
Per un loop senza salto lo stato dell'ultimo frame deve coincidere con quello del primo. Vane Motion lo ottiene portando la camera nell'ultimo movimento esattamente alla posizione di partenza (stessa posizione, giro completo di 360 gradi) o copiando il primo keyframe alla fine. Poi controlla il punto di ripartenza e corregge elementi che non compaiono al riavvio (livelli tagliati troppo presto) estendendo i loro keyframe.

## Valori pratici
- Rotazione di 360 gradi per tornare alla posa iniziale, posizione Y riportata al valore di partenza (U2O0imATh5c, 21:08–21:29).
- Copiare e incollare il primo keyframe alla fine della linea temporale riporta l'animazione al punto iniziale (WXYG1oFWBhY, 37:36).

## Errori comuni
- Fermarsi con una pausa di un frame identico alla partenza: la ripartenza sembra un singhiozzo (deduzione).
- Non controllare il punto di ripartenza: alcuni livelli non sono ancora visibili al primo frame del secondo ciclo (_lxqdW9miRo, 25:46–26:48).

## Fonti
- [How to become a Motion Graphics Designer (Vane Motion)](https://www.youtube.com/watch?v=U2O0imATh5c&t=1268s) (21:08–21:44)
- [Learn how to make smooth camera animations (Vane Motion)](https://www.youtube.com/watch?v=_lxqdW9miRo&t=1546s) (25:46–26:48)
- [Text Animation Techniques to Level Up (Vane Motion)](https://www.youtube.com/watch?v=WXYG1oFWBhY&t=2256s) (37:36)

## Collegamenti
- [[camera-loop-ripartenza]]
- [[movimento-camera-fluido-senza-arresto]]
- [[ring-pulse-loop]]
- [[espressioni-loop-tempo]]
